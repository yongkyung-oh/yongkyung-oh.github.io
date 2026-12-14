import cv from './cv.generated.json';

export type Publication = Omit<(typeof cv.publications)[number], 'citationParts'> & {
  citationParts: { text: string; italic: boolean; href?: string }[];
};

const tcGnnFlow: Publication = {
  id: 'tc-gnn-flow',
  title: 'TC-GNN-Flow: Relational Coupling Flows with Calibrated Intervals for Traffic Forecasting',
  year: 2026,
  venue: 'IEEE Big Data',
  category: 'Preprint',
  status: null,
  authors: [{ name: 'YongKyung Oh', owner: true, marker: '' }],
  recognition: null,
  links: [
    { label: 'Preprint', url: 'https://arxiv.org/abs/2612.02281' },
    { label: 'Code', url: 'https://github.com/yongkyung-oh/TC-GNN-Flow' },
  ],
  citation: 'Oh, Y. (2026). TC-GNN-Flow: Relational coupling flows with calibrated intervals for traffic forecasting [Preprint]. arXiv. https://arxiv.org/abs/2612.02281',
  citationDoi: null,
  citationParts: [
    { text: 'Oh, Y. (2026). ', italic: false },
    { text: 'TC-GNN-Flow: Relational coupling flows with calibrated intervals for traffic forecasting', italic: true },
    { text: ' [Preprint]. arXiv. ', italic: false },
    { text: 'https://arxiv.org/abs/2612.02281', italic: false, href: 'https://arxiv.org/abs/2612.02281' },
  ],
};

export const publications: Publication[] = [
  tcGnnFlow,
  ...cv.publications.map((publication) => {
    if (publication.id !== 'stable-sdes') return publication;

    return {
      ...publication,
      links: publication.links.map((link) =>
        link.url === 'https://arxiv.org/abs/2402.14989'
          ? { ...link, url: 'https://arxiv.org/abs/2402.14989v8' }
          : link
      ),
    };
  }),
];
