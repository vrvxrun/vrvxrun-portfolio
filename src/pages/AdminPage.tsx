import React, { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  Info,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  AMBASSADOR_ROLE,
  CATEGORIES,
  CATEGORY_META,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  MARQUEE_WORDS,
  NAV_ITEMS,
  PALETTES,
  PORTFOLIO_WORKS,
  PROFILE_DATA,
  ROADMAP_2027,
  SKILL_ASSESSMENT_DISCLAIMER,
  SKILLS_DATA,
} from '../data/portfolioData';
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PortfolioCategory,
  PortfolioWorkItem,
  ProfileData,
} from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import { PaletteSwitcher } from '../components/PaletteSwitcher';
import { ThemeToggle } from '../components/ThemeToggle';

type AdminTab = 'profile' | 'certs' | 'works' | 'export';

function formatPortfolioDataFile(data: {
  profile: ProfileData;
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  works: PortfolioWorkItem[];
}): string {
  return `import type {
  AmbassadorRole,
  CategoryMeta,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PaletteDefinition,
  PortfolioCategory,
  PortfolioWorkItem,
  ProfileData,
  RoadmapItem,
  SkillItem,
} from '../types/portfolio';

export const PALETTES: PaletteDefinition[] = ${JSON.stringify(PALETTES, null, 2)};

export const CATEGORIES: PortfolioCategory[] = ${JSON.stringify(CATEGORIES, null, 2)};

export const CATEGORY_META: CategoryMeta[] = ${JSON.stringify(CATEGORY_META, null, 2)};

export const PROFILE_DATA: ProfileData = ${JSON.stringify(data.profile, null, 2)};

export const MARQUEE_WORDS = ${JSON.stringify(MARQUEE_WORDS, null, 2)};

export const EXPERIENCE_DATA: ExperienceItem[] = ${JSON.stringify(data.experience, null, 2)};

export const AMBASSADOR_ROLE: AmbassadorRole = ${JSON.stringify(AMBASSADOR_ROLE, null, 2)};

export const EDUCATION_DATA: EducationItem[] = ${JSON.stringify(data.education, null, 2)};

export const SKILLS_DATA: SkillItem[] = ${JSON.stringify(SKILLS_DATA, null, 2)};

export const CERTIFICATIONS_DATA: CertificationItem[] = ${JSON.stringify(data.certifications, null, 2)};

export const ROADMAP_2027: RoadmapItem[] = ${JSON.stringify(ROADMAP_2027, null, 2)};

export const PORTFOLIO_WORKS: PortfolioWorkItem[] = ${JSON.stringify(data.works, null, 2)};

export const FLAGSHIP_PRODUCTS = PORTFOLIO_WORKS.filter((item) => item.kind === 'product');
export const SUBSTANTIVE_PROJECTS = PORTFOLIO_WORKS.filter((item) => item.kind === 'project');

export const SKILL_ASSESSMENT_DISCLAIMER = ${JSON.stringify(SKILL_ASSESSMENT_DISCLAIMER)};

export const NAV_ITEMS = ${JSON.stringify(NAV_ITEMS, null, 2)};
`;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export const AdminPage: React.FC = () => {
  useDocumentTitle(
    'Portfolio Data Admin — Export portfolioData.ts',
    'Internal unlinked workbench for editing and exporting src/data/portfolioData.ts.',
    { noIndex: true }
  );

  const { showToast, palette, theme } = usePreferences();
  const [tab, setTab] = useState<AdminTab>('profile');
  const [profile, setProfile] = useState<ProfileData>(() => clone(PROFILE_DATA));
  const [experience, setExperience] = useState<ExperienceItem[]>(() => clone(EXPERIENCE_DATA));
  const [education, setEducation] = useState<EducationItem[]>(() => clone(EDUCATION_DATA));
  const [certifications, setCertifications] = useState<CertificationItem[]>(() =>
    clone(CERTIFICATIONS_DATA)
  );
  const [works, setWorks] = useState<PortfolioWorkItem[]>(() => clone(PORTFOLIO_WORKS));

  const exportedSource = useMemo(
    () =>
      formatPortfolioDataFile({
        profile,
        experience,
        education,
        certifications,
        works,
      }),
    [profile, experience, education, certifications, works]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportedSource);
      showToast('Copied portfolioData.ts to clipboard', 'success');
    } catch {
      const area = document.createElement('textarea');
      area.value = exportedSource;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      showToast('Copied portfolioData.ts to clipboard', 'success');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([exportedSource], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolioData.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded portfolioData.ts', 'success');
  };

  const handleReset = () => {
    setProfile(clone(PROFILE_DATA));
    setExperience(clone(EXPERIENCE_DATA));
    setEducation(clone(EDUCATION_DATA));
    setCertifications(clone(CERTIFICATIONS_DATA));
    setWorks(clone(PORTFOLIO_WORKS));
    showToast('Reset draft to current repository data', 'info');
  };

  const updateCert = (idx: number, patch: Partial<CertificationItem>) => {
    setCertifications((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const addCert = () => {
    const next: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: 'New Certification',
      issuer: 'Issuer Name',
      status: 'Completed',
      year: String(new Date().getFullYear()),
      category: 'Web & Software',
      group: 'Additional Completed',
      credentialCode: '',
      verificationUrl: '',
      imagePath: '',
      summary: 'Short description of the course or credential.',
    };
    setCertifications((prev) => [...prev, next]);
  };

  const removeCert = (idx: number) => {
    setCertifications((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateWork = (idx: number, patch: Partial<PortfolioWorkItem>) => {
    setWorks((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const toggleWorkCategory = (idx: number, cat: PortfolioCategory) => {
    setWorks((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        const exists = item.categories.includes(cat);
        const nextCats = exists
          ? item.categories.filter((c) => c !== cat)
          : [...item.categories, cat];
        return { ...item, categories: nextCats.length > 0 ? nextCats : [cat] };
      })
    );
  };

  const addWork = () => {
    const nextNum = String(works.length + 1).padStart(2, '0');
    const next: PortfolioWorkItem = {
      id: `work-${Date.now()}`,
      code: nextNum,
      kind: 'project',
      title: 'New Project',
      shortTitle: 'New Project',
      status: 'In Progress',
      year: String(new Date().getFullYear()),
      categories: ['Web & Software'],
      summary: 'Concise one-line summary of what this project does.',
      description: 'Detailed overview of goals, architecture, and outcomes.',
      visualPersonality: 'Clean editorial layout.',
      architectureNote: 'Built with React, TypeScript, and Vite.',
      accentHex: '#D94E28',
      secondaryHex: '#145A4A',
      surfaceTint: '#E6EFEA',
      features: ['Core feature one'],
      highlights: [{ label: 'Stage', value: 'In Progress' }],
      relatedSkills: ['HTML / CSS / JavaScript'],
      relatedCertifications: [],
      liveUrl: '',
      githubUrl: '',
      imagePath: '',
      imageKey: 'email',
      mockupDisclaimer: 'Custom image stored in public/ or illustrative schematic.',
    };
    setWorks((prev) => [...prev, next]);
  };

  const removeWork = (idx: number) => {
    setWorks((prev) => prev.filter((_, i) => i !== idx));
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'profile', label: 'Profile & Socials' },
    { id: 'certs', label: `Certifications (${certifications.length})` },
    { id: 'works', label: `Projects & Products (${works.length})` },
    { id: 'export', label: 'Appearance & Export' },
  ];

  const primaryExp = experience[0];
  const bcaEd = education[0];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-20 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b hairline-border">
        <div>
          <p className="font-mono-meta text-xs mb-2" style={{ color: 'var(--accent-text)' }}>
            Unlinked Route · No Index
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight mb-3">
            Portfolio Data Export Workbench
          </h1>
          <p className="text-sm sm:text-base max-w-2xl" style={{ color: 'var(--muted)' }}>
            Edit profile details, social channels, certifications, and projects below, then copy or download a clean{' '}
            <code className="font-mono">portfolioData.ts</code> file to commit to GitHub.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-meta cursor-pointer"
            style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            Copy portfolioData.ts
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-meta border cursor-pointer"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--text)',
            }}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download .ts
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-meta border cursor-pointer"
            style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* GitHub Workflow & Security Reminder */}
      <div
        className="p-4 sm:p-5 border flex items-start gap-3 text-sm"
        style={{
          borderColor: 'var(--accent)',
          backgroundColor: 'var(--surface-2)',
          color: 'var(--text)',
        }}
      >
        <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>GitHub single source of truth:</strong> Place uploaded images in the repository’s{' '}
          <code className="font-mono">public/</code> folder and reference them with root-relative paths like{' '}
          <code className="font-mono">&quot;/project-name.png&quot;</code> or{' '}
          <code className="font-mono">&quot;/cert-name.png&quot;</code>. Live site updates apply once you replace{' '}
          <code className="font-mono">src/data/portfolioData.ts</code> and commit to <code className="font-mono">main</code>. No passwords or secret keys are stored in this repo.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 border-b hairline-border" role="tablist" aria-label="Admin sections">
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
                color: active ? 'var(--accent-text)' : 'var(--muted)',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1 — PROFILE & SOCIALS */}
      {tab === 'profile' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="surface-card p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">Profile Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="adm-name" className="block font-mono-meta text-[10px] mb-1">Name</label>
                <input
                  id="adm-name"
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label htmlFor="adm-monogram" className="block font-mono-meta text-[10px] mb-1">Monogram</label>
                <input
                  id="adm-monogram"
                  type="text"
                  maxLength={6}
                  value={profile.monogram}
                  onChange={(e) => setProfile({ ...profile, monogram: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label htmlFor="adm-location" className="block font-mono-meta text-[10px] mb-1">Location</label>
                <input
                  id="adm-location"
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
              <div>
                <label htmlFor="adm-age" className="block font-mono-meta text-[10px] mb-1">Age</label>
                <input
                  id="adm-age"
                  type="number"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
            </div>
            <div>
              <label htmlFor="adm-positioning" className="block font-mono-meta text-[10px] mb-1">Role / Positioning</label>
              <input
                id="adm-positioning"
                type="text"
                value={profile.positioning}
                onChange={(e) => setProfile({ ...profile, positioning: e.target.value })}
                className="w-full px-3 py-2 text-sm border bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
            <div>
              <label htmlFor="adm-headline" className="block font-mono-meta text-[10px] mb-1">Hero Headline</label>
              <textarea
                id="adm-headline"
                rows={2}
                value={profile.headline}
                onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                className="w-full px-3 py-2 text-sm border bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
            <div>
              <label htmlFor="adm-intro" className="block font-mono-meta text-[10px] mb-1">Bio / Intro</label>
              <textarea
                id="adm-intro"
                rows={3}
                value={profile.intro}
                onChange={(e) => setProfile({ ...profile, intro: e.target.value })}
                className="w-full px-3 py-2 text-sm border bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
            <div>
              <label htmlFor="adm-availability" className="block font-mono-meta text-[10px] mb-1">Availability Note</label>
              <input
                id="adm-availability"
                type="text"
                value={profile.availabilityNote}
                onChange={(e) => setProfile({ ...profile, availabilityNote: e.target.value })}
                className="w-full px-3 py-2 text-sm border bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
          </section>

          <div className="space-y-6">
            <section className="surface-card p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold">Contact &amp; Social Links</h2>
              {(['email', 'linkedin', 'github', 'instagram'] as const).map((field) => (
                <div key={field}>
                  <label htmlFor={`adm-soc-${field}`} className="block font-mono-meta text-[10px] mb-1">
                    {field}
                  </label>
                  <input
                    id={`adm-soc-${field}`}
                    type={field === 'email' ? 'email' : 'url'}
                    placeholder={field === 'email' ? 'you@domain.com' : `https://${field}.com/...`}
                    value={profile.socialLinks[field]}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        socialLinks: { ...profile.socialLinks, [field]: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
              ))}
            </section>

            {primaryExp && (
              <section className="surface-card p-6 space-y-4">
                <h2 className="font-display text-xl font-semibold">Primary Experience &amp; BCA</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adm-exp-role" className="block font-mono-meta text-[10px] mb-1">Role</label>
                    <input
                      id="adm-exp-role"
                      type="text"
                      value={primaryExp.role}
                      onChange={(e) =>
                        setExperience((prev) =>
                          prev.map((item, i) => (i === 0 ? { ...item, role: e.target.value } : item))
                        )
                      }
                      className="w-full px-3 py-2 text-sm border bg-transparent"
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-exp-org" className="block font-mono-meta text-[10px] mb-1">Organisation</label>
                    <input
                      id="adm-exp-org"
                      type="text"
                      value={primaryExp.organisation}
                      onChange={(e) =>
                        setExperience((prev) =>
                          prev.map((item, i) =>
                            i === 0 ? { ...item, organisation: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 text-sm border bg-transparent"
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-bca-mode" className="block font-mono-meta text-[10px] mb-1">BCA Study Mode</label>
                    <input
                      id="adm-bca-mode"
                      type="text"
                      value={bcaEd?.studyMode ?? ''}
                      onChange={(e) =>
                        setEducation((prev) =>
                          prev.map((item, i) =>
                            i === 0 ? { ...item, studyMode: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 text-sm border bg-transparent"
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                  </div>
                  <div>
                    <label htmlFor="adm-bca-centre" className="block font-mono-meta text-[10px] mb-1">BCA Exam Centre</label>
                    <input
                      id="adm-bca-centre"
                      type="text"
                      value={bcaEd?.examCentre ?? ''}
                      onChange={(e) =>
                        setEducation((prev) =>
                          prev.map((item, i) =>
                            i === 0 ? { ...item, examCentre: e.target.value } : item
                          )
                        )
                      }
                      className="w-full px-3 py-2 text-sm border bg-transparent"
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      )}

      {/* TAB 2 — CERTIFICATIONS */}
      {tab === 'certs' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addCert}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-meta cursor-pointer"
              style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Certification
            </button>
          </div>
          {certifications.map((cert, idx) => (
            <div key={cert.id} className="surface-card p-5 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b hairline-border">
                <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  Certification {String(idx + 1).padStart(2, '0')} · {cert.id}
                </p>
                <button
                  type="button"
                  onClick={() => removeCert(idx)}
                  aria-label={`Remove certification ${cert.title}`}
                  className="inline-flex items-center gap-1 text-xs cursor-pointer text-red-600 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Remove
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label htmlFor={`cert-title-${idx}`} className="block font-mono-meta text-[10px] mb-1">Title</label>
                  <input
                    id={`cert-title-${idx}`}
                    type="text"
                    value={cert.title}
                    onChange={(e) => updateCert(idx, { title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`cert-issuer-${idx}`} className="block font-mono-meta text-[10px] mb-1">Issuer</label>
                  <input
                    id={`cert-issuer-${idx}`}
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateCert(idx, { issuer: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`cert-cat-${idx}`} className="block font-mono-meta text-[10px] mb-1">Category</label>
                  <select
                    id={`cert-cat-${idx}`}
                    value={cert.category}
                    onChange={(e) =>
                      updateCert(idx, { category: e.target.value as PortfolioCategory })
                    }
                    className="w-full px-3 py-2 text-sm border"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text)',
                    }}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`cert-verify-${idx}`} className="block font-mono-meta text-[10px] mb-1">Verification Link</label>
                  <input
                    id={`cert-verify-${idx}`}
                    type="url"
                    placeholder="https://..."
                    value={cert.verificationUrl ?? ''}
                    onChange={(e) => updateCert(idx, { verificationUrl: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`cert-img-${idx}`} className="block font-mono-meta text-[10px] mb-1">Image Path (in public/)</label>
                  <input
                    id={`cert-img-${idx}`}
                    type="text"
                    placeholder="/cert-name.png"
                    value={cert.imagePath ?? ''}
                    onChange={(e) => updateCert(idx, { imagePath: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent font-mono"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`cert-status-${idx}`} className="block font-mono-meta text-[10px] mb-1">Status &amp; Year</label>
                  <div className="flex gap-2">
                    <select
                      id={`cert-status-${idx}`}
                      value={cert.status}
                      onChange={(e) =>
                        updateCert(idx, {
                          status: e.target.value as CertificationItem['status'],
                        })
                      }
                      className="flex-1 px-2 py-2 text-sm border"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--surface)',
                        color: 'var(--text)',
                      }}
                    >
                      <option value="Completed">Completed</option>
                      <option value="In Progress">In Progress</option>
                    </select>
                    <input
                      aria-label={`Year for ${cert.title}`}
                      type="text"
                      value={cert.year}
                      onChange={(e) => updateCert(idx, { year: e.target.value })}
                      className="w-20 px-2 py-2 text-sm border bg-transparent font-mono"
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3 — PROJECTS & PRODUCTS */}
      {tab === 'works' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addWork}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono-meta cursor-pointer"
              style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Project / Product
            </button>
          </div>
          {works.map((work, idx) => (
            <div key={work.id} className="surface-card p-5 space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b hairline-border">
                <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  {work.code} · {work.kind.toUpperCase()} · {work.id}
                </p>
                <button
                  type="button"
                  onClick={() => removeWork(idx)}
                  aria-label={`Remove ${work.title}`}
                  className="inline-flex items-center gap-1 text-xs cursor-pointer text-red-600 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Remove
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label htmlFor={`wrk-title-${idx}`} className="block font-mono-meta text-[10px] mb-1">Title</label>
                  <input
                    id={`wrk-title-${idx}`}
                    type="text"
                    value={work.title}
                    onChange={(e) => updateWork(idx, { title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`wrk-kind-${idx}`} className="block font-mono-meta text-[10px] mb-1">Type</label>
                  <select
                    id={`wrk-kind-${idx}`}
                    value={work.kind}
                    onChange={(e) =>
                      updateWork(idx, { kind: e.target.value as 'product' | 'project' })
                    }
                    className="w-full px-3 py-2 text-sm border"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text)',
                    }}
                  >
                    <option value="product">Flagship Product</option>
                    <option value="project">Substantive Project</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`wrk-status-${idx}`} className="block font-mono-meta text-[10px] mb-1">Status</label>
                  <input
                    id={`wrk-status-${idx}`}
                    type="text"
                    value={work.status}
                    onChange={(e) => updateWork(idx, { status: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`wrk-live-${idx}`} className="block font-mono-meta text-[10px] mb-1">Live URL</label>
                  <input
                    id={`wrk-live-${idx}`}
                    type="url"
                    placeholder="https://..."
                    value={work.liveUrl ?? ''}
                    onChange={(e) => updateWork(idx, { liveUrl: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`wrk-gh-${idx}`} className="block font-mono-meta text-[10px] mb-1">GitHub URL</label>
                  <input
                    id={`wrk-gh-${idx}`}
                    type="url"
                    placeholder="https://github.com/..."
                    value={work.githubUrl ?? ''}
                    onChange={(e) => updateWork(idx, { githubUrl: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
                <div>
                  <label htmlFor={`wrk-img-${idx}`} className="block font-mono-meta text-[10px] mb-1">Image Path (in public/)</label>
                  <input
                    id={`wrk-img-${idx}`}
                    type="text"
                    placeholder="/project-name.png"
                    value={work.imagePath ?? ''}
                    onChange={(e) => updateWork(idx, { imagePath: e.target.value })}
                    className="w-full px-3 py-2 text-sm border bg-transparent font-mono"
                    style={{ borderColor: 'var(--border-strong)' }}
                  />
                </div>
              </div>
              <div>
                <p className="font-mono-meta text-[10px] mb-2" style={{ color: 'var(--muted)' }}>
                  Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => {
                    const checked = work.categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleWorkCategory(idx, cat)}
                        className="px-2.5 py-1 text-xs border cursor-pointer"
                        style={{
                          borderColor: checked ? 'var(--accent)' : 'var(--border)',
                          backgroundColor: checked ? 'var(--surface-2)' : 'transparent',
                          color: checked ? 'var(--accent-text)' : 'var(--muted)',
                        }}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label htmlFor={`wrk-desc-${idx}`} className="block font-mono-meta text-[10px] mb-1">Description</label>
                <textarea
                  id={`wrk-desc-${idx}`}
                  rows={2}
                  value={work.description}
                  onChange={(e) => updateWork(idx, { description: e.target.value })}
                  className="w-full px-3 py-2 text-sm border bg-transparent"
                  style={{ borderColor: 'var(--border-strong)' }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4 — APPEARANCE & EXPORT PREVIEW */}
      {tab === 'export' && (
        <div className="space-y-6">
          <section className="surface-card p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold">Active Palette &amp; Theme Preference</h2>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              Current preview: <strong>{palette}</strong> · <strong>{theme}</strong> mode. (To change default for all new visitors, update <code className="font-mono">data-palette</code> / <code className="font-mono">data-theme</code> in <code className="font-mono">index.html</code>.)
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <PaletteSwitcher inline />
              <ThemeToggle showLabel />
            </div>
          </section>

          <section className="surface-card p-6 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">Generated src/data/portfolioData.ts</h2>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-meta border hairline-border cursor-pointer"
              >
                <Copy className="w-3 h-3" aria-hidden="true" />
                Copy
              </button>
            </div>
            <pre
              className="p-4 border hairline-border overflow-auto max-h-[420px] text-xs font-mono leading-relaxed"
              style={{ backgroundColor: 'var(--surface-2)', color: 'var(--text)' }}
            >
              {exportedSource}
            </pre>
          </section>
        </div>
      )}
    </div>
  );
};
