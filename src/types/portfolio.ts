export type PaletteId = 'pine' | 'cobalt' | 'amber';
export type ThemeMode = 'light' | 'dark';

export type PortfolioCategory =
  | 'Web & Software'
  | 'AI & Automation'
  | 'Data & Finance'
  | 'Brand & UI Design';

export interface PaletteDefinition {
  id: PaletteId;
  name: string;
  tagline: string;
  swatches: {
    light: { bg: string; surface: string; accent: string; secondary: string };
    dark: { bg: string; surface: string; accent: string; secondary: string };
  };
}

export interface EditableProfileOverrides {
  monogram: string;
  headline: string;
  intro: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl: string;
  experienceRole: string;
  experienceOrg: string;
  experienceLocation: string;
  experienceStart: string;
}

export interface ProfileData {
  name: string;
  age: number;
  monogram: string;
  location: string;
  timezone: string;
  positioning: string;
  roleTags: string[];
  headline: string;
  intro: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  availabilityNote: string;
  socialLinks: {
    email: string;
    linkedin: string;
    github: string;
    instagram: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  location: string;
  startDate: string;
  endDate: string;
  status: 'Current' | 'Completed';
  summary: string;
  responsibilities: string[];
  accuracyNote?: string;
  tools: string[];
  categories: PortfolioCategory[];
}

export interface AmbassadorRole {
  title: string;
  year: string;
  semester: string;
  region: string;
  gid: string;
  campus: string;
  summary: string;
  responsibilities: string[];
  note: string;
}

export interface BcaSubject {
  code: string;
  title: string;
  category: PortfolioCategory;
  focus: string;
  status: 'Core Semester 1' | 'Foundation' | 'Practical';
}

export interface EducationItem {
  id: string;
  degree: string;
  shortTitle: string;
  institution: string;
  location: string;
  durationOrBatch: string;
  status: 'Active' | 'Completed';
  programmeCode?: string;
  studyMode?: string;
  examCentre?: string;
  stream?: string;
  details: string[];
  subjects?: BcaSubject[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: PortfolioCategory;
  proficiency: number; // Self-assessed indicator (0-100)
  note: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'Completed' | 'In Progress';
  year: string;
  category: PortfolioCategory;
  credentialCode?: string;
  group: 'Core Listed' | 'Additional Completed';
  summary: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  status: 'Active' | 'Planned';
  category: PortfolioCategory;
  horizon: string;
  description: string;
}

export interface PortfolioWorkItem {
  id: string;
  code: string; // e.g., "01".."09"
  kind: 'product' | 'project';
  title: string;
  shortTitle: string;
  status: string;
  year: string;
  categories: PortfolioCategory[];
  summary: string;
  description: string;
  visualPersonality: string;
  architectureNote: string;
  accentHex: string;
  secondaryHex: string;
  surfaceTint: string;
  features: string[];
  highlights: { label: string; value: string }[];
  workflowSteps?: string[];
  relatedSkills: string[]; // exact skill names
  relatedCertifications: string[]; // certification IDs
  liveUrl?: string;
  liveUrlLabel?: string;
  typographyNote?: string;
  imageKey: 'chapterly' | 'finbuz' | 'pipo' | 'lark' | 'agents' | 'expense' | 'command' | 'email' | 'sales';
  mockupDisclaimer: string;
}

export interface CategoryMeta {
  id: PortfolioCategory;
  number: string;
  tagline: string;
  description: string;
  accentVar: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
  submittedAt: string;
  deliveryMode: 'remote' | 'local';
}
