import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CERTIFICATIONS_DATA,
  PORTFOLIO_WORKS,
  SKILLS_DATA,
} from '../data/portfolioData';
import type { PortfolioCategory } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { filterPortfolioWorks, getCertificationById } from '../utils/filterUtils';
import { EmptyState } from '../components/EmptyState';
import { ProjectCard } from '../components/ProjectCard';

export const ProjectsPage: React.FC = () => {
  useDocumentTitle(
    'Projects Archive — Varun Verma | Cross-Linked Works',
    'Search and filter Varun Verma’s flagship digital products and substantive projects by category, skill, and certification.',
    { canonicalPath: '/projects' }
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('category') ?? '';
  const category = CATEGORIES.includes(rawCategory as PortfolioCategory)
    ? (rawCategory as PortfolioCategory)
    : '';
  const cert = searchParams.get('cert') ?? '';
  const skill = searchParams.get('skill') ?? '';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: false });
  };

  const resetAll = () => {
    setSearchParams({}, { replace: false });
  };

  const filtered = useMemo(
    () => filterPortfolioWorks(PORTFOLIO_WORKS, { query, category, cert, skill }),
    [query, category, cert, skill]
  );

  const flagshipResults = filtered.filter((w) => w.kind === 'product');
  const projectResults = filtered.filter((w) => w.kind === 'project');

  const activeCert = cert ? getCertificationById(cert) : undefined;
  const hasFilters = Boolean(query || category || cert || skill);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-16">
      <div className="mb-10">
        <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
          Page 03 / Connected Project Archive
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[0.98] tracking-tight mb-5 max-w-4xl">
          Every product &amp; operational system, indexed.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
          Filter all nine works simultaneously by category, skill, certification, or keyword. Active filters stay synchronised with the URL for sharing and browser navigation.
        </p>
      </div>

      {/* Filter Control Bar */}
      <section
        aria-label="Project archive filters"
        className="surface-card p-5 sm:p-6 mb-8 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Input */}
          <div className="md:col-span-5">
            <label htmlFor="archive-search" className="block font-mono-meta text-[10px] mb-1.5" style={{ color: 'var(--muted)' }}>
              Search Archive
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--muted)' }}
              />
              <input
                id="archive-search"
                type="text"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search Chapterly, Tally, GSTIN, reconciliation…"
                className="w-full pl-9 pr-3 py-2.5 text-sm border bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
          </div>

          {/* Certification Dropdown */}
          <div className="md:col-span-4">
            <label htmlFor="archive-cert" className="block font-mono-meta text-[10px] mb-1.5" style={{ color: 'var(--muted)' }}>
              Certification
            </label>
            <select
              id="archive-cert"
              value={cert}
              onChange={(e) => updateParam('cert', e.target.value)}
              className="w-full px-3 py-2.5 text-sm border"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              <option value="">All certifications ({CERTIFICATIONS_DATA.length})</option>
              {CERTIFICATIONS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.issuer} — {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* Skill Dropdown */}
          <div className="md:col-span-3">
            <label htmlFor="archive-skill" className="block font-mono-meta text-[10px] mb-1.5" style={{ color: 'var(--muted)' }}>
              Skill
            </label>
            <select
              id="archive-skill"
              value={skill}
              onChange={(e) => updateParam('skill', e.target.value)}
              className="w-full px-3 py-2.5 text-sm border"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              <option value="">All skills ({SKILLS_DATA.length})</option>
              {SKILLS_DATA.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Chips + Result Count */}
        <div className="pt-4 border-t hairline-border flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category chips">
            <button
              type="button"
              onClick={() => updateParam('category', '')}
              className="px-3 py-1.5 font-mono-meta text-[10px] border cursor-pointer transition-colors"
              style={{
                backgroundColor: !category ? 'var(--text)' : 'var(--bg)',
                color: !category ? 'var(--bg)' : 'var(--text)',
                borderColor: !category ? 'var(--text)' : 'var(--border)',
              }}
            >
              All
            </button>
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateParam('category', active ? '' : cat)}
                  className="px-3 py-1.5 font-mono-meta text-[10px] border cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--text)' : 'var(--bg)',
                    color: active ? 'var(--bg)' : 'var(--text)',
                    borderColor: active ? 'var(--text)' : 'var(--border)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-[11px]" style={{ color: 'var(--muted)' }}>
              {filtered.length} {filtered.length === 1 ? 'result' : 'results'} / {PORTFOLIO_WORKS.length}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-meta text-[10px] border cursor-pointer hover:opacity-80"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
              >
                <RotateCcw className="w-3 h-3" />
                Reset all
              </button>
            )}
          </div>
        </div>

        {/* Active filter pills */}
        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
              Active:
            </span>
            {category && (
              <button
                type="button"
                onClick={() => updateParam('category', '')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border cursor-pointer"
                style={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border-strong)' }}
              >
                Category: {category} <X className="w-3 h-3" />
              </button>
            )}
            {cert && (
              <button
                type="button"
                onClick={() => updateParam('cert', '')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border cursor-pointer"
                style={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border-strong)' }}
              >
                Cert: {activeCert ? activeCert.title : cert}{' '}
                <X className="w-3 h-3" />
              </button>
            )}
            {skill && (
              <button
                type="button"
                onClick={() => updateParam('skill', '')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border cursor-pointer"
                style={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border-strong)' }}
              >
                Skill: {skill} <X className="w-3 h-3" />
              </button>
            )}
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border cursor-pointer"
                style={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border-strong)' }}
              >
                “{query}” <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
      </section>

      {/* Results */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No matching works for these combined filters"
          description="Try removing one of the active certification, skill, or category constraints to widen your search."
          actionLabel="Reset all filters"
          onAction={resetAll}
        />
      ) : (
        <div className="space-y-16">
          {projectResults.length > 0 && (
            <section>
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 border-b hairline-border">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Substantive Projects ({projectResults.length})
                </h2>
                <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  06–09 · Operational &amp; Creative Systems
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectResults.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelectCert={(id) => updateParam('cert', id)}
                    onSelectSkill={(name) => updateParam('skill', name)}
                  />
                ))}
              </div>
            </section>
          )}

          {flagshipResults.length > 0 && (
            <section>
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 border-b hairline-border">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Flagship Products ({flagshipResults.length})
                </h2>
                <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  01–05 · Full Product Builds
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {flagshipResults.map((product) => (
                  <ProjectCard
                    key={product.id}
                    project={product}
                    onSelectCert={(id) => updateParam('cert', id)}
                    onSelectSkill={(name) => updateParam('skill', name)}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
