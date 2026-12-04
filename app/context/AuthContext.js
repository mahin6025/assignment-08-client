"use client";

import { createContext, useContext, useState, useSyncExternalStore } from 'react';

const AuthContext = createContext();

// --- External Store Helpers ---
const subscribe = (callback) => {
  // Listen for storage events to sync across tabs
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
};

const getSnapshot = () => {
  try {
    return localStorage.getItem('winteraid_user');
  } catch (e) {
    return null;
  }
};

// Server snapshot always returns null to match the initial server render
const getServerSnapshot = () => null; 
// -----------------------------

export function AuthProvider({ children }) {
  // ✅ FIX: useSyncExternalStore reads localStorage directly without causing hydration errors or lint warnings
  const storedUserString = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  // Derive the user object from the string snapshot
  const user = storedUserString ? JSON.parse(storedUserString) : null;

  const login = (userData) => {
    localStorage.setItem('winteraid_user', JSON.stringify(userData));
    // Dispatch a custom event to trigger re-render immediately in the same tab
    window.dispatchEvent(new Event('storage'));
  };

  const logout = () => {
    localStorage.removeItem('winteraid_user');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);