export type RoutePath =
  | '/'
  | '/about'
  | '/expertise'
  | '/projects'
  | '/case-studies'
  | '/services'
  | '/insights'
  | '/contact';

export type ProjectFilterCategory =
  | 'All'
  | 'Technology'
  | 'Education'
  | 'Entrepreneurship'
  | 'Research'
  | 'Creative';

export type InsightCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Education & Technology'
  | 'Entrepreneurship'
  | 'Digital Innovation'
  | 'Youth Empowerment'
  | 'Research & Data'
  | 'Creative Technology';

export type ProjectVisualKey =
  | 'youthear'
  | 'connectiyen'
  | 'jas-shield'
  | 'pay-2-read'
  | 'micro-drama'
  | 'computing-education'
  | 'concept-schematic';

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  description: string;
  filterLink: ProjectFilterCategory;
  targetRoute: RoutePath;
}

export interface ApproachStep {
  step: string;
  title: string;
  summary: string;
}

export interface SnapshotItem {
  id: string;
  label: string;
  detail: string;
}

export interface CapabilityCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterTags: Exclude<ProjectFilterCategory, 'All'>[];
  featured: boolean;
  visualKey: ProjectVisualKey;
  imageUrl?: string;
  shortDescription: string;
  problem: string;
  solution: string;
  targetAudience: string;
  role: string;
  highlights: string[];
  technologies: string[];
  status: string;
  lessonsAndDirection: string;
  caseStudySlug?: string;
}

export interface CaseStudySection {
  key: string;
  number: string;
  title: string;
  content: string;
  placeholderNote?: string;
}

export interface CaseStudyItem {
  slug: string;
  projectTitle: string;
  subtitle: string;
  categoryLabel: string;
  status: string;
  visualKey: ProjectVisualKey;
  lastUpdatedNote: string;
  sections: CaseStudySection[];
}

export interface ServicePackage {
  id: string;
  number: string;
  title: string;
  summary: string;
  whoItServes: string;
  problemsAddressed: string[];
  deliverables: string[];
  ctaLabel: 'Request a Consultation' | 'Discuss Your Project';
  defaultEnquiryType: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: Exclude<InsightCategory, 'All'>;
  summary: string;
  statusNote: string;
  outlinePoints: string[];
  editableDraftBody: string;
}

export interface ContactLinks {
  professionalEmail: string;
  whatsappNumber: string;
  linkedinUrl: string;
  githubUrl: string;
  otherPlatforms: string;
  locationLabel: string;
  webhookEndpoint: string;
}

export interface ProfileContent {
  brandName: string;
  fullName: string;
  tagline: string;
  positioning: string;
  heroLabel: string;
  heroHeadline: string;
  heroDescription: string;
  philosophy: string;
  aboutHeadline: string;
  aboutStory: string[];
  beyondTitlesTitle: string;
  beyondTitlesBody: string;
  mission: string;
  workingPrinciples: string[];
  portraitUrl: string;
  portraitCaption: string;
  snapshot: SnapshotItem[];
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  organisation: string;
  natureOfEnquiry: string;
  message: string;
  createdAt: string;
  deliveryState: 'saved-locally-integration-pending' | 'webhook-dispatched';
}

export interface PortfolioData {
  profile: ProfileContent;
  pillars: PillarItem[];
  approach: ApproachStep[];
  capabilities: CapabilityCategory[];
  projects: ProjectItem[];
  caseStudies: CaseStudyItem[];
  services: ServicePackage[];
  insights: InsightArticle[];
  contact: ContactLinks;
}
