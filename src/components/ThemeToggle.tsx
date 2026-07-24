import React, { useState, useRef, useEffect } from 'react';
import { useTheme, ThemeMode, ColorPalette } from '../context/ThemeContext';
import { Sun, Moon, Sparkles, Palette, Check, Droplet } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { mode, palette, setMode, setPalette, mode: currentMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const modes: { id: ThemeMode; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'dark', label: 'Dark Midnight', icon: <Moon className="w-4 h-4 text-indigo-400" />, desc: 'Sleek dark slate' },
    { id: 'dim', label: 'Dim Charcoal', icon: <Droplet className="w-4 h-4 text-cyan-400" />, desc: 'Eye-friendly soft dark' },
    { id: 'light', label: 'Light Clean', icon: <Sun className="w-4 h-4 text-amber-500" />, desc: 'High contrast crisp light' },
  ];

  const palettes: { id: ColorPalette; name: string; colorClass: string; borderClass: string }[] = [
    { id: 'indigo', name: 'Indigo & Blue', colorClass: 'bg-indigo-500', borderClass: 'border-indigo-500' },
    { id: 'cyan', name: 'Cyan & Teal', colorClass: 'bg-cyan-500', borderClass: 'border-cyan-500' },
    { id: 'emerald', name: 'Emerald Green', colorClass: 'bg-emerald-500', borderClass: 'border-emerald-500' },
    { id: 'purple', name: 'Purple & Pink', colorClass: 'bg-purple-500', borderClass: 'border-purple-500' },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-semibold transition-all ${
          currentMode === 'light'
            ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
            : 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
        }`}
        title="Customize Theme & Color Palette"
        aria-label="Customize Theme & Color Palette"
        id="theme-toggle-btn"
      >
        <Palette className="w-4 h-4 text-cyan-400 animate-pulse" />
        <span className="hidden sm:inline">Theme</span>
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 mt-2 w-72 rounded-2xl p-4 shadow-2xl border z-50 animate-in fade-in zoom-in-95 ${
            currentMode === 'light'
              ? 'bg-white border-slate-200 text-slate-900 shadow-slate-300/50'
              : 'bg-slate-900 border-slate-800 text-white shadow-black/80'
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/20 mb-3">
            <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Theme Appearance</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-medium">
              Live Switcher
            </span>
          </div>

          {/* Mode Selector */}
          <div className="space-y-1.5 mb-4">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Background Mode
            </div>
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold transition-all ${
                  mode === m.id
                    ? currentMode === 'light'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900'
                      : 'bg-indigo-950/60 border-indigo-500 text-white'
                    : currentMode === 'light'
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-slate-800/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {m.icon}
                  <div className="text-left">
                    <div>{m.label}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{m.desc}</div>
                  </div>
                </div>
                {mode === m.id && <Check className="w-4 h-4 text-cyan-400" />}
              </button>
            ))}
          </div>

          {/* Color Palette Selector */}
          <div className="space-y-2 pt-2 border-t border-slate-800/20">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Accent Color Palette
            </div>
            <div className="grid grid-cols-2 gap-2">
              {palettes.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPalette(p.id)}
                  className={`p-2 rounded-xl border flex items-center gap-2 text-xs font-medium transition-all ${
                    palette === p.id
                      ? `${p.borderClass} ${currentMode === 'light' ? 'bg-slate-100' : 'bg-slate-800'}`
                      : 'border-slate-700/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <span className={`w-3.5 h-3.5 rounded-full ${p.colorClass}`} />
                  <span className="text-[11px] truncate">{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
