import { profileLinks } from './profile-links.ts';

type PublicCV = {
  identity: {
    name: string;
    orcid: string;
    scholar: string;
    github: string;
  };
  publications: {
    title: string;
    venue: string;
    year: number;
    links: { label: string; url: string }[];
  }[];
};

type PublicEditorial = {
  description: string;
  cv: { url: string };
  lab: { url: string };
  social: { linkedin: string };
  research: { title: string; description: string }[];
};

const inline = (value: string) => value.replace(/\s+/g, ' ').trim().replace(/([\\`*_\[\]<>])/g, '\\$1');
const link = (label: string, url: string) => `[${inline(label)}](${url.replace(/\(/g, '%28').replace(/\)/g, '%29')})`;

export function renderLlms(cv: PublicCV, editorial: PublicEditorial, site: string | URL): string {
  const home = new URL('/', site).href;
  const research = editorial.research.map((area) => `- ${link(area.title, new URL('#research', home).href)}: ${inline(area.description)}`);
  const publications = cv.publications.map((paper) => {
    const primary = paper.links.find(({ label }) => label === 'Paper')
      ?? paper.links.find(({ label }) => label === 'Preprint');
    if (!primary) throw new Error('Each listed publication needs a public paper or preprint link.');
    const status = primary.label === 'Preprint' ? ' (accepted, arXiv preprint)' : '';
    return `- ${link(paper.title, primary.url)}: ${inline(paper.venue)}, ${paper.year}${status}.`;
  });
  return [
    `# ${inline(cv.identity.name)}`,
    '',
    `> ${inline(editorial.description)}`,
    '',
    '## Profile',
    '',
    ...profileLinks.map(({ label, url }) => `- ${link(label, url)}`),
    '',
    '## Research',
    '',
    ...research,
    '',
    '## Publications',
    '',
    ...publications,
    '',
  ].join('\n');
}
