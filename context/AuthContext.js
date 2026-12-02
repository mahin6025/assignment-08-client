// context/AuthContext.js
"use client";
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // useEffect এর বদলে useState এর ভেতরে ফাংশন ব্যবহার করা হলো
  const [user, setUser] = useState(() => {
    // চেক করা হচ্ছে আমরা ব্রাউজারে আছি কি না (সার্ভার সাইড এরর এড়াতে)
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("winteraid_user");
      if (storedUser) {
        try {
          return JSON.parse(storedUser);
        } catch (error) {
          console.error("Failed to parse user data", error);
          return null;
        }
      }
    }
    return null;
  });

  // লগইন ফাংশন
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("winteraid_user", JSON.stringify(userData));
  };

  // লগআউট ফাংশন
  const logout = () => {
    setUser(null);
    localStorage.removeItem("winteraid_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// কাস্টম হুক
export const useAuth = () => useContext(AuthContext); 