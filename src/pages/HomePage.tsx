import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  FileText,
  MapPin,
} from 'lucide-react';
import heroEditorialImg from '../assets/hero-editorial.jpg';
import {
  CATEGORY_META,
  CERTIFICATIONS_DATA,
  FLAGSHIP_PRODUCTS,
  MARQUEE_WORDS,
  PROFILE_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useInView } from '../hooks/useInView';
import { useISTClock } from '../hooks/useISTClock';
import { usePreferences } from '../hooks/usePreferences';
import { buildProjectsFilterUrl, getWorksForCategory } from '../utils/filterUtils';
import { CategoryBadge } from '../components/CategoryBadge';
import { ProductArtwork } from '../components/ProductArtwork';
import { SectionHeading } from '../components/SectionHeading';

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'Varun Verma — Creative Technologist & Digital Builder',
    'Explore the digital products, software projects, AI workflows, financial systems, and creative technology work of Varun Verma.',
    { canonicalPath: '/' }
  );

  const { openCaseStudy } = usePreferences();
  const clock = useISTClock();
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [openCategory, setOpenCategory] = useState<string>(CATEGORY_META[0].id);

  const [spotlightRef, spotlightVisible] = useInView<HTMLElement>();
  const [categoryRef, categoryVisible] = useInView<HTMLElement>();
  const [ctaRef, ctaVisible] = useInView<HTMLElement>();

  const activeProduct = FLAGSHIP_PRODUCTS[spotlightIndex];

  const handlePrev = () => {
    setSpotlightIndex((i) => (i - 1 + FLAGSHIP_PRODUCTS.length) % FLAGSHIP_PRODUCTS.length);
  };

  const handleNext = () => {
    setSpotlightIndex((i) => (i + 1) % FLAGSHIP_PRODUCTS.length);
  };

  const metrics = [
    {
      value: String(FLAGSHIP_PRODUCTS.length),
      label: 'Flagship Products',
      sub: 'Live, shipped & active builds',
      to: '/products',
    },
    {
      value: String(CERTIFICATIONS_DATA.length),
      label: 'Listed Certifications',
      sub: '6 core + 4 additional courses',
      to: '/skills-certs',
    },
    {
      value: String(CATEGORY_META.length),
      label: 'Core Categories',
      sub: 'Cross-linked disciplines',
      to: '/projects',
    },
    {
      value: "BCA '26",
      label: 'LPU · DE1124',
      sub: 'Batch 2026–29, Phagwara',
      to: '/education',
    },
  ];

  return (
    <div className="overflow-x-clip">
      {/* SECTION 01 — ASYMMETRIC EDITORIAL HERO */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 lg:pt-20 pb-12 lg:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left typography-led hero */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8 pb-4 border-b hairline-border">
              <span className="font-mono-meta text-[11px]" style={{ color: 'var(--accent-text)' }}>
                00 / Independent Portfolio
              </span>
              <span
                className="inline-flex items-center gap-1.5 font-mono-meta text-[11px]"
                style={{ color: 'var(--muted)' }}
              >
                <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--secondary)' }} aria-hidden="true" />
                {PROFILE_DATA.location}
              </span>
              <span className="font-mono-meta text-[11px]" style={{ color: 'var(--muted)' }}>
                Age {PROFILE_DATA.age}
              </span>
            </div>

            <div className="mb-6">
              <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--muted)' }}>
                {PROFILE_DATA.name} — {PROFILE_DATA.roleTags.join(' · ')}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-[4.6rem] font-semibold leading-[0.98] tracking-[-0.035em] max-w-4xl">
                {PROFILE_DATA.headline}
              </h1>
            </div>

            <p
              className="text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mb-9"
              style={{ color: 'var(--muted)' }}
            >
              {PROFILE_DATA.intro}
            </p>

            {/* Primary & Secondary CTAs — consistent height, padding, and border styling */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-transparent transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
              >
                Explore Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border transition-colors hover:opacity-80"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text)',
                }}
              >
                Start a Conversation
                <ArrowUpRight className="w-4 h-4" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border transition-colors hover:opacity-80"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text)',
                }}
              >
                <FileText className="w-4 h-4" style={{ color: 'var(--secondary)' }} aria-hidden="true" />
                View Resume
              </Link>
            </div>

            {/* Subtle discipline tags */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_META.map((cat) => (
                <CategoryBadge key={cat.id} category={cat.id} interactive size="sm" />
              ))}
            </div>
          </div>

          {/* Right art-directed sculptural still life */}
          <div className="lg:col-span-4 relative">
            <div
              className="relative border hairline-border overflow-hidden aspect-[3/4] max-w-md lg:max-w-none mx-auto"
              style={{ backgroundColor: 'var(--surface-2)' }}
            >
              <img
                src={heroEditorialImg}
                alt="Architectural studio sculpture symbolizing systems, material craft, and creative technology"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(13,31,26,0.52) 0%, transparent 42%)',
                }}
              />
              <div className="absolute top-4 left-4 right-4 text-white flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono-meta text-[10px] opacity-90">Studio Index 2026</p>
                  <p className="font-display font-medium text-base leading-tight mt-0.5">
                    Systems &amp; Visual Craft
                  </p>
                </div>
                <span
                  className="w-3 h-3 rounded-full shrink-0 mt-1"
                  style={{ backgroundColor: 'var(--accent)' }}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="surface-card p-4 relative z-10 mt-3 shadow-sm">
              <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--accent-text)' }}>
                Current Focus
              </p>
              <p className="text-xs leading-snug font-medium">
                {PROFILE_DATA.availabilityNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — STREAMLINED STUDIO BAR (IST Clock & Location Only) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-12 lg:pb-14">
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-3.5 border hairline-border"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="inline-flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
              <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                Ludhiana · IST
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums">
                {clock.time}
              </span>
            </div>
            <span className="hidden sm:inline font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
              {clock.date}
            </span>
          </div>
          <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
            {PROFILE_DATA.positioning.split('|').slice(0, 2).map((s) => s.trim()).join(' · ')}
          </p>
        </div>
      </section>

      {/* SECTION 03 — DYNAMIC PORTFOLIO METRICS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-14 lg:pb-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b hairline-border divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
          {metrics.map((m) => (
            <Link
              key={m.label}
              to={m.to}
              className="group p-6 sm:p-8 flex flex-col justify-between transition-colors hover:bg-[var(--surface)]"
            >
              <span className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none mb-4 group-hover:translate-x-1 transition-transform">
                {m.value}
              </span>
              <div>
                <p className="font-medium text-sm flex items-center gap-1.5">
                  {m.label}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                </p>
                <p className="font-mono-meta text-[10px] mt-1" style={{ color: 'var(--muted)' }}>
                  {m.sub}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 04 — SUBTLE KINETIC DIVIDER MARQUEE */}
      <section
        className="marquee-container border-t border-b hairline-border py-3 overflow-hidden select-none"
        style={{ backgroundColor: 'var(--surface-2)' }}
        aria-label="Core studio disciplines"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
              {MARQUEE_WORDS.map((word) => (
                <React.Fragment key={`${dup}-${word}`}>
                  <span
                    className="font-mono-meta text-xs sm:text-[13px] font-medium tracking-[0.22em] whitespace-nowrap"
                    style={{ color: 'var(--muted)' }}
                  >
                    {word}
                  </span>
                  <span
                    className="w-1 h-1 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                    aria-hidden="true"
                  />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 05 — FEATURED PRODUCT SPOTLIGHT CAROUSEL */}
      <section
        ref={spotlightRef}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28 reveal ${
          spotlightVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          number="01"
          eyebrow="Featured Product Spotlight"
          title="Selected flagship digital products."
          description="Each product carries its own visual personality, architecture, and practical purpose—from AI learning workflows to financial systems."
          rightSlot={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured product"
                className="w-10 h-10 flex items-center justify-center border cursor-pointer transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs px-2 tabular-nums" style={{ color: 'var(--muted)' }}>
                {String(spotlightIndex + 1).padStart(2, '0')} /{' '}
                {String(FLAGSHIP_PRODUCTS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured product"
                className="w-10 h-10 flex items-center justify-center border cursor-pointer transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          }
        />

        {/* Active Spotlight Spread */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => openCaseStudy(activeProduct)}
              aria-label={`Open case study for ${activeProduct.title}`}
              className="w-full text-left block cursor-pointer"
            >
              <ProductArtwork item={activeProduct} variant="hero" />
            </button>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Category badges only — status badge lives solely on the product image corner */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {activeProduct.categories.map((cat) => (
                  <CategoryBadge key={cat} category={cat} size="xs" />
                ))}
              </div>

              <h3
                className={`${
                  activeProduct.imageKey === 'lark' ? 'font-luxury' : 'font-display'
                } text-3xl sm:text-5xl font-semibold leading-[1.02] mb-4`}
              >
                {activeProduct.title}
              </h3>

              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
                {activeProduct.summary}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-7">
                {activeProduct.highlights.map((hl) => (
                  <div
                    key={hl.label}
                    className="p-3 border hairline-border"
                    style={{ backgroundColor: 'var(--surface)' }}
                  >
                    <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--muted)' }}>
                      {hl.label}
                    </p>
                    <p className="font-display font-semibold text-sm">{hl.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openCaseStudy(activeProduct)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium cursor-pointer hover:opacity-90"
                style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Explore Case Study
              </button>
              {activeProduct.liveUrl ? (
                <a
                  href={activeProduct.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium border hover:opacity-80"
                  style={{ borderColor: 'var(--accent)', color: 'var(--accent-text)' }}
                >
                  Live Product <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium border hover:opacity-80"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                >
                  All {FLAGSHIP_PRODUCTS.length} Products <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Selector strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-8">
          {FLAGSHIP_PRODUCTS.map((prod, idx) => {
            const active = idx === spotlightIndex;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setSpotlightIndex(idx)}
                aria-pressed={active}
                className="p-3 border text-left cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--surface)' : 'transparent',
                  borderColor: active ? prod.accentHex : 'var(--border)',
                }}
              >
                <p
                  className="font-mono-meta text-[9px] mb-1"
                  style={{ color: active ? 'var(--accent-text)' : 'var(--muted)' }}
                >
                  {prod.code} · {prod.status}
                </p>
                <p className="font-display text-sm font-semibold truncate">{prod.shortTitle}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 06 — FOUR CATEGORY ACCORDION (01–04) */}
      <section
        ref={categoryRef}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20 reveal ${
          categoryVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          number="02"
          eyebrow="Multidisciplinary Matrix"
          title="Four connected capabilities."
          description="Every product, project, skill, and certification maps directly across these four consistent portfolio categories."
        />

        <div className="divide-y hairline-border border-b hairline-border">
          {CATEGORY_META.map((cat) => {
            const isOpen = openCategory === cat.id;
            const catSkills = SKILLS_DATA.filter((s) => s.category === cat.id);
            const catCerts = CERTIFICATIONS_DATA.filter((c) => c.category === cat.id);
            const catWorks = getWorksForCategory(cat.id);

            return (
              <div key={cat.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenCategory(isOpen ? '' : cat.id)}
                  aria-expanded={isOpen}
                  className="w-full py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
                    <span
                      className="font-mono-meta text-sm shrink-0"
                      style={{ color: isOpen ? 'var(--accent-text)' : 'var(--muted)' }}
                    >
                      {cat.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight group-hover:translate-x-1 transition-transform">
                        {cat.id}
                      </h3>
                      <p className="text-sm mt-1 truncate sm:whitespace-normal" style={{ color: 'var(--muted)' }}>
                        {cat.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:inline font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                      {catWorks.length} works · {catSkills.length} skills · {catCerts.length} certs
                    </span>
                    <span
                      className="w-9 h-9 flex items-center justify-center border transition-transform duration-300"
                      style={{
                        borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-9 pt-2 pl-0 sm:pl-14 grid lg:grid-cols-12 gap-8 animate-modal">
                    <div className="lg:col-span-5">
                      <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: 'var(--muted)' }}>
                        {cat.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        <Link
                          to={buildProjectsFilterUrl({ category: cat.id })}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-meta"
                          style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
                        >
                          Filter {cat.id}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          to="/skills-certs"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono-meta border hairline-border"
                        >
                          Skills &amp; Certs
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
                      {/* SKILLS — explicit interactive underline + micro-arrow */}
                      <div>
                        <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--accent-text)' }}>
                          Skills ({catSkills.length})
                        </p>
                        <ul className="space-y-2.5">
                          {catSkills.map((s) => (
                            <li key={s.id}>
                              <Link
                                to={buildProjectsFilterUrl({ skill: s.name })}
                                className="group/link inline-flex items-start gap-1 text-xs leading-snug underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
                              >
                                <span>{s.name}</span>
                                <ArrowUpRight
                                  className="w-3 h-3 shrink-0 mt-0.5 opacity-60 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CERTIFICATIONS — explicit interactive underline + micro-arrow */}
                      <div>
                        <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--secondary)' }}>
                          Certifications ({catCerts.length})
                        </p>
                        <ul className="space-y-2.5">
                          {catCerts.slice(0, 4).map((c) => (
                            <li key={c.id}>
                              <Link
                                to={buildProjectsFilterUrl({ cert: c.id })}
                                className="group/link inline-flex items-start gap-1 text-xs leading-snug underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
                              >
                                <span>{c.title}</span>
                                <ArrowUpRight
                                  className="w-3 h-3 shrink-0 mt-0.5 opacity-60 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* PRODUCTS / PROJECTS — explicit button/link affordance */}
                      <div>
                        <p className="font-mono-meta text-[10px] mb-3" style={{ color: 'var(--muted)' }}>
                          Products / Projects ({catWorks.length})
                        </p>
                        <ul className="space-y-2.5">
                          {catWorks.slice(0, 5).map((w) => (
                            <li key={w.id}>
                              <button
                                type="button"
                                onClick={() => openCaseStudy(w)}
                                className="group/link inline-flex items-start gap-1.5 text-xs text-left cursor-pointer leading-snug underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
                              >
                                <span>
                                  {w.code} · {w.shortTitle}
                                </span>
                                <ArrowRight
                                  className="w-3 h-3 shrink-0 mt-0.5 opacity-60 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 transition-all"
                                  aria-hidden="true"
                                />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 07 — CLOSING CALL TO ACTION */}
      <section
        ref={ctaRef}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 reveal ${
          ctaVisible ? 'is-visible' : ''
        }`}
      >
        <div
          className="border hairline-border p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-8 items-end"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div className="lg:col-span-8">
            <p className="font-mono-meta text-xs mb-4" style={{ color: 'var(--accent-text)' }}>
              03 / Collaboration &amp; Opportunities
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight mb-5">
              Need a builder who thinks in both systems and aesthetics?
            </h2>
            <p className="text-base sm:text-lg max-w-2xl" style={{ color: 'var(--muted)' }}>
              Available for software &amp; product roles, operational analytics workflows, AI-assisted prototyping, and thoughtful digital collaboration.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border hairline-border hover:opacity-80"
            >
              Print Resume
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
