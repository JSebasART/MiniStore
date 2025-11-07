// src/features/auth/domain/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../../../services/supabase';
import { signInUser, signUpUser, signOutUser, signInWithProvider } from '../services/authService';

interface AuthState {
  session: Session | null;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    session: null,
    user: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthState({
        session,
        user: session?.user ?? null,
        loading: false,
        error: null,
      });
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setAuthState({
          session,
          user: session?.user ?? null,
          loading: false,
          error: null,
        });
      }
    );

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  const handleSignInWithGoogle = async () => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    const { error } = await signInWithProvider('google');

    if (error) {
      setAuthState(prev => ({ ...prev, loading: false, error: error.message }));
      return false;
    }
    return true;
  };
  const handleSignIn = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    const { error } = await signInUser({ email, password });
    
    if (error) {
      setAuthState(prev => ({ ...prev, loading: false, error: error.message }));
      return false;
    }
    return true;
  };

  const handleSignUp = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    const { error } = await signUpUser({ email, password });
    
    if (error) {
      setAuthState(prev => ({ ...prev, loading: false, error: error.message }));
      return { success: false, message: error.message };
    }
    setAuthState(prev => ({ ...prev, loading: false }));
    return { success: true, message: "¡Revisa tu correo para confirmar!" };
  };

  const handleSignOut = async () => {
    await signOutUser();
  };

  return {
    ...authState,
    signIn: handleSignIn,
    signUp: handleSignUp,
    signOut: handleSignOut,
    signInWithGoogle: handleSignInWithGoogle,
  };
};