'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'dark' | 'light';

interface ThemeCtx {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeCtx>({ theme: 'dark', toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('mh-theme') as Theme | null;
    const next = saved ?? 'dark';
    setTheme(next);
    const html = document.documentElement;
    html.classList.remove('theme-light', 'theme-dark');
    html.classList.add(next === 'light' ? 'theme-light' : 'theme-dark');
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      const html = document.documentElement;
      html.classList.remove('theme-light', 'theme-dark');
      html.classList.add(next === 'light' ? 'theme-light' : 'theme-dark');
      localStorage.setItem('mh-theme', next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
