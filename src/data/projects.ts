export type ProjectCategory = 'apps' | 'edtech' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: ProjectCategory;
  year: string;
  description: string;
  tags: string[];
  link: string;
  github?: string;
  image: string;
  imageAlt: string;
  section: 'selected' | 'worked';
  isCurrentSite?: boolean;
}

export const siteMeta = {
  name: 'Manuth Methnidu',
  shortName: 'Methnidu',
  role: 'Student, Builder & Full-Stack Developer',
  tagline: 'Helping friends and building things that might be cool or not.',
  description:
    'Portfolio of Manuth Methnidu, a student and full-stack developer in Sri Lanka building local-first apps, interactive EdTech tools, and modern web platforms.',
  bio: 'I am a student currently doing my A/Ls in Sri Lanka. Combining a passion for design, code, and interaction, I build local-first apps, interactive learning tools, and sleek web experiences.',
  url: 'https://methnidu.dpdns.org',
  location: 'Sri Lanka',
  email: 'methnidumanuth@gmail.com',
  phoneDisplay: '+94 71 421 2210',
  phoneLink: 'https://wa.me/94714212210',
  ogImage: 'https://methnidu.dpdns.org/og-image.png',
  stack: [
    'TypeScript',
    'React 19',
    'Next.js',
    'Vite',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL / Supabase',
    'PWA / Local-First',
    'TensorFlow.js',
    'Motion / Lenis',
  ],
  focusAreas: [
    {
      title: 'Local-First & Web Apps',
      detail: 'Offline-capable PWAs, cross-device sync engines, and fast client-side tooling built with privacy first.',
    },
    {
      title: 'Interactive EdTech',
      detail: 'Hands-on simulators and practice platforms tailored for Sri Lankan G.C.E. A/L ICT and mathematics learners.',
    },
    {
      title: 'UI Engineering & Motion',
      detail: 'Responsive editorial interfaces with accessible keyboard flows, GPU-friendly motion, and strong Core Web Vitals.',
    },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/ManuthMethnidu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manuthmethnidu' },
    { label: 'YouTube', href: 'https://www.youtube.com/@EnterAltBreak' },
    { label: 'Instagram', href: 'https://instagram.com/enter_alt_break/' },
    { label: 'Guns.lol', href: 'https://guns.lol/EnterAltBreak' },
  ],
} as const;

