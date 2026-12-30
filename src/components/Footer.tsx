import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { CATEGORY_META, NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { usePreferences } from '../hooks/usePreferences';
import { buildProjectsFilterUrl } from '../utils/filterUtils';

export const Footer: React.FC = () => {
  const { setCommandPaletteOpen } = usePreferences();

  const configuredChannels = [
    PROFILE_DATA.socialLinks.email
      ? {
          label: 'Email',
          href: `mailto:${PROFILE_DATA.socialLinks.email}`,
          external: false,
        }
      : null,
    PROFILE_DATA.socialLinks.linkedin
      ? {
          label: 'LinkedIn',
          href: PROFILE_DATA.socialLinks.linkedin,
          external: true,
        }
      : null,
    PROFILE_DATA.socialLinks.github
      ? {
          label: 'GitHub',
          href: PROFILE_DATA.socialLinks.github,
          external: true,
        }
      : null,
    PROFILE_DATA.socialLinks.instagram
      ? {
          label: 'Instagram',
          href: PROFILE_DATA.socialLinks.instagram,
          external: true,
        }
      : null,
  ].filter((item): item is { label: string; href: string; external: boolean } => Boolean(item));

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
                {PROFILE_DATA.monogram}
              </span>
              <div>
                <p className="font-display font-semibold text-base">{PROFILE_DATA.name}</p>
                <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  Creative Technologist &amp; Builder
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md mb-5" style={{ color: 'var(--muted)' }}>
              {PROFILE_DATA.intro}
            </p>
            <span
              className="inline-flex items-center gap-1.5 font-mono-meta text-[10px]"
              style={{ color: 'var(--muted)' }}
            >
              <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
              {PROFILE_DATA.location}
            </span>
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
                    className="text-sm editorial-link transition-opacity opacity-85 hover:opacity-100"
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
                    className="text-sm editorial-link transition-opacity opacity-85 hover:opacity-100"
                  >
                    {cat.id}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Read-only Public Social Channels */}
          <div className="lg:col-span-3">
            <p className="font-mono-meta text-[10px] mb-4" style={{ color: 'var(--muted)' }}>
              Channels
            </p>
            {configuredChannels.length > 0 ? (
              <ul className="space-y-2.5">
                {configuredChannels.map((item) => (
                  <li key={item.label} className="text-sm">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                Reach out via the{' '}
                <Link
                  to="/contact"
                  className="underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
                  style={{ color: 'var(--text)' }}
                >
                  contact page
                </Link>
                .
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
            © 2026 {PROFILE_DATA.name} · {PROFILE_DATA.location}
          </p>
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open command palette"
            className="font-mono-meta text-[10px] cursor-pointer hover:opacity-100 opacity-85 inline-flex items-center gap-2"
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
