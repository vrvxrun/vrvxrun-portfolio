import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { PALETTES } from '../data/portfolioData';
import { usePreferences } from '../hooks/usePreferences';

interface PaletteSwitcherProps {
  inline?: boolean;
}

export const PaletteSwitcher: React.FC<PaletteSwitcherProps> = ({ inline = false }) => {
  const { palette, setPalette, theme } = usePreferences();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const current = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];

  useEffect(() => {
    if (!open || inline) return;
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open, inline]);

  if (inline) {
    return (
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Colour palette selector">
        {PALETTES.map((p) => {
          const swatch = p.swatches[theme];
          const active = p.id === palette;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setPalette(p.id)}
              className="inline-flex items-center gap-2 px-3 py-2 border text-left cursor-pointer transition-all"
              style={{
                backgroundColor: active ? 'var(--surface)' : 'var(--surface-2)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <span className="flex items-center -space-x-1">
                <span
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: swatch.accent, borderColor: 'var(--bg)' }}
                />
                <span
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: swatch.secondary, borderColor: 'var(--bg)' }}
                />
              </span>
              <span className="text-xs font-medium">{p.name}</span>
              {active && <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Switch colour palette"
        title={`Palette: ${current.name}`}
        className="inline-flex items-center gap-1.5 px-2.5 h-8 border cursor-pointer transition-colors"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--text)',
        }}
      >
        <span className="flex items-center -space-x-1">
          <span
            className="w-2.5 h-2.5 rounded-full border"
            style={{ backgroundColor: current.swatches[theme].accent, borderColor: 'var(--surface)' }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full border"
            style={{ backgroundColor: current.swatches[theme].secondary, borderColor: 'var(--surface)' }}
          />
        </span>
        <Palette className="w-3.5 h-3.5 opacity-70" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Available colour palettes"
          className="absolute right-0 mt-2 w-64 border p-1.5 shadow-xl z-[80] animate-modal"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="px-2.5 py-1.5 border-b hairline-border mb-1">
            <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
              Live Studio Palettes
            </p>
          </div>
          {PALETTES.map((p) => {
            const swatch = p.swatches[theme];
            const active = p.id === palette;
            return (
              <button
                key={p.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setPalette(p.id);
                  setOpen(false);
                }}
                className="w-full flex items-center justify-between gap-3 px-2.5 py-2 text-left cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--surface-2)' : 'transparent',
                  color: 'var(--text)',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex items-center shrink-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full border"
                      style={{ backgroundColor: swatch.bg, borderColor: 'var(--border-strong)' }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border -ml-1.5"
                      style={{ backgroundColor: swatch.secondary, borderColor: 'var(--surface)' }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border -ml-1.5"
                      style={{ backgroundColor: swatch.accent, borderColor: 'var(--surface)' }}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{p.name}</p>
                    <p className="text-[11px] truncate" style={{ color: 'var(--muted)' }}>
                      {p.tagline}
                    </p>
                  </div>
                </div>
                {active && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
