export const sampleResume = {
  meta: { template: 'classic', accent: '#ff5a36' },
  basics: {
    name: 'Ada Okonkwo',
    title: 'Senior Product Engineer',
    email: 'ada@okonkwo.dev',
    phone: '+1 (415) 555-0142',
    location: 'Brooklyn, NY',
    website: 'okonkwo.dev',
    summary:
      'Product engineer with 7 years shipping payments, growth, and infra surfaces used by 40M+ people. I like small teams, sharp problems, and writing code that someone else can read on a Friday afternoon.',
  },
  experience: [
    {
      id: 'e1',
      role: 'Senior Product Engineer',
      company: 'Stripe',
      location: 'Remote',
      start: 'Mar 2022',
      end: 'Present',
      bullets: [
        'Led migration of checkout to a streaming SSR architecture, cutting median LCP from 2.1s to 0.7s across 18 locales.',
        'Designed a feature-flag SDK adopted by 9 product teams; reduced rollout incidents 64% YoY.',
        'Mentored 4 engineers through promotion; ran the internal "shipping club" reading group.',
      ],
    },
    {
      id: 'e2',
      role: 'Full-Stack Engineer',
      company: 'Notion',
      location: 'New York, NY',
      start: 'Jun 2019',
      end: 'Feb 2022',
      bullets: [
        'Owned the public templates gallery from 0 → 12M monthly visits; rebuilt it on Next.js with ISR.',
        'Shipped the first version of inline AI suggestions, prototyping the UI in a weekend hackathon.',
      ],
    },
  ],
  education: [
    {
      id: 'ed1',
      school: 'Carnegie Mellon University',
      degree: 'B.S. Information Systems',
      location: 'Pittsburgh, PA',
      start: '2015',
      end: '2019',
      notes: 'Minor in Design. TA for 15-112 (Fundamentals of Programming).',
    },
  ],
  projects: [
    {
      id: 'p1',
      name: 'Tinyletter Analytics',
      link: 'github.com/ada/tinyletter',
      description:
        'A 200-line analytics tool for indie writers. 4.1k stars, used by 600+ newsletters.',
    },
  ],
  skills: [
    { id: 's1', group: 'Languages', items: 'TypeScript, Python, Go, SQL' },
    { id: 's2', group: 'Frameworks', items: 'React, Next.js, Node, FastAPI, Postgres' },
    { id: 's3', group: 'Practice', items: 'Design reviews, incident command, mentoring' },
  ],
};

export const emptyResume = {
  meta: { template: 'classic', accent: '#ff5a36' },
  basics: { name: '', title: '', email: '', phone: '', location: '', website: '', summary: '' },
  experience: [],
  education: [],
  projects: [],
  skills: [],
};
