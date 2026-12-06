'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const THEME_KEY = 'portfolio-theme';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Start from 'light' so server and client render the same markup; the inline
  // script in layout.jsx has already set the right class on <html> before paint.
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) setTheme('dark');
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'light' ? 'dark' : 'light';
      const root = document.documentElement;
      root.classList.add('theme-transition');
      root.classList.remove('light', 'dark');
      root.classList.add(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* storage unavailable */
      }
      window.setTimeout(() => root.classList.remove('theme-transition'), 400);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
