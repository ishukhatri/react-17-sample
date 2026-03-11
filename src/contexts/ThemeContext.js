/**
 * Theme Context
 *
 * React 17 Feature: Context API
 * - createContext() creates a context with a default value
 * - Context.Provider passes data through the component tree
 * - useContext() hook consumes context in function components
 * - Context.Consumer can also be used (class component style)
 */
import { createContext, useContext, useState, useCallback } from 'react';

// createContext with default value
export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // useCallback to memoize the toggle function
  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      // Apply theme to document for CSS custom properties
      document.documentElement.setAttribute('data-theme', next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to consume theme context - encapsulates useContext
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
