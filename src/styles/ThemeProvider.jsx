import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import theme from '../styles/theme';

// Create theme context
const ThemeContext = createContext({
  themeMode: 'light',
  toggleTheme: () => {},
});

// Custom hook for using the theme context
export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  // Check for stored preference or system preference
  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem('theme-mode');
    if (storedTheme) return storedTheme;
    
    // Check for system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  };

  const [themeMode, setThemeMode] = useState('light'); // Default to light (will be updated in useEffect)

  // Set the initial theme on mount
  useEffect(() => {
    setThemeMode(getInitialTheme());
  }, []);

  // Update localStorage when theme changes
  useEffect(() => {
    localStorage.setItem('theme-mode', themeMode);
    // Update document body attribute for global CSS styling
    document.body.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  // Toggle theme function
  const toggleTheme = () => {
    setThemeMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ themeMode, toggleTheme }}>
      <StyledThemeProvider theme={theme[themeMode]}>
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;