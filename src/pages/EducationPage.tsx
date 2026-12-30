import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Compass, GraduationCap, ShieldCheck } from 'lucide-react';
import {
  AMBASSADOR_ROLE,
  EDUCATION_DATA,
  ROADMAP_2027,
} from '../data/portfolioData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildProjectsFilterUrl } from '../utils/filterUtils';
import { CategoryBadge } from '../components/CategoryBadge';
import { SectionHeading } from '../components/SectionHeading';
import { Timeline, type TimelineEntry } from '../components/Timeline';

export const EducationPage: React.FC = () => {
  useDocumentTitle(
    'Education & Roadmap — Varun Verma | LPU, MDCA & GSA',
    'Editorial education timeline covering BCA at LPU (DE1124), MDCA, Class XII, Google Student Ambassador 2026, and the 2027 Learning Roadmap.',
    { canonicalPath: '/education' }
  );

  const bca = EDUCATION_DATA[0];
  const subjects = bca.subjects ?? [];
  const [selectedSubjectCode, setSelectedSubjectCode] = useState(subjects[0]?.code ?? '');
  const activeSubject = subjects.find((s) => s.code === selectedSubjectCode) ?? subjects[0];

  const timelineEntries: TimelineEntry[] = EDUCATION_DATA.map((ed, idx) => ({
    id: ed.id,
    marker: `0${idx + 1} / ${ed.durationOrBatch}`,
    status: ed.status,
    title: ed.degree,
    subtitle: `${ed.institution} — ${ed.location}`,
    meta: ed.programmeCode ? `Code: ${ed.programmeCode}` : ed.stream ?? ed.status,
    body: (
      <div className="surface-card p-5 sm:p-6 space-y-5">
        {/* Structured metadata grid for BCA */}
        {ed.id === 'bca-lpu' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-4 border-b hairline-border">
            <div className="p-3 border hairline-border" style={{ backgroundColor: 'var(--surface-2)' }}>
              <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                Batch
              </p>
              <p className="font-display font-semibold text-sm">{ed.durationOrBatch}</p>
            </div>
            <div className="p-3 border hairline-border" style={{ backgroundColor: 'var(--surface-2)' }}>
              <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                Programme Code
              </p>
              <p className="font-mono font-semibold text-sm">{ed.programmeCode}</p>
            </div>
            {ed.studyMode && (
              <div className="p-3 border hairline-border" style={{ backgroundColor: 'var(--surface-2)' }}>
                <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                  Study Mode
                </p>
                <p className="text-xs leading-snug" style={{ color: 'var(--text)' }}>
                  {ed.studyMode}
                </p>
              </div>
            )}
            {ed.examCentre && (
              <div className="p-3 border hairline-border" style={{ backgroundColor: 'var(--surface-2)' }}>
                <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                  Exam Centre
                </p>
                <p className="text-xs leading-snug" style={{ color: 'var(--text)' }}>
                  {ed.examCentre}
                </p>
              </div>
            )}
          </div>
        )}

        <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          {ed.details.map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <GraduationCap className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        {/* Interactive Semester 1 Subject Inspector for BCA */}
        {ed.id === 'bca-lpu' && activeSubject && (
          <div className="pt-4 border-t hairline-border">
            <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--accent)' }}>
              Interactive Semester 1 Subject Inspector
            </p>
            <div className="grid lg:grid-cols-12 gap-4">
              <div className="lg:col-span-5 flex flex-col gap-1.5" role="tablist" aria-label="Semester 1 subjects">
                {subjects.map((subj) => {
                  const active = subj.code === selectedSubjectCode;
                  return (
                    <button
                      key={subj.code}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSubjectCode(subj.code)}
                      className="text-left px-3 py-2.5 border cursor-pointer transition-colors"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: active ? 'var(--surface-2)' : 'transparent',
                        color: 'var(--text)',
                      }}
                    >
                      <span className="font-mono text-[10px] block" style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}>
                        {subj.code} · {subj.status}
                      </span>
                      <span className="text-xs font-semibold leading-snug">{subj.title}</span>
                    </button>
                  );
                })}
              </div>
              <div
                className="lg:col-span-7 p-5 border hairline-border flex flex-col justify-between"
                style={{ backgroundColor: 'var(--surface-2)' }}
                role="tabpanel"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="font-mono-meta text-[10px] px-2 py-0.5 border hairline-border" style={{ backgroundColor: 'var(--surface)' }}>
                      {activeSubject.code}
                    </span>
                    <CategoryBadge category={activeSubject.category} size="xs" />
                  </div>
                  <h4 className="font-display text-xl font-semibold mb-2">{activeSubject.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {activeSubject.focus}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t hairline-border">
                  <Link
                    to={buildProjectsFilterUrl({ category: activeSubject.category })}
                    className="inline-flex items-center gap-1.5 text-xs font-mono-meta editorial-link"
                    style={{ color: 'var(--accent)' }}
                  >
                    See {activeSubject.category} works
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    ),
  }));

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-16 space-y-20">
      <div>
        <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
          Page 05 / Academic Foundation &amp; Growth Horizon
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[0.98] tracking-tight mb-5 max-w-4xl">
          Education, campus leadership &amp; 2027 roadmap.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
          An honest timeline pairing formal computer applications study with humanities-plus-mathematics perspective, campus AI ambassadorship, and deliberate forward learning.
        </p>
      </div>

      {/* Education Timeline */}
      <section>
        <SectionHeading
          number="01"
          eyebrow="Academic Timeline"
          title="Degrees, diploma & foundational schooling."
        />
        <div className="mt-10 max-w-4xl">
          <Timeline entries={timelineEntries} />
        </div>
      </section>

      {/* Google Student Ambassador Profile Card */}
      <section>
        <SectionHeading
          number="02"
          eyebrow="Campus Technology Leadership"
          title="Google Student Ambassador — 2026."
        />

        <div
          className="mt-8 border hairline-border grid lg:grid-cols-12 overflow-hidden"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div
            className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between"
            style={{ backgroundColor: 'var(--surface-2)' }}
          >
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 border mb-6 font-mono-meta text-[10px]" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Role Metadata
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-3">
                {AMBASSADOR_ROLE.title}
              </h3>
              <p className="text-sm font-medium mb-6" style={{ color: 'var(--secondary)' }}>
                {AMBASSADOR_ROLE.campus}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-6 border-t hairline-border">
              <div>
                <p className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
                  Semester
                </p>
                <p className="font-display font-semibold text-base">{AMBASSADOR_ROLE.semester}</p>
              </div>
              <div>
                <p className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
                  Region
                </p>
                <p className="font-display font-semibold text-base">{AMBASSADOR_ROLE.region}</p>
              </div>
              <div>
                <p className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
                  GID
                </p>
                <p className="font-mono font-semibold text-base">{AMBASSADOR_ROLE.gid}</p>
              </div>
              <div>
                <p className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
                  Year
                </p>
                <p className="font-mono font-semibold text-base">{AMBASSADOR_ROLE.year}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text)' }}>
                {AMBASSADOR_ROLE.summary}
              </p>
              <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--muted)' }}>
                Key Campus Responsibilities
              </p>
              <ul className="space-y-3 mb-8">
                {AMBASSADOR_ROLE.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--secondary)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p
              className="text-xs p-3.5 border hairline-border"
              style={{ backgroundColor: 'var(--bg)', color: 'var(--muted)' }}
            >
              {AMBASSADOR_ROLE.note}
            </p>
          </div>
        </div>
      </section>

      {/* 2027 Learning Roadmap */}
      <section>
        <SectionHeading
          number="03"
          eyebrow="Forward Trajectory"
          title="2027 learning roadmap."
          description="Active coursework is clearly separated from planned 2027 study areas—nothing planned is overstated as completed expertise."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {ROADMAP_2027.map((item, idx) => {
            const isActive = item.status === 'Active';
            return (
              <div
                key={item.id}
                className="surface-card p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                      Track 0{idx + 1} · {item.horizon}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] px-2 py-0.5 border"
                      style={{
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-strong)',
                        color: isActive ? 'var(--accent)' : 'var(--muted)',
                        backgroundColor: isActive ? 'var(--surface-2)' : 'transparent',
                      }}
                    >
                      {isActive ? <Compass className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t hairline-border flex items-center justify-between">
                  <CategoryBadge category={item.category} interactive size="xs" />
                  <span className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
                    {isActive ? 'In Progress' : 'Upcoming'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
