import { useAppStore } from '@/store/useAppStore';

export interface LocalUser {
  id: string;
  email: string;
}

export const useAuth = () => {
  const { isLoggedIn, currentUserId, email, localSignIn, localSignUp, localSignOut, profile } = useAppStore();

  const user: LocalUser | null = isLoggedIn && (currentUserId || profile.userId)
    ? { id: currentUserId || profile.userId, email }
    : null;

  const signIn = (emailVal: string, password: string): { error: string | null } => {
    return localSignIn(emailVal, password);
  };

  const signUp = (emailVal: string, password: string): { error: string | null } => {
    return localSignUp(emailVal, password);
  };

  const signOut = () => {
    localSignOut();
  };

  return { user, loading: false, signIn, signUp, signOut };
};
