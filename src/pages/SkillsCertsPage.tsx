import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Info, Radar as RadarIcon } from 'lucide-react';
import {
  CATEGORY_META,
  CERTIFICATIONS_DATA,
  SKILL_ASSESSMENT_DISCLAIMER,
  SKILLS_DATA,
} from '../data/portfolioData';
import type { PortfolioCategory } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import { CertificationCard } from '../components/CertificationCard';
import { SectionHeading } from '../components/SectionHeading';
import { SkillGroup } from '../components/SkillGroup';

export const SkillsCertsPage: React.FC = () => {
  useDocumentTitle(
    'Skills & Certifications — Varun Verma | Capabilities Matrix',
    'Interactive capability charts, 12 self-assessed skills across four disciplines, and verified certification listings linked to Varun Verma’s projects.',
    { canonicalPath: '/skills-certs' }
  );

  const { palette, theme } = usePreferences();
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');
  const [certCategory, setCertCategory] = useState<PortfolioCategory | 'All'>('All');

  const barData = useMemo(
    () =>
      SKILLS_DATA.map((s) => ({
        name: s.name.length > 18 ? `${s.name.slice(0, 16)}…` : s.name,
        fullName: s.name,
        value: s.proficiency,
        category: s.category,
      })),
    []
  );

  const radarData = useMemo(() => {
    return CATEGORY_META.map((cat) => {
      const items = SKILLS_DATA.filter((s) => s.category === cat.id);
      const avg = Math.round(items.reduce((sum, s) => sum + s.proficiency, 0) / items.length);
      return {
        category: cat.id,
        average: avg,
        count: items.length,
      };
    });
  }, []);

  const coreCerts = useMemo(
    () =>
      CERTIFICATIONS_DATA.filter(
        (c) => c.group === 'Core Listed' && (certCategory === 'All' || c.category === certCategory)
      ),
    [certCategory]
  );

  const additionalCerts = useMemo(
    () =>
      CERTIFICATIONS_DATA.filter(
        (c) =>
          c.group === 'Additional Completed' &&
          (certCategory === 'All' || c.category === certCategory)
      ),
    [certCategory]
  );

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-16 space-y-20">
      {/* Header */}
      <div>
        <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
          Page 04 / Technical, Analytical &amp; Creative Capabilities
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[0.98] tracking-tight mb-5 max-w-4xl">
          Skills &amp; certifications connected to real work.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
          Click any skill or certification below to jump straight into the project archive filtered by that exact capability or credential.
        </p>
      </div>

      {/* Interactive Chart Section */}
      <section className="surface-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b hairline-border">
          <div>
            <p className="font-mono-meta text-[10px] mb-1" style={{ color: 'var(--accent)' }}>
              Interactive Visualization
            </p>
            <h2 className="font-display text-2xl font-semibold">
              {chartType === 'bar'
                ? 'Individual Skill Indicators (12 Skills)'
                : 'Category Average Overview (4 Disciplines)'}
            </h2>
          </div>

          <div className="inline-flex border hairline-border p-1" style={{ backgroundColor: 'var(--surface-2)' }}>
            <button
              type="button"
              onClick={() => setChartType('bar')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-meta text-[10px] cursor-pointer transition-colors"
              style={{
                backgroundColor: chartType === 'bar' ? 'var(--text)' : 'transparent',
                color: chartType === 'bar' ? 'var(--bg)' : 'var(--text)',
              }}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Bar Chart
            </button>
            <button
              type="button"
              onClick={() => setChartType('radar')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-meta text-[10px] cursor-pointer transition-colors"
              style={{
                backgroundColor: chartType === 'radar' ? 'var(--text)' : 'transparent',
                color: chartType === 'radar' ? 'var(--bg)' : 'var(--text)',
              }}
            >
              <RadarIcon className="w-3.5 h-3.5" />
              Radar Chart
            </button>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="w-full h-[340px] sm:h-[380px]" key={`${chartType}-${palette}-${theme}`}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart
                data={barData}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fill: 'var(--muted)', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  stroke="var(--border)"
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={132}
                  tick={{ fill: 'var(--text)', fontSize: 11, fontFamily: 'Inter' }}
                  stroke="var(--border)"
                />
                <Tooltip
                  cursor={{ fill: 'var(--surface-2)' }}
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text)',
                    fontSize: '12px',
                    borderRadius: '0px',
                  }}
                  formatter={(value) => [`${value ?? 0} / 100 (self-assessed)`, 'Indicator']}
                  labelFormatter={(_, payload) =>
                    (payload?.[0]?.payload?.fullName as string | undefined) ?? ''
                  }
                />
                <Bar dataKey="value" fill="var(--secondary)" radius={[0, 2, 2, 0]} maxBarSize={18} />
              </BarChart>
            ) : (
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="var(--border-strong)" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: 'var(--text)', fontSize: 12, fontFamily: 'Space Grotesk' }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: 'var(--muted)', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text)',
                    fontSize: '12px',
                    borderRadius: '0px',
                  }}
                  formatter={(value) => [`${value ?? 0} avg (self-assessed)`, 'Category Mean']}
                />
                <Radar
                  name="Average"
                  dataKey="average"
                  stroke="var(--accent)"
                  strokeWidth={2}
                  fill="var(--accent)"
                  fillOpacity={0.22}
                />
              </RadarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Mandatory disclaimer */}
        <div
          className="mt-5 p-3.5 border hairline-border flex items-start gap-2.5 text-xs"
          style={{ backgroundColor: 'var(--surface-2)', color: 'var(--muted)' }}
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
          <p>{SKILL_ASSESSMENT_DISCLAIMER}</p>
        </div>
      </section>

      {/* 4 Grouped Skill Panels */}
      <section>
        <SectionHeading
          number="01"
          eyebrow="Capability Index"
          title="Twelve skills across four disciplines."
          description="Select any skill row to navigate directly to related products and operational projects."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {CATEGORY_META.map((cat) => (
            <SkillGroup
              key={cat.id}
              number={cat.number}
              category={cat.id}
              description={cat.description}
              skills={SKILLS_DATA.filter((s) => s.category === cat.id)}
            />
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section>
        <SectionHeading
          number="02"
          eyebrow="Credentials & Courses"
          title="Certifications & structured learning."
          description="Displaying the 6 core listed certifications plus 4 additional completed courses supplied for the portfolio. No credential verification URLs are fabricated."
          rightSlot={
            <div className="flex flex-wrap gap-1.5">
              {(['All', ...CATEGORY_META.map((c) => c.id)] as const).map((cat) => {
                const active = certCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCertCategory(cat)}
                    className="px-2.5 py-1.5 font-mono-meta text-[10px] border cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--text)' : 'var(--surface)',
                      color: active ? 'var(--bg)' : 'var(--text)',
                      borderColor: active ? 'var(--text)' : 'var(--border)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          }
        />

        {coreCerts.length > 0 && (
          <div className="mt-8">
            <p className="font-mono-meta text-[10px] mb-4" style={{ color: 'var(--muted)' }}>
              Core Listed Certifications ({coreCerts.length})
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreCerts.map((cert) => (
                <CertificationCard key={cert.id} certification={cert} />
              ))}
            </div>
          </div>
        )}

        {additionalCerts.length > 0 && (
          <div className="mt-12">
            <p className="font-mono-meta text-[10px] mb-4" style={{ color: 'var(--muted)' }}>
              Additional Completed Courses ({additionalCerts.length})
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalCerts.map((cert) => (
                <CertificationCard key={cert.id} certification={cert} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
