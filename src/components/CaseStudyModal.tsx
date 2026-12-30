import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Check, Sparkles, X } from 'lucide-react';
import { usePreferences } from '../hooks/usePreferences';
import { buildProjectsFilterUrl, getCertificationById } from '../utils/filterUtils';
import { CategoryBadge } from './CategoryBadge';
import { ProductArtwork } from './ProductArtwork';

export const CaseStudyModal: React.FC = () => {
  const { activeCaseStudy, closeCaseStudy } = usePreferences();

  useEffect(() => {
    if (!activeCaseStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCaseStudy();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCaseStudy, closeCaseStudy]);

  if (!activeCaseStudy) return null;
  const item = activeCaseStudy;

  return (
    <div
      className="no-print fixed inset-0 z-[92] flex items-center justify-center p-3 sm:p-6 animate-overlay"
      style={{ backgroundColor: 'rgba(8, 12, 10, 0.65)', backdropFilter: 'blur(4px)' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeCaseStudy();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border shadow-2xl animate-modal"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text)',
        }}
      >
        {/* Sticky modal header */}
        <div
          className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b hairline-border"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="font-mono-meta text-[10px] px-2 py-0.5 border shrink-0"
              style={{ borderColor: item.accentHex, color: item.accentHex }}
            >
              {item.kind === 'product' ? `Product ${item.code}` : `Project ${item.code}`}
            </span>
            <span className="font-mono-meta text-[10px] truncate" style={{ color: 'var(--muted)' }}>
              {item.status} · {item.year}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCaseStudy}
            aria-label="Close case study modal"
            className="w-8 h-8 flex items-center justify-center border cursor-pointer shrink-0 hover:opacity-80"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Header block */}
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {item.categories.map((cat) => (
                <CategoryBadge key={cat} category={cat} size="sm" />
              ))}
            </div>
            <h2
              id="case-study-title"
              className={`${
                item.imageKey === 'lark' ? 'font-luxury' : 'font-display'
              } text-3xl sm:text-5xl font-semibold leading-[1.04] tracking-tight mb-4`}
            >
              {item.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--muted)' }}>
              {item.description}
            </p>

            {(item.liveUrl || item.githubUrl) && (
              <div className="mt-5 flex flex-wrap gap-3 items-center">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{ backgroundColor: item.accentHex, color: '#FFFFFF' }}
                  >
                    {item.liveUrlLabel ?? 'Visit Live Product'}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border transition-colors hover:opacity-80"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                  >
                    View Source on GitHub
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {item.liveUrl && (
                  <span className="self-center font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                    Verified URL: {item.liveUrl}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Artwork */}
          <div>
            <ProductArtwork item={item} variant="modal" />
            <p className="font-mono text-[10px] mt-2" style={{ color: 'var(--muted)' }}>
              Note: {item.mockupDisclaimer}
            </p>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {item.highlights.map((hl) => (
              <div
                key={hl.label}
                className="p-3.5 border hairline-border"
                style={{ backgroundColor: 'var(--surface-2)' }}
              >
                <p className="font-mono-meta text-[10px] mb-1" style={{ color: 'var(--muted)' }}>
                  {hl.label}
                </p>
                <p className="font-display font-semibold text-sm">{hl.value}</p>
              </div>
            ))}
          </div>

          {/* Architecture & Art Direction */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 border hairline-border">
              <p className="font-mono-meta text-[10px] mb-2" style={{ color: item.accentHex }}>
                Architecture &amp; Approach
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                {item.architectureNote}
              </p>
              {item.typographyNote && (
                <p className="mt-3 text-xs font-mono" style={{ color: 'var(--muted)' }}>
                  Typography pairing: {item.typographyNote}
                </p>
              )}
            </div>
            <div className="p-5 border hairline-border">
              <p className="font-mono-meta text-[10px] mb-2" style={{ color: item.secondaryHex }}>
                Visual Personality
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text)' }}>
                {item.visualPersonality}
              </p>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-mono-meta text-xs mb-4" style={{ color: 'var(--muted)' }}>
              Key Features &amp; Scope
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {item.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm leading-snug">
                  <Check
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: item.accentHex }}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cross-links: Skills & Certifications */}
          <div className="grid md:grid-cols-2 gap-6 pt-6 border-t hairline-border">
            <div>
              <p
                className="font-mono-meta text-[10px] inline-flex items-center gap-1.5 mb-3"
                style={{ color: 'var(--muted)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Related Skills (Click to Filter)
              </p>
              <div className="flex flex-wrap gap-2">
                {item.relatedSkills.map((skill) => (
                  <Link
                    key={skill}
                    to={buildProjectsFilterUrl({ skill })}
                    onClick={closeCaseStudy}
                    className="px-2.5 py-1 text-xs border transition-colors hover:opacity-80"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface-2)',
                      color: 'var(--text)',
                    }}
                  >
                    {skill}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p
                className="font-mono-meta text-[10px] inline-flex items-center gap-1.5 mb-3"
                style={{ color: 'var(--muted)' }}
              >
                <Award className="w-3.5 h-3.5" />
                Related Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {item.relatedCertifications.map((certId) => {
                  const cert = getCertificationById(certId);
                  return (
                    <Link
                      key={certId}
                      to={buildProjectsFilterUrl({ cert: certId })}
                      onClick={closeCaseStudy}
                      className="px-2.5 py-1 text-xs border transition-colors hover:opacity-80"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--surface-2)',
                        color: 'var(--text)',
                      }}
                    >
                      {cert ? cert.title : certId}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
