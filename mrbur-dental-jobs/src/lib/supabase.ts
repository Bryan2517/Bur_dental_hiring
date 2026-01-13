import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Database } from '@/types/database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase: SupabaseClient<Database> = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
  },
});

// Helper function to handle Supabase errors
export interface SupabaseError {
  error: boolean;
  message: string;
}

export const handleSupabaseError = (error: any): SupabaseError => {
  if (error) {
    console.error('Supabase error:', error);
    return {
      error: true,
      message: error.message || 'An unexpected error occurred',
    };
  }
  return { error: false, message: '' };
};

// Storage helpers
export enum StorageBucket {
  RESUMES = 'resumes',
  AVATARS = 'avatars',
  COMPANY_LOGOS = 'company-logos',
}

export const uploadFile = async (
  bucket: StorageBucket,
  path: string,
  file: File
): Promise<{ data: any; error: any }> => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: true,
    });

  return { data, error };
};

export const getPublicUrl = (bucket: StorageBucket, path: string): string => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};

export const deleteFile = async (
  bucket: StorageBucket,
  path: string
): Promise<{ error: any }> => {
  const { error } = await supabase.storage.from(bucket).remove([path]);
  return { error };
};