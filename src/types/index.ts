/**
 * Core TypeScript interfaces for Developer Portfolio
 */

export type ProjectCategory = 'videogames' | 'web' | 'iot' | 'apps' | 'ai-mcps' | 'corporate';

export type AspectRatio = 'portrait' | 'landscape' | 'square';

export interface ProjectImage {
  id: string;
  src: string;
  alt: string;
  aspectRatio: AspectRatio;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  titleEs?: string;
  category: ProjectCategory;
  description: string;
  descriptionEs?: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  itchUrl?: string;
  fortniteUrl?: string;
  metaStoreUrl?: string;
  videoUrl?: string;
  coverImage: string;
  hoverImages?: string[];
  slug: string;
  aspectRatio?: AspectRatio;
  // Optional fields for compatibility
  year?: string;
  location?: string;
  client?: string;
  camera?: string;
  images?: ProjectImage[];
  posterImage?: string;
}

export interface DeveloperInfo {
  name: string;
  alternateName: string;
  title: string;
  titleEs: string;
  heroIntroduction?: string;
  education: {
    university: string;
    degree: string;
  };
  biography: string;
  biographyEs: string;
  skills: string[];
  technologies: string[];
  awards: string[];
  location: string;
  email: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    googlePlay?: string;
    metaStore?: string;
    linktree?: string;
    itchio?: string;
  };
  cvUrl?: string;
  seoImage: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}

// Legacy type for backward compatibility
export type PhotographerInfo = DeveloperInfo;
