import React, { createContext, useState, useEffect } from 'react';
import { authService, checkServerStatus } from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [apiMode, setApiMode] = useState('Checking...');

  useEffect(() => {
    // Check initial user session from localStorage
    const savedUser = localStorage.getItem('aura_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Check system preference or saved theme
    const savedTheme = localStorage.getItem('aura_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Ping API server to see mode (server vs emulation fallback)
    const checkStatus = async () => {
      const status = await checkServerStatus();
      setApiMode(status.mode);
      setLoading(false);
    };
    checkStatus();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await authService.login(email, password);
      setUser(data);
      localStorage.setItem('aura_user', JSON.stringify(data));
      // Re-verify server status on auth
      const status = await checkServerStatus();
      setApiMode(status.mode);
      return data;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const data = await authService.register(name, email, password);
      setUser(data);
      localStorage.setItem('aura_user', JSON.stringify(data));
      return data;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aura_user');
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('aura_theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        theme,
        toggleTheme,
        apiMode,
        setApiMode
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
