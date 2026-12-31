// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: 'Steven Kerr',
  role: 'Data scientist working on public policy',
  email: 'steven.miles.k@gmail.com',
  tagline: 'Data science for evidence-based public policy.',
  description:
    'Steven Kerr is a data scientist working to promote evidence-based public policy.',
  status: 'Based in Berlin, Germany',
  social: [
    { label: 'GitHub', href: 'https://github.com/smkerr' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/stevenmileskerr' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0001-8240-7899' },
  ],
  locale: 'en',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'CV', href: '/Steven_Kerr_CV.pdf' },
  { label: 'Contact', href: '/contact' },
] as const;
