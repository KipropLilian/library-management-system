import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { mergeGuestListIntoAccount } from '../lib/readingListStorage.js';

const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';

function readSession() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return { token: null, user: null };
    return { token, user: JSON.parse(localStorage.getItem(USER_KEY)) };
  } catch {
    return { token: null, user: null };
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  const login = useCallback((token, user) => {
    // Merge before switching accounts so the guest list lands in the right place.
    mergeGuestListIntoAccount(user.id);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    setSession({ token, user });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setSession({ token: null, user: null });
  }, []);

  const value = useMemo(
    () => ({ token: session.token, user: session.user, login, logout }),
    [session, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
