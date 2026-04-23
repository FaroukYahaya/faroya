/**
 * Research page data.
 *
 * This is NOT a publication list — papers live on the Publications page.
 * Each entry here describes a research *program* or *direction*: what the
 * problem is, the approach, and the collaborators or period of the work.
 *
 * Adding a new theme: prepend to `themes`.
 * Adding a new project: prepend to `projects`, and set `theme` to the
 *   matching theme id.
 * Adding a thumbnail: drop an image in `public/projects/` and set the
 *   `thumbnail` field to e.g. `/projects/your-file.jpg`. If the image is
 *   missing the page automatically falls back to a monogram placeholder.
 */

export interface Theme {
  id: string;
  title: string;
  // Short list of keywords/sub-tags shown under the theme heading.
  tags: string[];
}

export interface Project {
  slug: string; // URL slug — becomes /research/<slug>/
  title: string;
  description: string;
  theme: string; // must match a Theme.id
  thumbnail?: string;
  // Free-form period marker shown as a small label (e.g. "2019–2024").
  period?: string;
  // Optional longer body (HTML or plain paragraphs separated by \n\n).
  // When present, rendered on the project detail page below the description.
  body?: string;
}

export const researchIntro =
  'My research sits at the intersection of <em>applied mathematics</em>, <em>signal processing</em>, and <em>machine learning</em>. I work on matrix and tensor factorization methods — with a particular focus on randomized and compressive techniques — and on making them practical for large-scale, incomplete, or heterogeneous data. Applications have ranged from mobile sensor calibration to pathological speech analysis and medical imaging.';

export const themes: Theme[] = [
  {
    id: 'low-rank',
    title: 'Low-rank approximations',
    tags: ['Random projections', 'NMF', 'NTF'],
  },
  {
    id: 'sensor-calibration',
    title: 'Sensor calibration',
    tags: ['Air quality monitoring', 'HVAC', 'Array signal processing'],
  },
  {
    id: 'speech-processing',
    title: 'Speech processing',
    tags: ['Source separation', 'Glottal inverse filtering', 'Pathological speech'],
  },
  {
    id: 'medical-imaging',
    title: 'Medical image filtering',
    tags: ['MRI', 'fMRI'],
  },
];

export const projects: Project[] = [
  {
    slug: 'compressed-wnmf',
    title: 'Compressed weighted NMF',
    theme: 'low-rank',
    description:
      'A unified framework for applying random projections to weighted nonnegative matrix factorization with missing entries. The work develops compression-based algorithms that preserve factorization accuracy while reducing computational cost by one to two orders of magnitude — generalized and formalized across my thesis and subsequent journal work.',
    period: '2019\u20132024',
    thumbnail: '/projects/compressed-wnmf.png',
  },
  {
    slug: 'rp-streams',
    title: 'Random projection streams for weighted NMF',
    theme: 'low-rank',
    description:
      'Streaming algorithms for random-projection-based NMF, processing high-dimensional data one block at a time while preserving the speed advantages of randomized sketching under bounded memory. Handles confidence-weighted entries via a principled online update, making it well-suited to sensor data and large incomplete matrices.',
    period: '2019\u20132021',
    thumbnail: '/projects/rp-streams.png',
  },
  {
    slug: 'sensor-calibration',
    title: 'In-situ calibration of mobile sensor arrays',
    theme: 'sensor-calibration',
    description:
      'Real-time calibration of heterogeneous, cross-sensitive mobile sensors \u2014 where each sensor\u2019s reading is influenced by others in the same array. Uses informed semi-NMF to jointly recover per-sensor calibration curves from spatially sparse ground-truth. Developed in collaboration with INRIA and the LISIC group at ULCO; applied to mobile air-quality networks and sensor crowd-sensing.',
    period: '2018\u20132024',
    thumbnail: '/projects/sensor-calibration.jpg',
  },
  {
    slug: 'speech-analysis',
    title: 'Glottal inverse filtering for pathological speech',
    theme: 'speech-processing',
    description:
      'Separating the glottal excitation from the vocal-tract filter in pathological voice signals. The work combines matrix factorization and inverse-filtering under low-SNR, clinically-recorded conditions, motivated by diagnostic applications in dysphonic speech. Postdoctoral research at INRIA Bordeaux.',
    period: '2022\u20132024',
    thumbnail: '/projects/speech-analysis.png',
  },
  {
    slug: 'mri-filtering',
    title: 'Edge detection & curvature filtering for brain MRI',
    theme: 'medical-imaging',
    description:
      'First-order derivative-based edge finders and classic-curvature filtering for T2-weighted and functional MRI. Applied to differentiating healthy from pathological brain tissue and to interpolation-resilient filtering in low-contrast regions. Earlier collaborative work with UIST Ohrid.',
    period: '2015\u20132017',
    thumbnail: '/projects/mri-filtering.png',
  },
];
