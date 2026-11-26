export const SITE = {
  url: 'https://benjaminalt.ai',
  title: 'Benjamin Alt',
  tagline: 'Roboticist · Safe Physical AI',
  description: 'Roboticist working on the safety of physical AI. Cofounder and CTO of Convergent Robotics.',
  author: { first: 'Benjamin', last: 'Alt' },
  postsPerPage: 5,
} as const;

/** Tags surfaced in the UI. All tags still generate archive pages. */
export const DISPLAY_TAGS = [
  'robotics',
  'robot-learning',
  'ai-safety',
  'physical-ai',
  'open-science',
  'talk',
  'paper',
  'personal',
] as const;

export const SOCIAL = {
  email: ['benjamin_alt', 'outlook.com'] as const, // assembled at runtime
  github: 'https://github.com/benjaminalt',
  x: 'https://x.com/benjaminalt_',
  linkedin: 'https://www.linkedin.com/in/benjamin-alt',
  scholar: 'https://scholar.google.com/citations?user=GJy9_HAAAAAJ',
  orcid: 'https://orcid.org/0009-0002-8790-1671',
} as const;

export const NAV = [
  { href: '/blog/', label: 'Writing' },
  { href: '/publications/', label: 'Research' },
  { href: '/cv/', label: 'CV' },
] as const;
