// src/consts.ts

// Site metadata
export const SITE_TITLE = 'Fonte Studio';
export const SITE_DESCRIPTION = 'Creative direction and AI-powered campaign visuals for beauty, wellness, and lifestyle brands.';

// Blog settings (currently unused — no /blog route is linked)
export const BLOG_TITLE = 'Fonte Studio Journal';
export const BLOG_DESCRIPTION = 'Notes on creative direction, campaign strategy, and visual storytelling.';
export const POSTS_PER_PAGE = 6;
export const BLOG_URL = '/blog';

// Author defaults
export const DEFAULT_AUTHOR = 'Fonte Studio';

export const BLOG_CATEGORIES = [
  'All posts',
  'Creative Direction',
  'Campaigns',
  'AI Visuals',
  'Brand Strategy'
] as const;

export const BLOG_SOCIAL_SHARE = {
  twitter: false,
  linkedin: true,
  facebook: false,
  email: true
} as const;

export const DEFAULT_BLOG_IMAGE = '/favicon.svg';
