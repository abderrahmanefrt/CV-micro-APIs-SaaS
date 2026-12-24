import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  apiKey: string | null;
  email: string | null;
  credits: number;
  isAuthenticated: boolean;
  login: (email: string, apiKey: string, credits: number) => void;
  logout: () => void;
  updateCredits: (credits: number) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Read before the first render, so protected pages do not redirect to login on reload.
function readSavedSession() {
  const apiKey = localStorage.getItem('visionapi_key');
  const email = localStorage.getItem('visionapi_email');
  const credits = localStorage.getItem('visionapi_credits');
  if (!apiKey || !email) return null;
  return { apiKey, email, credits: credits ? parseInt(credits, 10) : 100 };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [saved] = useState(readSavedSession);
  const [apiKey, setApiKey] = useState<string | null>(saved?.apiKey ?? null);
  const [email, setEmail] = useState<string | null>(saved?.email ?? null);
  const [credits, setCredits] = useState(saved?.credits ?? 100);

  const login = (email: string, apiKey: string, credits: number) => {
    setApiKey(apiKey);
    setEmail(email);
    setCredits(credits);
    localStorage.setItem('visionapi_key', apiKey);
    localStorage.setItem('visionapi_email', email);
    localStorage.setItem('visionapi_credits', credits.toString());
  };

  const logout = () => {
    setApiKey(null);
    setEmail(null);
    setCredits(100);
    localStorage.removeItem('visionapi_key');
    localStorage.removeItem('visionapi_email');
    localStorage.removeItem('visionapi_credits');
  };

  const updateCredits = (c: number) => {
    setCredits(c);
    localStorage.setItem('visionapi_credits', c.toString());
  };

  return (
    <AuthContext.Provider value={{ apiKey, email, credits, isAuthenticated: !!apiKey, login, logout, updateCredits }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
