import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_META, NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { usePreferences } from '../hooks/usePreferences';
import { buildProjectsFilterUrl } from '../utils/filterUtils';

export const Footer: React.FC = () => {
  const { effectiveProfile, setAdminOpen, setCommandPaletteOpen } = usePreferences();

  const socialItems = [
    {
      label: 'Email',
      value: effectiveProfile.email,
      href: effectiveProfile.email ? `mailto:${effectiveProfile.email}` : '',
    },
    {
      label: 'LinkedIn',
      value: effectiveProfile.linkedinUrl,
      href: effectiveProfile.linkedinUrl,
    },
    {
      label: 'GitHub',
      value: effectiveProfile.githubUrl,
      href: effectiveProfile.githubUrl,
    },
    {
      label: 'Instagram',
      value: effectiveProfile.instagramUrl,
      href: effectiveProfile.instagramUrl,
    },
  ];

  return (
    <footer
      className="no-print border-t hairline-border mt-24"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b hairline-border">
          {/* Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-9 h-9 flex items-center justify-center font-display font-bold text-xs"
                style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
              >
                {effectiveProfile.monogram}
              </span>
              <div>
                <p className="font-display font-semibold text-base">{PROFILE_DATA.name}</p>
                <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  Creative Technologist &amp; Builder
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md mb-5" style={{ color: 'var(--muted)' }}>
              {effectiveProfile.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-1.5 font-mono-meta text-[10px]"
                style={{ color: 'var(--muted)' }}
              >
                <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                {PROFILE_DATA.location}
              </span>
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono-meta text-[10px] cursor-pointer transition-colors hover:opacity-80"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-2)',
                  color: 'var(--text)',
                }}
              >
                <SlidersHorizontal className="w-3 h-3" />
                Edit Profile / Links
              </button>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <p className="font-mono-meta text-[10px] mb-4" style={{ color: 'var(--muted)' }}>
              Index
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm editorial-link transition-opacity opacity-80 hover:opacity-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-2">
            <p className="font-mono-meta text-[10px] mb-4" style={{ color: 'var(--muted)' }}>
              Disciplines
            </p>
            <ul className="space-y-2.5">
              {CATEGORY_META.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={buildProjectsFilterUrl({ category: cat.id })}
                    className="text-sm editorial-link transition-opacity opacity-80 hover:opacity-100"
                  >
                    {cat.id}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editable Social Links */}
          <div className="lg:col-span-3">
            <p className="font-mono-meta text-[10px] mb-4" style={{ color: 'var(--muted)' }}>
              Channels (Editable)
            </p>
            <ul className="space-y-2.5">
              {socialItems.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.label === 'Email' ? undefined : '_blank'}
                      rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-1.5 editorial-link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAdminOpen(true)}
                      className="inline-flex items-center gap-2 text-left cursor-pointer opacity-70 hover:opacity-100"
                      style={{ color: 'var(--muted)' }}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-meta text-[9px] px-1.5 py-0.5 border hairline-border">
                        Add URL
                      </span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
            © 2026 {PROFILE_DATA.name} — All verified content sourced from portfolioData.ts
          </p>
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            className="font-mono-meta text-[10px] cursor-pointer hover:opacity-100 opacity-75 inline-flex items-center gap-2"
            style={{ color: 'var(--muted)' }}
          >
            <span>Command Palette</span>
            <kbd className="px-1.5 py-0.5 border hairline-border">Ctrl+K</kbd>
          </button>
        </div>
      </div>
    </footer>
  );
};
