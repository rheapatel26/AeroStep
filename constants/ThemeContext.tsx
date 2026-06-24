import React, { createContext, useContext, useState, useMemo } from 'react';
import { DARK, LIGHT, Theme } from './theme';

interface ThemeContextValue {
  theme:      Theme;
  isDark:     boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme:      LIGHT,
  isDark:     false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  const value = useMemo<ThemeContextValue>(() => ({
    theme:      isDark ? DARK : LIGHT,
    isDark,
    toggleTheme: () => setIsDark((d) => !d),
  }), [isDark]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

/** Access the current theme tokens and toggle function */
export function useTheme() {
  return useContext(ThemeContext);
}
