import { CERTIFICATIONS_DATA, PORTFOLIO_WORKS } from '../data/portfolioData';
import type { PortfolioCategory, PortfolioWorkItem } from '../types/portfolio';

export function getWorksForCertification(certId: string): PortfolioWorkItem[] {
  return PORTFOLIO_WORKS.filter((work) => work.relatedCertifications.includes(certId));
}

export function getWorksForSkill(skillName: string): PortfolioWorkItem[] {
  const lower = skillName.toLowerCase();
  return PORTFOLIO_WORKS.filter((work) =>
    work.relatedSkills.some(
      (skill) => skill.toLowerCase() === lower || skill.toLowerCase().includes(lower)
    )
  );
}

export function getWorksForCategory(category: PortfolioCategory): PortfolioWorkItem[] {
  return PORTFOLIO_WORKS.filter((work) => work.categories.includes(category));
}

export function getCertificationById(certId: string) {
  return CERTIFICATIONS_DATA.find((cert) => cert.id === certId);
}

export function filterPortfolioWorks(
  works: PortfolioWorkItem[],
  params: {
    query?: string;
    category?: PortfolioCategory | '';
    cert?: string;
    skill?: string;
  }
): PortfolioWorkItem[] {
  const q = (params.query ?? '').trim().toLowerCase();
  const category = params.category ?? '';
  const cert = params.cert ?? '';
  const skill = (params.skill ?? '').trim().toLowerCase();

  return works.filter((work) => {
    if (category && !work.categories.includes(category)) return false;
    if (cert && !work.relatedCertifications.includes(cert)) return false;
    if (
      skill &&
      !work.relatedSkills.some(
        (s) => s.toLowerCase() === skill || s.toLowerCase().includes(skill)
      )
    ) {
      return false;
    }
    if (q) {
      const certTitles = work.relatedCertifications
        .map((id) => getCertificationById(id)?.title ?? id)
        .join(' ');
      const haystack = [
        work.title,
        work.summary,
        work.description,
        work.status,
        work.categories.join(' '),
        work.relatedSkills.join(' '),
        work.features.join(' '),
        certTitles,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }
    return true;
  });
}

export function buildProjectsFilterUrl(params: {
  category?: PortfolioCategory | '';
  cert?: string;
  skill?: string;
  q?: string;
}): string {
  const sp = new URLSearchParams();
  if (params.category) sp.set('category', params.category);
  if (params.cert) sp.set('cert', params.cert);
  if (params.skill) sp.set('skill', params.skill);
  if (params.q) sp.set('q', params.q);
  const qs = sp.toString();
  return qs ? `/projects?${qs}` : '/projects';
}
