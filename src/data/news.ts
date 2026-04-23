/**
 * Latest news feed. Newest first. Add a new entry by prepending to this array.
 *
 * Date is free-form text (displayed verbatim, e.g. "Apr 2026").
 * Tag is one of: 'paper' | 'talk' | 'release' | 'news'.
 * Body supports a minimal inline syntax:
 *   - wrap text in <em>…</em> for italic (paper/software titles)
 *   - wrap text in <a href="…">…</a> for links
 *
 * The body is rendered as HTML, so keep it to safe inline markup only.
 */

export type NewsTag = 'paper' | 'talk' | 'release' | 'news';

export interface NewsItem {
  date: string;
  tag: NewsTag;
  body: string;
}

export const news: NewsItem[] = [
  {
    date: '2024',
    tag: 'paper',
    body: 'Our paper <em>A framework for compressed weighted nonnegative matrix factorization</em> was published in <a href="https://scholar.google.com/citations?user=p8zrh5gAAAAJ&hl=en">IEEE Transactions on Signal Processing</a>.',
  },
  {
    date: 'Feb 2024',
    tag: 'news',
    body: 'Joined <a href="https://expleogroup.com/">Expleo Group</a> as a Senior ML/AI Engineer in Mérignac, France.',
  },
  {
    date: 'Jul 2022',
    tag: 'news',
    body: 'Started a postdoctoral position at <a href="https://www.inria.fr/en/centre-inria-de-luniversite-de-bordeaux">INRIA Bordeaux</a> working on pathological speech analysis and glottal inverse filtering.',
  },
  {
    date: 'Jun 2021',
    tag: 'paper',
    body: 'Two papers accepted at <a href="https://2021.ieeeicassp.org/">ICASSP 2021</a>: <em>Random projection streams for weighted NMF</em> and <em>In situ calibration of cross-sensitive mobile sensors via fast informed NMF</em>.',
  },
  {
    date: 'Sep 2019',
    tag: 'paper',
    body: 'Paper <em>How to apply random projections to nonnegative matrix factorization with missing entries?</em> accepted at <a href="#">EUSIPCO 2019</a>.',
  },
];
