import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { PortfolioWorkItem } from '../types/portfolio';
import { usePreferences } from '../hooks/usePreferences';
import { buildProjectsFilterUrl, getCertificationById } from '../utils/filterUtils';
import { CategoryBadge } from './CategoryBadge';
import { ProductArtwork } from './ProductArtwork';

interface ProjectCardProps {
  project: PortfolioWorkItem;
  onSelectCert?: (certId: string) => void;
  onSelectSkill?: (skillName: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelectCert,
  onSelectSkill,
}) => {
  const { openCaseStudy } = usePreferences();

  return (
    <article className="surface-card hover-lift flex flex-col justify-between h-full">
      <div>
        <button
          type="button"
          onClick={() => openCaseStudy(project)}
          className="w-full text-left cursor-pointer block"
          aria-label={`Inspect ${project.title}`}
        >
          <ProductArtwork item={project} variant="card" />
        </button>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
              {project.kind === 'product' ? 'Flagship Product' : 'Substantive Project'} · {project.code}
            </span>
            <span
              className="font-mono-meta text-[10px] px-1.5 py-0.5 border"
              style={{
                borderColor: project.accentHex,
                color: project.accentHex,
              }}
            >
              {project.status}
            </span>
          </div>

          <h3
            className={`${
              project.imageKey === 'lark' ? 'font-luxury' : 'font-display'
            } text-xl font-semibold leading-snug mb-2.5`}
          >
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.categories.map((cat) => (
              <CategoryBadge key={cat} category={cat} size="xs" />
            ))}
          </div>

          {/* Workflow snippet if present */}
          {project.workflowSteps && project.workflowSteps.length > 0 && (
            <div
              className="p-2.5 border hairline-border mb-4 space-y-1"
              style={{ backgroundColor: 'var(--surface-2)' }}
            >
              {project.workflowSteps.map((step) => (
                <p key={step} className="font-mono text-[10px] leading-snug">
                  {step}
                </p>
              ))}
            </div>
          )}

          {/* Related skills */}
          <div className="mb-3">
            <p className="font-mono-meta text-[9px] mb-1.5" style={{ color: 'var(--muted)' }}>
              Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.relatedSkills.slice(0, 3).map((skill) =>
                onSelectSkill ? (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => onSelectSkill(skill)}
                    className="text-[11px] px-2 py-0.5 border hairline-border cursor-pointer hover:opacity-80"
                    style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
                  >
                    {skill}
                  </button>
                ) : (
                  <Link
                    key={skill}
                    to={buildProjectsFilterUrl({ skill })}
                    className="text-[11px] px-2 py-0.5 border hairline-border hover:opacity-80"
                    style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
                  >
                    {skill}
                  </Link>
                )
              )}
              {project.relatedSkills.length > 3 && (
                <span className="text-[10px] font-mono self-center" style={{ color: 'var(--muted)' }}>
                  +{project.relatedSkills.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Related certs */}
          <div>
            <p className="font-mono-meta text-[9px] mb-1.5" style={{ color: 'var(--muted)' }}>
              Linked Certs
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.relatedCertifications.slice(0, 2).map((certId) => {
                const cert = getCertificationById(certId);
                const label = cert ? cert.title : certId;
                return onSelectCert ? (
                  <button
                    key={certId}
                    type="button"
                    onClick={() => onSelectCert(certId)}
                    className="text-[10px] font-mono px-1.5 py-0.5 border cursor-pointer hover:opacity-80"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--muted)',
                    }}
                  >
                    {label}
                  </button>
                ) : (
                  <Link
                    key={certId}
                    to={buildProjectsFilterUrl({ cert: certId })}
                    className="text-[10px] font-mono px-1.5 py-0.5 border hover:opacity-80"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--muted)',
                    }}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-3.5 border-t hairline-border flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => openCaseStudy(project)}
          className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer editorial-link"
        >
          <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          Case Study
        </button>
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono-meta underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
              style={{ color: 'var(--text)' }}
            >
              Code <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono-meta underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
              style={{ color: 'var(--accent-text)' }}
            >
              Live <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
