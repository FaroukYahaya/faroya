/**
 * Single source of truth for personal info. The sidebar, top bar, and footer
 * read from here. Update this file to change your name, affiliation, email, or
 * social links everywhere on the site.
 */

export const site = {
  // Full name shown in the top bar and sidebar
  name: 'Farouk Yahaya',

  // Academic/professional credential appended after the name in the topbar
  // logo (e.g. "Farouk Yahaya, PhD"). Set to null to omit.
  credential: 'PhD' as string | null,

  // Short institute name shown next to the name in the top bar
  institute: 'Expleo',

  // Path (in /public) to the headshot used in the sidebar. Leave null to use
  // the monogram placeholder.
  portrait: '/portrait.jpg' as string | null,

  // Role line — appears under your name in the sidebar
  role: 'Senior ML/AI Engineer',

  // Key–value pairs rendered in the sidebar info block
  info: {
    affiliation: {
      label: 'Expleo France, Mérignac, France',
      href: 'https://expleogroup.com/',
    },
    email: { label: 'faroya2011@gmail.com', href: 'mailto:faroya2011@gmail.com' },
  },

  // External links in the sidebar socials block
  socials: [
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=p8zrh5gAAAAJ&hl=en',
      kind: 'external' as const,
    },
    {
      label: 'ORCID',
      href: 'https://orcid.org/0000-0003-4147-2453',
      kind: 'external' as const,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/FaroukYahaya',
      kind: 'external' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://fr.linkedin.com/in/faroya',
      kind: 'external' as const,
    },
    {
      label: 'ResearchGate',
      href: 'https://www.researchgate.net/profile/Farouk-Yahaya',
      kind: 'external' as const,
    },
  ],

  // Year used in the footer copyright
  copyrightYear: 2026,

  // Human-readable "last updated" shown in the footer
  lastUpdated: 'Apr 2026',
} as const;

export type SiteConfig = typeof site;
