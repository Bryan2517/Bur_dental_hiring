import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { authService } from '@/services/authService';
import { Database } from '@/types/database.types';

type UserRole = Database['public']['Enums']['user_role'];

interface AuthState {
    user: User | null;
    session: Session | null;
    role: UserRole | null;
    loading: boolean;
    initialized: boolean;

    setUser: (user: User | null) => void;
    setSession: (session: Session | null) => void;
    setRole: (role: UserRole | null) => void;
    signOut: () => Promise<void>;
    initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    session: null,
    role: null,
    loading: true,
    initialized: false,

    setUser: (user) => set({ user }),
    setSession: (session) => set({ session }),
    setRole: (role) => set({ role }),

    signOut: async () => {
        try {
            set({ loading: true });
            await authService.signOut();
            set({ user: null, session: null, role: null });
        } catch (error) {
            console.error('Sign out error:', error);
        } finally {
            set({ loading: false });
        }
    },

    initializeAuth: async () => {
        if (get().initialized) return;

        try {
            set({ loading: true });

            // Get initial session
            const { data: { session } } = await supabase.auth.getSession();
            const user = session?.user ?? null;

            let role: UserRole | null = null;
            if (user) {
                role = await authService.getUserRole(user.id);
            }

            set({ session, user, role, initialized: true });

            // Listen for changes
            supabase.auth.onAuthStateChange(async (_event, session) => {
                const currentUser = session?.user ?? null;
                // Only fetch role if user changed to avoid redundant calls
                if (currentUser && currentUser.id !== get().user?.id) {
                    const userRole = await authService.getUserRole(currentUser.id);
                    set({ session, user: currentUser, role: userRole });
                } else if (!currentUser) {
                    set({ session: null, user: null, role: null });
                } else {
                    set({ session, user: currentUser });
                }
            });

        } catch (error) {
            console.error('Auth initialization error:', error);
        } finally {
            set({ loading: false });
        }
    }
}));
