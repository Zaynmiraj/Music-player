import React, { createContext, useContext, useState } from 'react';

interface Colors {
  primary: string;
  primaryDark: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  warning: string;
}

interface Theme {
  isDark: boolean;
  colors: Colors;
}

const lightColors: Colors = {
  primary: '#6366F1',
  primaryDark: '#4F46E5',
  secondary: '#EC4899',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  surfaceVariant: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
};

const darkColors: Colors = {
  primary: '#818CF8',
  primaryDark: '#6366F1',
  secondary: '#F472B6',
  background: '#0F172A',
  surface: '#1E293B',
  surfaceVariant: '#334155',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#475569',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
};

interface ThemeContextType {
  theme: Theme;
  colors: Colors;
  isDark: boolean;
  toggleTheme: () => void;
  setCustomWallpaper: (uri: string) => void;
  wallpaper: string | null;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [wallpaper, setWallpaper] = useState<string | null>(null);

  const colors = isDark ? darkColors : lightColors;
  const theme: Theme = { isDark, colors };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const setCustomWallpaper = (uri: string) => {
    setWallpaper(uri);
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      colors, 
      isDark, 
      toggleTheme, 
      setCustomWallpaper, 
      wallpaper 
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}