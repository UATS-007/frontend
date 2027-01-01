import { jwtDecode } from 'jwt-decode';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AuthContext, type AuthContextValue, type GoogleUser } from '@/context/auth-context';
import { useSignInMutation, useSignUpMutation } from '@/api/auth';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<GoogleUser | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [signedOut, setSignedOut] = useState(false);

  const [signInRequest] = useSignInMutation();
  const [signUpRequest] = useSignUpMutation();

  const signIn = useCallback(
    async (credential: string) => {
      try {
        await signInRequest(credential).unwrap();
      } catch (error) {
        if ((error as { status?: number }).status !== 404) return false;
        try {
          await signUpRequest(credential).unwrap();
        } catch {
          return false;
        }
      }

      const googleUser = jwtDecode<GoogleUser>(credential);
      setUser(googleUser);
      localStorage.setItem('user', JSON.stringify(googleUser));
      setSignedOut(false);
      return true;
    },
    [signInRequest, signUpRequest]
  );

  const signOut = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
    setSignedOut(true);
  }, []);

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      signedOut,
      signIn,
      signOut,
    }),
    [user, signedOut, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
