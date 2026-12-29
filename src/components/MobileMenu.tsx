import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUpRight, SlidersHorizontal, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { usePreferences } from '../hooks/usePreferences';
import { PaletteSwitcher } from './PaletteSwitcher';
import { ThemeToggle } from './ThemeToggle';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ open, onClose }) => {
  const { effectiveProfile, setAdminOpen } = usePreferences();

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[85] flex flex-col justify-between p-6 sm:p-10 animate-overlay overflow-y-auto"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Top Row */}
      <div className="flex items-center justify-between pb-6 border-b hairline-border">
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 flex items-center justify-center font-display font-bold text-xs"
            style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
          >
            {effectiveProfile.monogram}
          </span>
          <div>
            <p className="font-display font-semibold text-sm leading-none">
              {PROFILE_DATA.name}
            </p>
            <p className="font-mono-meta text-[10px] mt-1" style={{ color: 'var(--muted)' }}>
              Studio Navigation
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="w-10 h-10 flex items-center justify-center border cursor-pointer"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Large Editorial Links */}
      <nav aria-label="Mobile links" className="my-8 flex flex-col divide-y hairline-border">
        {NAV_ITEMS.map((item, idx) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={onClose}
            className="py-4 flex items-baseline justify-between group"
          >
            {({ isActive }) => (
              <>
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-mono-meta text-xs"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--muted)' }}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-tight transition-transform group-hover:translate-x-1"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--text)' }}
                  >
                    {item.label}
                  </span>
                </div>
                <span className="flex items-center gap-2">
                  {isActive && (
                    <span
                      className="font-mono-meta text-[10px] px-2 py-0.5 border"
                      style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                    >
                      Active
                    </span>
                  )}
                  <ArrowUpRight className="w-5 h-5 opacity-40" />
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Controls */}
      <div className="pt-6 border-t hairline-border space-y-5">
        <div>
          <p className="font-mono-meta text-[10px] mb-2.5" style={{ color: 'var(--muted)' }}>
            Live Colour Palette
          </p>
          <PaletteSwitcher inline />
        </div>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <ThemeToggle showLabel />
          <button
            type="button"
            onClick={() => {
              onClose();
              setAdminOpen(true);
            }}
            className="inline-flex items-center gap-2 px-3 h-8 border font-mono-meta text-[10px] cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text)',
            }}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Studio Editor
          </button>
        </div>
        <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
          {PROFILE_DATA.location}
        </p>
      </div>
    </div>
  );
};
