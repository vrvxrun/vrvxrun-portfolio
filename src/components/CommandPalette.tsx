import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Box,
  Compass,
  Layers,
  Moon,
  Palette,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS_DATA,
  NAV_ITEMS,
  PALETTES,
  PORTFOLIO_WORKS,
  SKILLS_DATA,
} from '../data/portfolioData';
import { usePreferences } from '../hooks/usePreferences';
import { buildProjectsFilterUrl } from '../utils/filterUtils';
import { fuzzyMatchAny } from '../utils/fuzzySearch';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  subtitle: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

const CommandPalettePanel: React.FC = () => {
  const navigate = useNavigate();
  const {
    setCommandPaletteOpen,
    openCaseStudy,
    setPalette,
    palette,
    theme,
    toggleTheme,
    setAdminOpen,
  } = usePreferences();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(t);
  }, []);

  const actions = useMemo<CommandAction[]>(() => {
    const pageActions: CommandAction[] = NAV_ITEMS.map((item) => ({
      id: `page-${item.path}`,
      group: 'Pages',
      label: item.label,
      subtitle: `Navigate to ${item.path}`,
      keywords: `page navigate route ${item.label} ${item.path}`,
      icon: <Compass className="w-4 h-4" />,
      run: () => navigate(item.path),
    }));

    const productActions: CommandAction[] = PORTFOLIO_WORKS.filter(
      (w) => w.kind === 'product'
    ).map((w) => ({
      id: `prod-${w.id}`,
      group: 'Flagship Products',
      label: w.title,
      subtitle: `${w.status} · ${w.categories.join(', ')}`,
      keywords: `${w.title} ${w.summary} ${w.features.join(' ')} ${w.categories.join(' ')}`,
      icon: <Box className="w-4 h-4" />,
      run: () => openCaseStudy(w),
    }));

    const projectActions: CommandAction[] = PORTFOLIO_WORKS.filter(
      (w) => w.kind === 'project'
    ).map((w) => ({
      id: `proj-${w.id}`,
      group: 'Substantive Projects',
      label: w.title,
      subtitle: `${w.status} · ${w.categories.join(', ')}`,
      keywords: `${w.title} ${w.summary} ${w.categories.join(' ')} ${w.relatedSkills.join(' ')}`,
      icon: <Layers className="w-4 h-4" />,
      run: () => openCaseStudy(w),
    }));

    const certActions: CommandAction[] = CERTIFICATIONS_DATA.map((c) => ({
      id: `cert-${c.id}`,
      group: 'Certifications',
      label: c.title,
      subtitle: `${c.issuer} · ${c.status} · View linked projects`,
      keywords: `${c.title} ${c.issuer} ${c.id} ${c.category}`,
      icon: <Award className="w-4 h-4" />,
      run: () => navigate(buildProjectsFilterUrl({ cert: c.id })),
    }));

    const skillActions: CommandAction[] = SKILLS_DATA.map((s) => ({
      id: `skill-${s.id}`,
      group: 'Skills',
      label: s.name,
      subtitle: `${s.category} · Filter related projects`,
      keywords: `${s.name} ${s.category} ${s.note}`,
      icon: <Sparkles className="w-4 h-4" />,
      run: () => navigate(buildProjectsFilterUrl({ skill: s.name })),
    }));

    const paletteActions: CommandAction[] = PALETTES.map((p) => ({
      id: `pal-${p.id}`,
      group: 'Studio Appearance',
      label: `Palette: ${p.name}`,
      subtitle: palette === p.id ? 'Currently active' : p.tagline,
      keywords: `palette theme colour color ${p.name} ${p.id}`,
      icon: <Palette className="w-4 h-4" />,
      run: () => setPalette(p.id),
    }));

    const utilityActions: CommandAction[] = [
      {
        id: 'toggle-theme',
        group: 'Studio Appearance',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        subtitle: `Currently in ${theme} mode`,
        keywords: 'theme dark light mode toggle appearance',
        icon: theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        run: () => toggleTheme(),
      },
      {
        id: 'open-admin',
        group: 'Studio Appearance',
        label: 'Open Studio Editor (Editable Placeholders)',
        subtitle: 'Edit monogram, email, socials, and current experience locally',
        keywords: 'admin editor profile monogram email social links experience edit',
        icon: <SlidersHorizontal className="w-4 h-4" />,
        run: () => setAdminOpen(true),
      },
    ];

    return [
      ...pageActions,
      ...productActions,
      ...projectActions,
      ...certActions,
      ...skillActions,
      ...paletteActions,
      ...utilityActions,
    ];
  }, [navigate, openCaseStudy, palette, setPalette, theme, toggleTheme, setAdminOpen]);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return actions.slice(0, 18);
    return actions
      .map((item) => ({
        item,
        score: fuzzyMatchAny(q, [item.label, item.subtitle, item.group, item.keywords]),
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.item)
      .slice(0, 20);
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setCommandPaletteOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const chosen = filtered[selectedIndex];
        setCommandPaletteOpen(false);
        chosen.run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, selectedIndex, setCommandPaletteOpen]);

  const grouped = filtered.reduce<Record<string, { action: CommandAction; index: number }[]>>(
    (acc, action, index) => {
      if (!acc[action.group]) acc[action.group] = [];
      acc[action.group].push({ action, index });
      return acc;
    },
    {}
  );

  return (
    <div
      className="no-print fixed inset-0 z-[95] flex items-start justify-center pt-[10vh] px-4 animate-overlay"
      style={{ backgroundColor: 'rgba(8, 12, 10, 0.55)', backdropFilter: 'blur(4px)' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setCommandPaletteOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-2xl border shadow-2xl overflow-hidden animate-modal"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text)',
        }}
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b hairline-border">
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search pages, products, projects, skills, certifications, palettes…"
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: 'var(--text)' }}
            aria-label="Search commands"
          />
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(false)}
            aria-label="Close command palette"
            className="w-7 h-7 flex items-center justify-center border cursor-pointer"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--muted)' }}>
              No commands match “{query}”. Try searching for Chapterly, Finbuz, Oracle, or Cobalt.
            </div>
          ) : (
            Object.entries(grouped).map(([group, entries]) => (
              <div key={group} className="mb-2 last:mb-0">
                <p
                  className="font-mono-meta text-[10px] px-3 py-1.5"
                  style={{ color: 'var(--muted)' }}
                >
                  {group}
                </p>
                {entries.map(({ action, index }) => {
                  const active = index === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => {
                        setCommandPaletteOpen(false);
                        action.run();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-left cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--surface-2)' : 'transparent',
                        color: 'var(--text)',
                      }}
                    >
                      <span
                        className="w-8 h-8 flex items-center justify-center border shrink-0"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          color: active ? 'var(--accent)' : 'var(--muted)',
                          backgroundColor: 'var(--surface)',
                        }}
                      >
                        {action.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">{action.label}</p>
                        <p className="text-xs truncate" style={{ color: 'var(--muted)' }}>
                          {action.subtitle}
                        </p>
                      </div>
                      {active && (
                        <kbd
                          className="font-mono text-[10px] px-1.5 py-0.5 border shrink-0"
                          style={{ borderColor: 'var(--border-strong)', color: 'var(--muted)' }}
                        >
                          ↵
                        </kbd>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div
          className="flex items-center justify-between px-4 py-2.5 border-t hairline-border text-[10px] font-mono-meta"
          style={{ backgroundColor: 'var(--surface-2)', color: 'var(--muted)' }}
        >
          <span>↑↓ Navigate · ↵ Select · Esc Close</span>
          <span>Ctrl+K / ⌘K / /</span>
        </div>
      </div>
    </div>
  );
};

export const CommandPalette: React.FC = () => {
  const { commandPaletteOpen } = usePreferences();
  if (!commandPaletteOpen) return null;
  return <CommandPalettePanel />;
};
