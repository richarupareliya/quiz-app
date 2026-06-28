export const SUBJECTS = [
  {
    slug: 'html',
    code: 'HT',
    name: 'HTML',
    description: 'Structure pages with semantic markup and accessible content.',
  },
  {
    slug: 'css',
    code: 'CS',
    name: 'CSS',
    description: 'Style responsive layouts, colors, spacing, and interactions.',
  },
  {
    slug: 'javascript',
    code: 'JS',
    name: 'JavaScript',
    description: 'Practice language fundamentals, arrays, objects, and browser logic.',
  },
  {
    slug: 'react',
    code: 'RE',
    name: 'React',
    description: 'Review components, props, state, hooks, and UI patterns.',
  },
  {
    slug: 'node',
    code: 'ND',
    name: 'Node.js',
    description: 'Explore server-side JavaScript, modules, APIs, and runtime basics.',
  },
]

export const SUBJECT_LABELS = SUBJECTS.reduce((labels, subject) => {
  labels[subject.slug] = subject.name
  return labels
}, {})
