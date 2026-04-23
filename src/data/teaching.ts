/**
 * Teaching page data.
 *
 * Adding a new course: prepend a new object to the `courses` array and
 * set its `year` to a new or existing group. The Teaching page groups
 * courses by year automatically.
 */

export interface Course {
  title: string;
  institution: string;
  year: string;
  ects?: number;
  description?: string;
  coInstructor?: string;
  technologies?: string[];
  featured?: boolean;
}

export const teachingIntro =
  'I enjoy teaching computer science and machine-learning concepts, from introductory programming to applied ML. My approach leans on practical, hands-on work and real-world applications &mdash; most courses are built around a running project that students ship by the end of the term.';

export const teachingStats = [
  { label: 'Courses', value: '15+' },
  { label: 'Students', value: '300+' },
  { label: 'Hours taught', value: '500+' },
  { label: 'Years', value: '3+' },
];

export const courses: Course[] = [
  // 2021–2022 — Full academic year at ULCO
  {
    title: 'Machine Learning',
    institution: 'ULCO',
    year: '2021–2022',
    featured: true,
    description:
      'Supervised and unsupervised learning, and an introduction to reinforcement learning. Practical work in Python (scikit-learn) and C++, with a running hands-on project.',
    technologies: ['Python', 'scikit-learn', 'C++'],
  },
  {
    title: 'Advanced Algorithms',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    description:
      'Computational thinking, complexity analysis, NP-completeness, dynamic programming, and greedy algorithms.',
  },
  {
    title: 'Algorithms 3 — Advanced C++',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    featured: true,
    description:
      'Recursion, data structures, linked lists, and a final project in C++ that integrates everything from the semester.',
    technologies: ['C++'],
  },
  {
    title: 'Algorithms 2 — C++',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    description:
      'C++ fundamentals: variables, functions, pointers, control structures.',
    technologies: ['C++'],
  },
  {
    title: 'Algorithms 1',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    description:
      'Programming fundamentals in Python: variables, functions, loops, arrays.',
    technologies: ['Python'],
  },
  {
    title: 'Database 1',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    description:
      'Database design from the ground up: UML, conceptual models, and normalization.',
    coInstructor: 'A. Ahmad',
  },
  {
    title: 'Web 1',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    description: 'Web development basics: HTML and CSS.',
    technologies: ['HTML', 'CSS'],
  },
  {
    title: 'Digital Tools',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 3,
    description:
      'Essential digital skills for certification preparation: Word, PowerPoint, Excel.',
    technologies: ['Word', 'PowerPoint', 'Excel'],
  },
  {
    title: 'Synthesis Project',
    institution: 'ULCO',
    year: '2021–2022',
    ects: 2,
    description:
      'A semester-long research project run in collaboration with the LISIC group: literature review, method implementation, and writing a short research article.',
  },

  // 2020–2021 — Other engagements at EIL and IUT
  {
    title: 'Multidimensional Data Analysis',
    institution: 'EIL',
    year: '2020–2021',
    description:
      'Methods and tools for analyzing high-dimensional datasets.',
  },
  {
    title: 'Big Data & Sensor Calibration',
    institution: 'EIL',
    year: '2020–2021',
    description:
      'Applied course built around large-scale sensor data and calibration problems — directly informed by the research line on mobile sensor arrays.',
  },
  {
    title: 'Data Analysis in Excel',
    institution: 'IUT',
    year: '2020–2021',
    description: 'Spreadsheet-based data analysis and visualization.',
    technologies: ['Excel'],
  },
  {
    title: 'Semester Projects — Student supervision',
    institution: 'EIL · IUT',
    year: '2020–2021',
    description:
      'Ongoing supervision of student projects at EIL and IUT: framing, technical guidance, and mentorship through delivery.',
  },
];
