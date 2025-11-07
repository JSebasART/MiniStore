// src/features/auth/domain/services/authService.ts
import { supabase } from '../../../services/supabase';
import type { AuthUserCredentials } from '../../../types/auth';


export const signUpUser = async ({ email, password }: AuthUserCredentials) => {
  return await supabase.auth.signUp({ email, password });
};

export const signInUser = async ({ email, password }: AuthUserCredentials) => {
  return await supabase.auth.signInWithPassword({ email, password });
};

export const signOutUser = async () => {
  return await supabase.auth.signOut();
};

export const signInWithProvider = async (provider: 'google') => {
    return await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: 'http://localhost:5173/dashboard' 
      }
    });
  };