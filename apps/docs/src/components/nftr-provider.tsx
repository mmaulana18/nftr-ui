'use client';

import * as React from 'react';

export type NftrDensity = 'tight' | 'normal' | 'relaxed';
export type NftrSurface = 'flat' | 'elevated' | 'glass';
export type NftrTheme = 'light' | 'dark';

interface NftrContextValue {
  density: NftrDensity;
  setDensity: (d: NftrDensity) => void;
  surface: NftrSurface;
  setSurface: (s: NftrSurface) => void;
  strokeEnabled: boolean;
  setStrokeEnabled: (enabled: boolean) => void;
  toggleStroke: () => void;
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
  const [surface, setSurface] = React.useState<NftrSurface>('elevated');
  const [strokeEnabled, setStrokeEnabled] = React.useState<boolean>(true);
  const [theme, setTheme] = React.useState<NftrTheme>('light');

  // Lock the main website shell permanently to "relaxed" density.
  // Only theme (light/dark) changes on <html>; demo density, surface, and stroke
  // are scoped strictly inside <DemoStage> preview boxes.
  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-density', 'relaxed');
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = React.useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleStroke = React.useCallback(() => {
    setStrokeEnabled(prev => !prev);
  }, []);

  const value = React.useMemo<NftrContextValue>(
    () => ({
      density,
      setDensity,
      surface,
      setSurface,
      strokeEnabled,
      setStrokeEnabled,
      toggleStroke,
      theme,
      setTheme,
      toggleTheme,
      strokeLabel: STROKE_MAP[density]
    }),
    [density, surface, strokeEnabled, toggleStroke, theme, toggleTheme]
  );

  return <NftrContext.Provider value={value}>{children}</NftrContext.Provider>;
}

export function useNftr() {
  const ctx = React.useContext(NftrContext);
  if (!ctx) throw new Error('useNftr must be used within NftrProvider');
  return ctx;
}
