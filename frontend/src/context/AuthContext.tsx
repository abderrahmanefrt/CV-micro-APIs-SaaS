import { createContext, useContext, useState, useEffect } from 'react';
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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [credits, setCredits] = useState(100);

  useEffect(() => {
    const savedKey = localStorage.getItem('visionapi_key');
    const savedEmail = localStorage.getItem('visionapi_email');
    const savedCredits = localStorage.getItem('visionapi_credits');
    if (savedKey && savedEmail) {
      setApiKey(savedKey);
      setEmail(savedEmail);
      setCredits(savedCredits ? parseInt(savedCredits) : 100);
    }
  }, []);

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
