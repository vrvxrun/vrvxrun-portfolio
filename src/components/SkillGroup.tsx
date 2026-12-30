import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioCategory, SkillItem } from '../types/portfolio';
import { buildProjectsFilterUrl, getWorksForSkill } from '../utils/filterUtils';

interface SkillGroupProps {
  number: string;
  category: PortfolioCategory;
  description: string;
  skills: SkillItem[];
}

export const SkillGroup: React.FC<SkillGroupProps> = ({
  number,
  category,
  description,
  skills,
}) => {
  return (
    <div className="surface-card p-6 sm:p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b hairline-border">
          <div>
            <span className="font-mono-meta text-[10px]" style={{ color: 'var(--accent-text)' }}>
              {number} / Discipline
            </span>
            <h3 className="font-display text-2xl font-semibold mt-1">{category}</h3>
          </div>
          <span
            className="font-mono-meta text-xs px-2 py-1 border hairline-border"
            style={{ backgroundColor: 'var(--surface-2)', color: 'var(--muted)' }}
          >
            {skills.length} skills
          </span>
        </div>

        <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--muted)' }}>
          {description}
        </p>

        {/* Editorial skill items with radial-dot / step indicator instead of plain progress bars */}
        <ul className="divide-y hairline-border">
          {skills.map((skill) => {
            const linked = getWorksForSkill(skill.name);
            const activeDots = Math.round(skill.proficiency / 10);
            return (
              <li key={skill.id} className="py-4 first:pt-0 last:pb-0">
                <Link
                  to={buildProjectsFilterUrl({ skill: skill.name })}
                  className="group block"
                  title={`View projects using ${skill.name}`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <span className="font-display font-semibold text-base group-hover:underline">
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="font-mono text-sm font-semibold tabular-nums"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {skill.proficiency}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>
                    {skill.note}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    {/* Discrete 10-block editorial meter */}
                    <div className="flex items-center gap-1" aria-label={`Indicator ${skill.proficiency} out of 100`}>
                      {Array.from({ length: 10 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="w-3.5 h-1.5 transition-colors"
                          style={{
                            backgroundColor:
                              idx < activeDots ? 'var(--secondary)' : 'var(--surface-2)',
                          }}
                        />
                      ))}
                    </div>
                    <span className="font-mono-meta text-[9px]" style={{ color: 'var(--muted)' }}>
                      {linked.length > 0
                        ? `${linked.length} linked ${linked.length === 1 ? 'work' : 'works'}`
                        : 'Coursework / foundation'}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
