/**
 * Publications list. Grouped by year on the Publications page.
 *
 * Each entry:
 *  - title, authors (array), venue, year     — always filled in.
 *  - links.pdf        — direct URL to the PDF (HAL, arXiv, IEEE, etc).
 *  - links.doi        — full DOI URL (https://doi.org/10.xxxx/...).
 *  - links.arxiv      — arXiv URL (abs page).
 *  - links.bibtex     — either a full inline BibTeX citation string, OR a URL
 *                       to a .bib file. If a bibtex string is not provided,
 *                       one is generated on the fly from the other fields.
 *
 * To mark the site owner's name in authors, wrap it in **…**:
 *   authors: ['M. Puigt', '**F. Yahaya**', 'et al.']
 */

export interface PublicationLink {
  pdf?: string;
  arxiv?: string;
  code?: string;
  bibtex?: string;
  doi?: string;
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  /** Google Scholar citation count at time of last update. Optional. */
  citedBy?: number;
  links?: PublicationLink;
}

export const publications: Publication[] = [
  {
    title:
      'Speech glottal flow performance in early stages of Parkinson\u2019s disease and multiple systems atrophy',
    authors: [
      'K. Daoudi',
      '**F. Yahaya**',
      'S. Milhé de Saint Victor',
      'A. Foubert-Samier',
      'M. Fabbri',
      'A. Pavy-Le Traon',
      'O. Rascol',
      'C. Devoucoux',
      'V. Woisard',
      'W. G. Meissner',
    ],
    venue: 'Journal of Communication Disorders, vol. 124, 106696',
    year: 2026,
    citedBy: 0,
    links: {
      pdf: 'https://inria.hal.science/hal-05356075/document',
      doi: 'https://doi.org/10.1016/j.jcomdis.2026.106696',
    },
  },
  {
    title:
      'A novel architecture for ensuring the reliability of digital twins using streaming IoT data: a smart building case study',
    authors: [
      'M. Poursoltan',
      'M. Kherbache',
      'C. Zoghlami',
      '**F. Yahaya**',
      'B. Boukhebouz',
      'Y. Masdoua',
      'M. Hourani',
    ],
    venue: 'Computer Communications, vol. 258, 108632',
    year: 2026,
    citedBy: 0,
    links: {
      doi: 'https://doi.org/10.1016/j.comcom.2026.108632',
    },
  },
  {
    title: 'A framework for compressed weighted nonnegative matrix factorization',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'IEEE Transactions on Signal Processing, vol. 72, pp. 4798–4811',
    year: 2024,
    citedBy: 10,
    links: {
      pdf: 'https://hal.science/hal-04706788v1/document',
      doi: 'https://doi.org/10.1109/TSP.2024.3469830',
    },
  },
  {
    title: 'Two-dimensional adaptive Whittaker–Shannon Sinc-based zooming',
    authors: ['C. Ciulla', 'B. Shabani', '**F. Yahaya**'],
    venue: 'Applied Research, e2400018',
    year: 2024,
    citedBy: 2,
  },
  {
    title:
      'Random projection streams for (weighted) nonnegative matrix factorization',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'ICASSP 2021 — IEEE Int. Conf. on Acoustics, Speech and Signal Processing, pp. 3280–3284',
    year: 2021,
    citedBy: 13,
    links: {
      doi: 'https://doi.org/10.1109/ICASSP39728.2021.9413496',
    },
  },
  {
    title:
      'In situ calibration of cross-sensitive sensors in mobile sensor arrays using fast informed non-negative matrix factorization',
    authors: ['O. Vu Thanh', 'M. Puigt', '**F. Yahaya**', 'G. Delmaire', 'G. Roussel'],
    venue: 'ICASSP 2021 — IEEE Int. Conf. on Acoustics, Speech and Signal Processing, pp. 3515–3519',
    year: 2021,
    citedBy: 7,
    links: {
      pdf: 'https://hal.science/hal-03126481/document',
      doi: 'https://doi.org/10.1109/ICASSP39728.2021.9414742',
    },
  },
  {
    title:
      'Compressive informed (semi-)non-negative matrix factorization methods for incomplete and large-scale data: with application to mobile crowd-sensing data',
    authors: ['**F. Yahaya**'],
    venue: 'Ph.D. thesis, Université du Littoral Côte d\u2019Opale',
    year: 2021,
    citedBy: 4,
  },
  {
    title:
      'Fast informed nonnegative matrix factorization for mobile sensor calibration',
    authors: ['**F. Yahaya**', 'M. Puigt', 'O. Vu Thanh', 'G. Delmaire', 'G. Roussel'],
    venue:
      'GdR ISIS — Statistical learning with missing values',
    year: 2021,
    citedBy: 0,
  },
  {
    title: 'Gaussian compression stream: principle and preliminary results',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'arXiv preprint arXiv:2011.05390',
    year: 2020,
    citedBy: 4,
    links: {
      pdf: 'https://arxiv.org/pdf/2011.05390',
      arxiv: 'https://arxiv.org/abs/2011.05390',
    },
  },
  {
    title:
      'How to apply random projections to nonnegative matrix factorization with missing entries?',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: '27th European Signal Processing Conference (EUSIPCO), pp. 1–5',
    year: 2019,
    citedBy: 11,
  },
  {
    title:
      'Accélération de la factorisation pondérée en matrices non-négatives par projections aléatoires',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'GRETSI 2019 — XXVIIᵉ Colloque francophone de traitement du signal et des images, pp. 265–268',
    year: 2019,
    citedBy: 3,
  },
  {
    title: 'Fast & furious: accelerating weighted NMF using random projections',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'Workshop on Low-Rank Models and Applications (LRMA)',
    year: 2019,
    citedBy: 2,
  },
  {
    title: 'NMF for big data with missing entries: a random projection based approach',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue:
      '6ème Journée Régionale des Doctorants en Automatique et Traitement du Signal (JRDA)',
    year: 2019,
    citedBy: 2,
  },
  {
    title:
      'Non-negative matrix factorization with missing entries: a random projection based approach',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'Journée des jeunes chercheurs en Traitement du signal et de l\u2019image — GRAISyHM TSI 2019',
    year: 2019,
    citedBy: 0,
  },
  {
    title:
      'Cartographie et étalonnage de capteurs conjoints par traitement des données issues de capteurs mobiles',
    authors: ['M. Puigt', 'C. Dorffer', '**F. Yahaya**', 'G. Delmaire', 'G. Roussel'],
    venue: 'Colloque National Capteurs et Sciences Participatives',
    year: 2019,
    citedBy: 2,
  },
  {
    title: 'Faster-than-fast NMF using random projections and Nesterov iterations',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'arXiv preprint arXiv:1812.04315',
    year: 2018,
    citedBy: 11,
    links: {
      pdf: 'https://arxiv.org/pdf/1812.04315',
      arxiv: 'https://arxiv.org/abs/1812.04315',
    },
  },
  {
    title:
      'Calibration en ligne d\u2019un réseau de capteurs mobiles par factorisation matricielle',
    authors: ['**F. Yahaya**', 'C. Dorffer', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: 'Individual Air Pollution Sensors: Innovation or Revolution?',
    year: 2018,
    citedBy: 0,
  },
  {
    title:
      'Do random projections fasten an already fast NMF technique using Nesterov optimal gradient?',
    authors: ['**F. Yahaya**', 'M. Puigt', 'G. Delmaire', 'G. Roussel'],
    venue: '5ème Journée Régionale des Doctorants en Automatique et Traitement du Signal (JRDA)',
    year: 2018,
    citedBy: 1,
  },
  {
    title:
      'Edge finding in magnetic resonance imaging applications: the calculation of the first-order derivative of two-dimensional images',
    authors: ['**F. Yahaya**'],
    venue: 'International Journal of Applied Pattern Recognition, vol. 4, no. 3, pp. 226–245',
    year: 2017,
    citedBy: 7,
  },
  {
    title: 'Towards an optimized mathematical form of an edge detector',
    authors: ['**F. Yahaya**'],
    venue: 'European Journal of Information Science and Technology, vol. 2, p. 27',
    year: 2017,
    citedBy: 1,
  },
  {
    title:
      'A novel approach to T2-weighted MRI filtering: the classic-curvature and the signal resilient to interpolation filter masks',
    authors: [
      'C. Ciulla',
      '**F. Yahaya**',
      'E. Adomako',
      'U. Rechkoska Shikoska',
      'G. Agyapong',
      'D. Veljanovski',
      'F. A. Risteski',
    ],
    venue:
      'International Journal of Information Engineering and Electronic Business, vol. 8, no. 1, p. 1',
    year: 2016,
    citedBy: 4,
  },
  {
    title:
      'A compilation on the contribution of the classic-curvature and the intensity-curvature functional to the study of healthy and pathological MRI of the human brain',
    authors: [
      'C. Ciulla',
      'F. A. Risteski',
      'D. Veljanovski',
      'U. Rechkoska Shikoska',
      'E. Adomako',
      '**F. Yahaya**',
    ],
    venue: 'International Journal of Applied Pattern Recognition, vol. 2, no. 3, p. 213',
    year: 2015,
    citedBy: 12,
  },
];

/**
 * Generate a plausible BibTeX citation from a Publication record on the fly.
 * Used when `links.bibtex` is not explicitly provided.
 */
export function generateBibTeX(pub: Publication): string {
  const cleanAuthors = pub.authors
    .map((a) => a.replace(/\*\*/g, '').trim())
    .filter((a) => a && a !== 'et al.' && a !== 'others');

  // "F. Yahaya" -> "Yahaya, F."; "O. Vu Thanh" -> "Vu Thanh, O."; leave
  // otherwise-formatted names alone.
  const fmtAuthor = (a: string) => {
    const m = a.match(/^([A-Z]\.(?:\s*[A-Z]\.)*)\s+(.+)$/);
    return m ? `${m[2]}, ${m[1]}` : a;
  };
  const authorsField = cleanAuthors.map(fmtAuthor).join(' and ');

  const v = pub.venue.toLowerCase();
  const isThesis = v.includes('thesis');
  const isArxiv = v.includes('arxiv');
  const isInProceedings =
    v.includes('icassp') ||
    v.includes('eusipco') ||
    v.includes('conference') ||
    v.includes('workshop') ||
    v.includes('colloque') ||
    v.includes('journée') ||
    v.includes('journee') ||
    v.includes('graisyhm') ||
    v.includes('gdr') ||
    v.includes('gretsi');
  const type = isThesis ? 'phdthesis' : isArxiv ? 'misc' : isInProceedings ? 'inproceedings' : 'article';

  const firstAuthorLast =
    (cleanAuthors[0] ?? 'anon')
      .split(/\s+/)
      .slice(-1)[0]
      ?.toLowerCase()
      .replace(/[^a-z]/g, '') ?? 'anon';
  const firstTitleWord =
    pub.title
      .toLowerCase()
      .split(/\s+/)
      .find((w) => w.replace(/[^a-z]/g, '').length > 3)
      ?.replace(/[^a-z]/g, '') ?? 'paper';
  const citeKey = `${firstAuthorLast}${pub.year}${firstTitleWord}`;

  const venueField =
    type === 'article' ? 'journal' : type === 'phdthesis' ? 'school' : type === 'misc' ? 'note' : 'booktitle';

  // Strip trailing ", pp. xxx–yyy" and split on em-dash/middle-dot for a cleaner
  // venue string inside BibTeX.
  const venueClean = pub.venue
    .replace(/,\s*pp?\.\s*[\d\u2013\u2014\-]+.*$/i, '')
    .replace(/\s*\u2014\s*/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .trim();

  const lines = [
    `@${type}{${citeKey},`,
    `  title   = {${pub.title}},`,
    `  author  = {${authorsField}},`,
    `  ${venueField.padEnd(7)} = {${venueClean}},`,
    `  year    = {${pub.year}}`,
    `}`,
  ];
  return lines.join('\n');
}
