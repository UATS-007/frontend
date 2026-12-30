import { createContext } from 'react';

export type GoogleUser = {
  email: string;
  name: string;
  picture?: string;
};

export interface AuthContextValue {
  user: GoogleUser | null;
  signedOut: boolean;
  signIn: (credential: string) => Promise<boolean>;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
