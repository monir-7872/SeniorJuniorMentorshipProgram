'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyThemeToDom(newTheme: Theme) {
  const root = document.documentElement;
  if (newTheme === 'dark') {
    root.classList.add('dark');
    root.style.backgroundColor = '#0b0f19';
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.backgroundColor = '#EEF2F6';
    root.style.colorScheme = 'light';
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const storedTheme = (window.localStorage.getItem('mentorlink_theme') ||
        window.localStorage.getItem('theme')) as Theme | null;
      const initial: Theme =
        storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'dark';
      setThemeState(initial);
      applyThemeToDom(initial);
    } catch {
      applyThemeToDom('dark');
    }
    setMounted(true);
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      window.localStorage.setItem('mentorlink_theme', newTheme);
      window.localStorage.setItem('theme', newTheme);
      applyThemeToDom(newTheme);
    } catch {
      // Storage error
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme: mounted ? theme : 'dark', toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
