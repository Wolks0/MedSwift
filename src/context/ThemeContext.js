// src/context/ThemeContext.js
import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = (value) => {
    if (value !== undefined) {
      setIsDarkMode(value);
    } else {
      setIsDarkMode(!isDarkMode);
    }
  };

  const colors = {
    background: isDarkMode ? '#111827' : '#F0FFF0',
    card: isDarkMode ? '#1f2937' : '#F0FFF0',
    text: isDarkMode ? '#f9fafb' : '#111827',
    textSecondary: isDarkMode ? '#9ca3af' : '#6b7280',
    primary: '#1E2394',
    border: isDarkMode ? '#374151' : '#e5e7eb',
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};
