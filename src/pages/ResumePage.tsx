import React, { useState } from 'react';
import { Copy, Printer, SlidersHorizontal } from 'lucide-react';
import {
  AMBASSADOR_ROLE,
  CATEGORY_META,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  FLAGSHIP_PRODUCTS,
  PROFILE_DATA,
  SKILL_ASSESSMENT_DISCLAIMER,
  SKILLS_DATA,
  SUBSTANTIVE_PROJECTS,
} from '../data/portfolioData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';

type ResumeTab = 'full' | 'experience' | 'products' | 'education';

export const ResumePage: React.FC = () => {
  useDocumentTitle(
    'Resume — Varun Verma | Printable A4 Curriculum Vitae',
    'Structured, print-ready A4 resume for Varun Verma covering experience, flagship products, skills, certifications, and education.'
  );

  const [tab, setTab] = useState<ResumeTab>('full');
  const {
    effectiveProfile,
    effectivePrimaryExperience,
    showToast,
    setAdminOpen,
  } = usePreferences();

  const summaryText = `${PROFILE_DATA.name} — ${PROFILE_DATA.positioning}. Based in ${PROFILE_DATA.location}. ${effectiveProfile.intro}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast('Professional summary copied to clipboard', 'success');
    } catch {
      // Clipboard fallback
      const area = document.createElement('textarea');
      area.value = summaryText;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      showToast('Professional summary copied to clipboard', 'success');
    }
  };

  const handlePrint = () => {
    setTab('full');
    window.setTimeout(() => window.print(), 80);
  };

  const tabs: { id: ResumeTab; label: string }[] = [
    { id: 'full', label: 'Full Resume' },
    { id: 'experience', label: 'Experience' },
    { id: 'products', label: 'Shipped Products' },
    { id: 'education', label: 'Education & Certs' },
  ];

  const primaryExp = EXPERIENCE_DATA[0];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
      {/* Screen Header Controls */}
      <div className="no-print mb-8">
        <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
          Page 06 / Curriculum Vitae
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-3">
              Professional Resume
            </h1>
            <p className="text-sm sm:text-base max-w-xl" style={{ color: 'var(--muted)' }}>
              Formatted for clean A4 browser printing and PDF export. Edit placeholders via Studio Editor before printing if you want contact details included.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-meta border cursor-pointer hover:opacity-80"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Summary
            </button>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-meta border cursor-pointer hover:opacity-80"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface-2)',
                color: 'var(--text)',
              }}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Edit Fields
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-meta cursor-pointer hover:opacity-90"
              style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* View Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-1 border-b hairline-border"
          role="tablist"
          aria-label="Resume view tabs"
        >
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className="px-4 py-3 text-sm font-medium border-b-2 cursor-pointer transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--muted)',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Printable A4 Resume Sheet */}
      <article className="resume-print-sheet surface-card p-6 sm:p-10 lg:p-12 space-y-9">
        {/* Resume Masthead */}
        <header className="pb-6 border-b-2" style={{ borderColor: 'var(--text)' }}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-none">
                {PROFILE_DATA.name}
              </h2>
              <p className="text-sm font-medium mt-2" style={{ color: 'var(--secondary)' }}>
                Creative Technologist · Developer · AI &amp; Automation · Data &amp; Finance Systems
              </p>
            </div>
            <div className="text-xs space-y-1 sm:text-right font-mono" style={{ color: 'var(--muted)' }}>
              <p>{PROFILE_DATA.location}</p>
              <p>
                {effectiveProfile.email || 'Email: [Editable placeholder]'}
              </p>
              {effectiveProfile.phone && <p>{effectiveProfile.phone}</p>}
              {(effectiveProfile.linkedinUrl || effectiveProfile.githubUrl) && (
                <p>
                  {[
                    effectiveProfile.linkedinUrl ? 'LinkedIn' : '',
                    effectiveProfile.githubUrl ? 'GitHub' : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>
          <p className="text-sm leading-relaxed mt-4 max-w-3xl" style={{ color: 'var(--text)' }}>
            {effectiveProfile.intro}
          </p>
        </header>

        {/* EXPERIENCE */}
        {(tab === 'full' || tab === 'experience') && (
          <section className="space-y-6 print-break-inside-avoid">
            <h3
              className="font-mono-meta text-xs pb-2 border-b hairline-border"
              style={{ color: 'var(--accent)' }}
            >
              01 / Experience &amp; Campus Leadership
            </h3>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h4 className="font-display text-xl font-semibold">
                  {effectivePrimaryExperience.role} — {effectivePrimaryExperience.organisation}
                </h4>
                <span className="font-mono text-xs shrink-0" style={{ color: 'var(--muted)' }}>
                  {effectivePrimaryExperience.startDate} – {primaryExp.endDate}
                </span>
              </div>
              <p className="text-xs font-mono mb-3" style={{ color: 'var(--muted)' }}>
                {effectivePrimaryExperience.location} · Tools: {primaryExp.tools.join(', ')}
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                {primaryExp.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {primaryExp.accuracyNote && (
                <p
                  className="mt-3 text-xs italic p-2.5 border hairline-border"
                  style={{ backgroundColor: 'var(--surface-2)', color: 'var(--muted)' }}
                >
                  {primaryExp.accuracyNote}
                </p>
              )}
            </div>

            <div className="pt-4 border-t hairline-border print-break-inside-avoid">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h4 className="font-display text-lg font-semibold">
                  {AMBASSADOR_ROLE.title} ({AMBASSADOR_ROLE.campus})
                </h4>
                <span className="font-mono text-xs shrink-0" style={{ color: 'var(--muted)' }}>
                  {AMBASSADOR_ROLE.year} · {AMBASSADOR_ROLE.semester}
                </span>
              </div>
              <p className="text-xs font-mono mb-2" style={{ color: 'var(--muted)' }}>
                {AMBASSADOR_ROLE.region} · GID: {AMBASSADOR_ROLE.gid}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {AMBASSADOR_ROLE.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* PRODUCTS & PROJECTS */}
        {(tab === 'full' || tab === 'products') && (
          <section className="space-y-5 print-break-inside-avoid">
            <h3
              className="font-mono-meta text-xs pb-2 border-b hairline-border"
              style={{ color: 'var(--accent)' }}
            >
              02 / Flagship Digital Products &amp; Substantive Projects
            </h3>

            <div className="space-y-4">
              {FLAGSHIP_PRODUCTS.map((p) => (
                <div key={p.id} className="print-break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold">
                      {p.code}. {p.title}
                    </h4>
                    <span className="font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                      {p.status} · {p.categories.join(', ')}
                    </span>
                  </div>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {p.summary}
                  </p>
                  {p.liveUrl && (
                    <p className="font-mono text-[11px] mt-0.5">{p.liveUrl}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t hairline-border">
              <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--muted)' }}>
                Substantive Systems &amp; Analytical Projects
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {SUBSTANTIVE_PROJECTS.map((proj) => (
                  <div key={proj.id} className="print-break-inside-avoid">
                    <h4 className="font-display text-sm font-semibold">
                      {proj.code}. {proj.title}
                    </h4>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {proj.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SKILLS */}
        {tab === 'full' && (
          <section className="space-y-4 print-break-inside-avoid">
            <h3
              className="font-mono-meta text-xs pb-2 border-b hairline-border"
              style={{ color: 'var(--accent)' }}
            >
              03 / Capabilities Matrix (Self-Assessed)
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {CATEGORY_META.map((cat) => (
                <div key={cat.id} className="p-3.5 border hairline-border">
                  <p className="font-mono-meta text-[10px] mb-2" style={{ color: 'var(--secondary)' }}>
                    {cat.id}
                  </p>
                  <p className="text-xs leading-relaxed">
                    {SKILLS_DATA.filter((s) => s.category === cat.id)
                      .map((s) => `${s.name} (${s.proficiency})`)
                      .join(' · ')}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[11px] italic" style={{ color: 'var(--muted)' }}>
              {SKILL_ASSESSMENT_DISCLAIMER}
            </p>
          </section>
        )}

        {/* EDUCATION & CERTIFICATIONS */}
        {(tab === 'full' || tab === 'education') && (
          <section className="space-y-6 print-break-inside-avoid">
            <h3
              className="font-mono-meta text-xs pb-2 border-b hairline-border"
              style={{ color: 'var(--accent)' }}
            >
              04 / Education &amp; Certifications
            </h3>

            <div className="grid sm:grid-cols-3 gap-4">
              {EDUCATION_DATA.map((ed) => (
                <div key={ed.id} className="p-3.5 border hairline-border print-break-inside-avoid">
                  <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                    {ed.durationOrBatch} · {ed.status}
                  </p>
                  <h4 className="font-display text-sm font-semibold leading-snug">{ed.degree}</h4>
                  <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                    {ed.institution}
                  </p>
                  {ed.programmeCode && (
                    <p className="font-mono text-[10px] mt-1">Code: {ed.programmeCode}</p>
                  )}
                  {ed.stream && <p className="text-[11px] mt-1">{ed.stream}</p>}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--muted)' }}>
                Certifications &amp; Courses ({CERTIFICATIONS_DATA.length})
              </p>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {CERTIFICATIONS_DATA.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-baseline justify-between gap-2 pb-1.5 border-b hairline-border"
                  >
                    <span className="font-medium leading-snug">{c.title}</span>
                    <span className="font-mono text-[10px] shrink-0" style={{ color: 'var(--muted)' }}>
                      {c.issuer} · {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
