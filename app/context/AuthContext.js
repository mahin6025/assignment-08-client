"use client";

import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // ✅ FIX: Read localStorage directly inside a lazy initializer function.
  // This only runs once on the very first render, avoiding the extra render cycle.
  const [user, setUser] = useState(() => {
    if (typeof window === 'undefined') return null; // Guard for server-side rendering
    try {
      const storedUser = localStorage.getItem('winteraid_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      return null;
    }
  });

  // 2. Update state AND localStorage when logging in
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('winteraid_user', JSON.stringify(userData));
  };

  // 3. Clear both state and localStorage when logging out
  const logout = () => {
    setUser(null);
    localStorage.removeItem('winteraid_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);