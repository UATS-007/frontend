import { jwtDecode } from 'jwt-decode';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AuthContext, type AuthContextValue, type GoogleUser } from '@/context/auth-context';
import { fetcher } from '@/lib/fetcher';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<GoogleUser | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [signedOut, setSignedOut] = useState(false);

  const signIn = useCallback(async (credential: string) => {
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        idToken: credential,
      }),
    };

    try {
      await fetcher('/auth/google/sign-in', options);
    } catch (error) {
      if ((error as { status?: number }).status !== 404) {
        return false;
      }

      try {
        await fetcher('/auth/google/sign-up', options);
      } catch {
        return false;
      }
    }

    const googleUser = jwtDecode<GoogleUser>(credential);
    setUser(googleUser);
    localStorage.setItem('user', JSON.stringify(googleUser));
    setSignedOut(false);
    return true;
  }, []);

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
