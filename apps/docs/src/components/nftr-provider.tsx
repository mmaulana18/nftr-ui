'use client';

import * as React from 'react';

export type NftrDensity = 'tight' | 'normal' | 'relaxed';
export type NftrTheme = 'light' | 'dark';

interface NftrContextValue {
  density: NftrDensity;
  setDensity: (d: NftrDensity) => void;
  theme: NftrTheme;
  setTheme: (t: NftrTheme) => void;
  toggleTheme: () => void;
  strokeLabel: string;
}

const NftrContext = React.createContext<NftrContextValue | null>(null);

const STROKE_MAP: Record<NftrDensity, string> = {
  tight: '1.75px',
  normal: '1.5px',
  relaxed: '1.25px'
};

export function NftrProvider({ children }: { children: React.ReactNode }) {
  const [density, setDensity] = React.useState<NftrDensity>('relaxed');
  const [theme, setTheme] = React.useState<NftrTheme>('light');

  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-density', density);
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
  }, [density, theme]);

  const toggleTheme = React.useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const value = React.useMemo<NftrContextValue>(
    () => ({
      density,
      setDensity,
      theme,
      setTheme,
      toggleTheme,
      strokeLabel: STROKE_MAP[density]
    }),
    [density, theme, toggleTheme]
  );

  return <NftrContext.Provider value={value}>{children}</NftrContext.Provider>;
}

export function useNftr() {
  const ctx = React.useContext(NftrContext);
  if (!ctx) throw new Error('useNftr must be used within NftrProvider');
  return ctx;
}
