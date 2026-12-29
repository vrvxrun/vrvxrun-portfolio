import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { usePreferences } from '../hooks/usePreferences';
import { PaletteSwitcher } from './PaletteSwitcher';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const { setCommandPaletteOpen, effectiveProfile } = usePreferences();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled ? 'backdrop-blur-md shadow-xs' : ''
      }`}
      style={{
        backgroundColor: scrolled
          ? 'color-mix(in srgb, var(--bg) 88%, transparent)'
          : 'var(--bg)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Editable Monogram / Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 shrink-0 group"
          aria-label="Varun Verma — Home"
        >
          <span
            className="w-8 h-8 flex items-center justify-center font-display font-bold text-xs tracking-tight border transition-colors"
            style={{
              backgroundColor: 'var(--text)',
              color: 'var(--bg)',
              borderColor: 'var(--text)',
            }}
          >
            {effectiveProfile.monogram}
          </span>
          <span className="hidden sm:inline font-display font-semibold text-sm tracking-tight whitespace-nowrap">
            Varun Verma
          </span>
        </Link>

        {/* Desktop Single-line Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative px-2.5 xl:px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent)' : 'var(--text)',
              })}
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-2.5 right-2.5 -bottom-[17px] h-[2px]"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open command palette (Ctrl+K or /)"
            className="inline-flex items-center gap-2 px-2.5 h-8 border cursor-pointer transition-colors hover:opacity-90"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--muted)',
            }}
          >
            <Search className="w-3.5 h-3.5" style={{ color: 'var(--text)' }} />
            <span className="hidden xl:inline text-xs" style={{ color: 'var(--muted)' }}>
              Search
            </span>
            <kbd
              className="hidden sm:inline-flex items-center px-1 py-0.5 text-[10px] font-mono border leading-none"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--muted)',
                backgroundColor: 'var(--surface-2)',
              }}
            >
              ⌘K
            </kbd>
          </button>

          <div className="hidden sm:flex items-center gap-1.5">
            <PaletteSwitcher />
            <ThemeToggle compact />
          </div>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 border cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text)',
            }}
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
