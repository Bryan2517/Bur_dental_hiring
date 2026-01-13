import { supabase } from '@/lib/supabase';
import { Database } from '@/types/database.types';

type UserRole = Database['public']['Enums']['user_role'];

export interface SignUpData {
    email: string;
    password: string;
    fullName: string;
    role: UserRole;
}

export const authService = {
    async signUp({ email, password, fullName, role }: SignUpData) {
        // 1. Sign up the user
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });

        if (authError) throw authError;
        if (!authData.user) throw new Error('User creation failed');

        // 2. Insert into profiles (Trigger usually handles this, but if not, we do it here)
        // Assuming a trigger exists on public.users -> public.profiles. 
        // If not, we might need to insert manually. For now, let's assume standard Supabase setup or manual insert if needed.
        // However, for roles, we definitely need to insert.

        // Wait a bit or ensure profile exists? 
        // Best practice: Use a transaction or Edge Function. Since we are client-side:

        // We will attempt to insert the role.
        const { error: roleError } = await supabase
            .from('user_roles')
            .insert({
                user_id: authData.user.id,
                role: role,
            });

        if (roleError) {
            console.error('Error assigning role:', roleError);
            // Optional: Cleanup auth user if role assignment fails?
        }

        // Also update profile with full name if metadata sync isn't set up
        const { error: profileError } = await supabase
            .from('profiles')
            .update({ full_name: fullName })
            .eq('id', authData.user.id);

        if (profileError) {
            // If update fails, it might be because the profile trigger hasn't run yet or doesn't exist.
            // Let's try upserting just in case.
            await supabase.from('profiles').upsert({
                id: authData.user.id,
                full_name: fullName,
                updated_at: new Date().toISOString()
            })
        }

        return { user: authData.user, session: authData.session };
    },

    async signIn(email: string, password: string) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;
        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },

    async getUserRole(userId: string): Promise<UserRole | null> {
        const { data, error } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', userId)
            .single();

        if (error) {
            console.error('Error fetching user role:', error);
            return null;
        }
        return data?.role || null;
    },

    async getSession() {
        return await supabase.auth.getSession();
    },

    async getCurrentUser() {
        return await supabase.auth.getUser();
    }
};
