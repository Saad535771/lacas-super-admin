// src/auth/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
const AuthContext = createContext();
const USERS = [
  { email: "admin@lacas.com", password: "admin123", role: "super-admin", name: "Super Admin" },
];
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const login = async (email, password) => {
    // Asli API call ki jagah yahan dummy logic hai
    const matchedUser = USERS.find(u => u.email === email && u.password === password);
    if (matchedUser) {
      // User data mein role aur name shamil hai, jo navigation ke liye zaroori hai
      const userData = { email: matchedUser.email, name: matchedUser.name, role: matchedUser.role };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, user: userData };
    } else {
      return { success: false, message: 'Invalid credentials' };
    }
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