export const selectedProjects: ProjectItem[] = [
  {
    id: 'openwalley',
    title: 'OpenWalley',
    role: 'Design & Full-Stack',
    category: 'apps',
    year: '2026',
    description:
      'Local-first personal finance app for web, Android, and iOS with offline ledger tracking, CSV import, and optional sync.',
    tags: ['PWA', 'Capacitor', 'Local-First'],
    link: 'https://openwalley.mteck.tech/',
    github: 'https://github.com/ManuthMethnidu/OpenWalley',
    image: '/projects/openwalley.webp',
    imageAlt: 'OpenWalley open-source local-first personal finance app preview',
    section: 'selected',
  },
  {
    id: 'echoes',
    title: 'Echoes',
    role: 'Full-Stack & Audio DSP',
    category: 'apps',
    year: '2026',
    description:
      'Clean, ad-free open-source music streaming player featuring 32-band Web Audio DSP, AutoEQ, lyrics, and cross-device sync.',
    tags: ['Web Audio', 'PWA', 'Offline-First'],
    link: 'https://echoes.mteck.tech/',
    github: 'https://github.com/ManuthMethnidu/Echoes',
    image: '/projects/echoes.webp',
    imageAlt: 'Echoes clean ad-free music player and Hi-Fi streamer preview',
    section: 'selected',
  },
  {
    id: 'verity',
    title: 'Verity',
    role: 'Full-Stack & Biometrics',
    category: 'apps',
    year: '2026',
    description:
      'Privacy-first, offline-resilient classroom face-recognition attendance system using 3-angle enrollment and WebGL tensor matching.',
    tags: ['TensorFlow.js', 'React', 'Supabase'],
    link: 'https://verity.akainplayz.site/dashboard',
    github: 'https://github.com/ManuthMethnidu/Verity',
    image: '/projects/verity.webp',
    imageAlt: 'Verity classroom face-recognition attendance system card',
    section: 'selected',
  },
  {
    id: 'dfd-master',
    title: 'DFD Master',
    role: 'Design & Development',
    category: 'edtech',
    year: '2026',
    description:
      'Interactive Context Diagram, Level 1, and Level 2 Data Flow Diagram simulator with dynamic scoring for Sri Lankan A/L ICT.',
    tags: ['TypeScript', 'React Flow', 'EdTech'],
    link: 'https://dfd.methnidu.dpdns.org/',
    github: 'https://github.com/ManuthMethnidu/DFD-Master',
    image: '/projects/dfd.webp',
    imageAlt: 'DFD Master interactive Data Flow Diagram simulator preview',
    section: 'selected',
  },
  {
    id: 'al-ict-waitlist',
    title: 'A/L ICT MCQ Platform',
    role: 'Product & Engineering',
    category: 'edtech',
    year: '2026',
    description:
      'Fast, ad-free MCQ practice waitlist for Sri Lankan G.C.E. A/L ICT students with a 20s prototype preview and Google verification.',
    tags: ['EdTech', 'Waitlist', 'A/L ICT'],
    link: 'https://waitlist.methnidu.dpdns.org/',
    image: '/projects/waitlist.webp',
    imageAlt: 'A/L ICT MCQ Platform launch milestone preview',
    section: 'selected',
  },
  {
    id: 'nexa',
    title: 'Nexa E-Sports',
    role: 'Design & Development',
    category: 'web',
    year: '2026',
    description:
      'Competitive gaming platform for Sri Lankan esports players to discover tournaments, build rosters, and climb leaderboards.',
    tags: ['Esports', 'Frontend', 'UI/UX'],
    link: 'https://n3xa.netlify.app/',
    image: '/projects/nexa.webp',
    imageAlt: 'Nexa E-Sports competitive gaming platform preview',
    section: 'selected',
  },
  {
    id: 'maths-carnival',
    title: 'Maths Carnival',
    role: 'Design & Development',
    category: 'edtech',
    year: '2026',
    description:
      'Interactive carnival-themed mathematics experience designed to turn problem-solving into an engaging browser activity.',
    tags: ['Interactive', 'EdTech', 'Web'],
    link: 'https://maths.methnidu.dpdns.org/',
    image: '/projects/maths.webp',
    imageAlt: 'Maths Carnival interactive web experience preview',
    section: 'selected',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    role: 'Design & Engineering',
    category: 'web',
    year: '2026',
    description:
      'This site — fast editorial portfolio built with React 19, Vite, Motion, Lenis, SEO structured data, llms.txt, and MCP support.',
    tags: ['React 19', 'SEO / LLM', 'MCP'],
    link: 'https://methnidu.dpdns.org/',
    github: 'https://github.com/ManuthMethnidu/Portfolio',
    image: '/projects/portfolio.webp',
    imageAlt: 'Manuth Methnidu developer portfolio social preview',
    section: 'selected',
    isCurrentSite: true,
  },
];

export const workedProjects: ProjectItem[] = [
  {
    id: 'echora',
    title: 'Echora',
    role: 'Worked On · Frontend & Streaming',
    category: 'web',
    year: '2026',
    description:
      'Next-generation cinema, series, anime, manga reader, live sports, and radio streaming web interface built with React, Tailwind, and HLS.js.',
    tags: ['React', 'Tailwind CSS', 'HLS.js'],
    link: 'https://echora.mteck.tech/',
    github: 'https://github.com/ManuthMethnidu/Echora',
    image: '/projects/echora.webp',
    imageAlt: 'Echora cinema, series, anime, and live sports streaming platform card',
    section: 'worked',
  },
];

export const allProjects: ProjectItem[] = [...selectedProjects, ...workedProjects];
