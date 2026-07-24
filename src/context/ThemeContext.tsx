import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'dark' | 'light' | 'dim';
export type ColorPalette = 'indigo' | 'cyan' | 'emerald' | 'purple';

interface ThemeContextType {
  mode: ThemeMode;
  palette: ColorPalette;
  setMode: (mode: ThemeMode) => void;
  setPalette: (palette: ColorPalette) => void;
  bgMain: string;
  bgCard: string;
  bgSubtle: string;
  borderMain: string;
  textMain: string;
  textMuted: string;
  accentPrimary: string;
  accentGradient: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    return (localStorage.getItem('portfolio_theme_mode') as ThemeMode) || 'dark';
  });

  const [palette, setPaletteState] = useState<ColorPalette>(() => {
    return (localStorage.getItem('portfolio_theme_palette') as ColorPalette) || 'indigo';
  });

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    localStorage.setItem('portfolio_theme_mode', newMode);
  };

  const setPalette = (newPalette: ColorPalette) => {
    setPaletteState(newPalette);
    localStorage.setItem('portfolio_theme_palette', newPalette);
  };

  // Dynamic Theme Classes based on Mode
  let bgMain = 'bg-slate-950';
  let bgCard = 'bg-slate-900';
  let bgSubtle = 'bg-slate-900/60';
  let borderMain = 'border-slate-800';
  let textMain = 'text-slate-100';
  let textMuted = 'text-slate-400';

  if (mode === 'light') {
    bgMain = 'bg-slate-50';
    bgCard = 'bg-white';
    bgSubtle = 'bg-slate-100/80';
    borderMain = 'border-slate-200';
    textMain = 'text-slate-900';
    textMuted = 'text-slate-600';
  } else if (mode === 'dim') {
    bgMain = 'bg-slate-900';
    bgCard = 'bg-slate-800/90';
    bgSubtle = 'bg-slate-800/50';
    borderMain = 'border-slate-700/80';
    textMain = 'text-slate-100';
    textMuted = 'text-slate-300';
  }

  // Accent Colors based on Palette
  let accentPrimary = 'text-indigo-400';
  let accentGradient = 'from-indigo-600 via-blue-600 to-cyan-500';

  if (palette === 'cyan') {
    accentPrimary = 'text-cyan-400';
    accentGradient = 'from-cyan-600 via-teal-600 to-emerald-500';
  } else if (palette === 'emerald') {
    accentPrimary = 'text-emerald-400';
    accentGradient = 'from-emerald-600 via-teal-600 to-cyan-500';
  } else if (palette === 'purple') {
    accentPrimary = 'text-purple-400';
    accentGradient = 'from-purple-600 via-indigo-600 to-pink-500';
  }

  return (
    <ThemeContext.Provider
      value={{
        mode,
        palette,
        setMode,
        setPalette,
        bgMain,
        bgCard,
        bgSubtle,
        borderMain,
        textMain,
        textMuted,
        accentPrimary,
        accentGradient,
      }}
    >
      <div className={`${mode === 'light' ? 'light-mode' : 'dark-mode'} transition-colors duration-300`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
