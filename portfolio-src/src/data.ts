// Every fact on the site lives here, taken from the previous portfolio and the resume.
// Change content in this file only.

export const person = {
  first: 'Maneesha',
  last: 'Kondapureddy',
  role: 'Full-Stack Developer',
  stack: 'React & TypeScript · PHP / MySQL',
  status: 'Available to join immediately · Open to relocation',
  intro:
    '2026 B.Tech CSE graduate who has been shipping production web applications since 2024. Four live sites serving real users, built end-to-end from UI and MySQL schema to deployment.',
  photo: '/mee.jpeg',
  resume: '/Maneesha_Kondapureddy_Resume.pdf',
  email: 'maneesha.k2110@gmail.com',
  phone: '+91 83090 58346',
  phoneHref: 'tel:+918309058346',
  github: 'https://github.com/MANEESHA-KONDAPUREDDY',
  githubLabel: 'MANEESHA-KONDAPUREDDY',
  linkedin: 'https://www.linkedin.com/in/maneesha-kondapureddy/',
  linkedinLabel: '/in/maneesha-kondapureddy',
};

export const stats = [
  { value: 4, suffix: '', label: 'Live apps' },
  { value: 2, suffix: '+', label: 'Years shipping' },
  { value: 100, suffix: '+', label: 'Student applications' },
  { value: 8.0, suffix: '', label: 'CGPA', decimals: 1 },
];

export const about = {
  // The opening paragraph of About, set slightly larger than the body.
  lead:
    "I'm a full-stack developer who has been shipping production web applications since 2024. I've owned complete delivery cycles end-to-end: requirements, UI development, MySQL schema design, server-side logic, deployment and ongoing maintenance, as the sole developer on every project. Four of those properties are live today and serve real users.",
  body: [
    'At Campus Aggregator I built the company website and Campus Aggregator Connect, a learning platform where candidates take finance courses, attempt assessments and earn verifiable certificates.',
    'At HMGENX I built the corporate site and an internship portal that has handled 100+ student applications.',
    'I build front ends in React and TypeScript, back ends in PHP and MySQL, and I enjoy turning founder-level requirements into live, working features on short delivery cycles.',
  ],
  facts: [
    { label: 'Location', value: 'Ongole, Andhra Pradesh' },
    { label: 'Education', value: 'B.Tech CSE · 2022–2026 · CGPA 8.0' },
    { label: 'Available', value: 'Immediately · Open to relocation' },
    { label: 'Languages', value: 'English, Telugu, Hindi' },
  ],
  highlights: ['Sole developer on every project', '4 live apps with real users', 'Owns hosting, deployment & upkeep'],
};

export const skills = [
  {
    title: 'Frontend',
    items: ['React.js', 'TypeScript', 'Angular', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap'],
    note: 'Responsive, cross-browser UIs checked on Chrome, Firefox, Edge and mobile Safari.',
  },
  {
    title: 'Backend & Data',
    items: ['PHP', 'MySQL', 'SQL', 'REST APIs', 'Schema design', 'Server-side forms', 'C#'],
    note: 'REST-style PHP endpoints and MySQL schemas behind every live project.',
  },
  {
    title: 'Hosting & Deployment',
    items: ['cPanel', 'Vercel', 'GitHub Pages', 'phpMyAdmin'],
    note: 'Production deployment and ongoing maintenance of four live properties.',
  },
  {
    title: 'Tools & Practices',
    items: ['Git & GitHub', 'VS Code', 'GitHub Copilot'],
    note: 'From requirements and wireframes to live releases and fixes on request.',
  },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  period: string;
  points: { text: string; link?: { label: string; href: string } }[];
  tags: string[];
};

export const experience: Job[] = [
  {
    role: 'Web Developer',
    company: 'Campus Aggregator',
    place: 'Remote (Mumbai, India)',
    period: 'Jul 2026 — Nov 2026',
    points: [
      {
        text: "Built and shipped the company's official website end-to-end: course catalogue for 14 finance certification programs, NISM certification section, and enquiry / lead-capture forms.",
        link: { label: 'campusaggregator.in', href: 'https://campusaggregator.in' },
      },
      {
        text: 'Developed and deployed Campus Aggregator Connect, the learning platform where candidates take finance courses, track progress, attempt assessments and earn verifiable certificates.',
        link: { label: 'lmsca.campusaggregator.in', href: 'https://lmsca.campusaggregator.in' },
      },
      { text: 'Implemented responsive cross-device layouts, server-side form handling and PHP/MySQL data flows; managed production deployment and maintenance on cPanel hosting.' },
      { text: 'Worked directly with the founder on requirements and shipped features on short delivery cycles, owning development, testing and live releases.' },
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'cPanel'],
  },
  {
    role: 'Full-Stack Web Developer (Part-time)',
    company: 'HMGENX Pvt Ltd',
    place: 'Ongole, Andhra Pradesh',
    period: 'Jul 2024 — Present',
    points: [
      {
        text: 'Delivered 2 production websites end-to-end: the corporate site and an internship management portal serving 100+ student applications.',
        link: { label: 'hmgenx.in', href: 'https://hmgenx.in' },
      },
      { text: 'Owned the full SDLC solo: requirements gathering, wireframing, development, MySQL schema design, REST-style PHP endpoints, cPanel deployment and ongoing maintenance.' },
      { text: 'Migrated paper-based student onboarding to a structured digital form system backed by MySQL, eliminating manual data entry for 100+ registrations.' },
      { text: 'Built responsive, cross-browser UIs in HTML5, CSS3, JavaScript and jQuery, verified on Chrome, Firefox, Edge and mobile Safari.' },
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'HTML5', 'CSS3'],
  },
];

// `value` / `max` drive the progress rings. Class XII and X have no school or year on the resume.
export const education = [
  { title: 'B.Tech, Computer Science & Engineering', place: 'Rise Krishna Sai Group of Institutions, Ongole', period: '2022 — 2026', score: 'CGPA 8.0', value: 8.0, max: 10, unit: 'CGPA', decimals: 1 },
  { title: 'Class XII', place: '', period: '', score: '86%', value: 86, max: 100, unit: '%', decimals: 0 },
  { title: 'Class X', place: '', period: '', score: '98%', value: 98, max: 100, unit: '%', decimals: 0 },
];

export const certifications = [
  { title: 'Responsive Web Design', by: 'freeCodeCamp', when: 'Aug 2025 · ~300 hrs' },
  { title: 'Front End Development (HTML5, CSS)', by: 'Great Learning', when: 'Jun 2024' },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  tags: string[];
  url?: string;
  urlLabel?: string;
  code?: string;
  shot?: string; // tall full-page screenshot, scrolls on hover
};

export const projects: Project[] = [
  {
    title: 'Campus Aggregator Connect',
    kind: 'Learning platform · Campus Aggregator',
    description: 'Learning platform where candidates take finance courses, track progress, attempt assessments and earn verifiable certificates.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'cPanel'],
    url: 'https://lmsca.campusaggregator.in',
    urlLabel: 'lmsca.campusaggregator.in',
    shot: '/projects/lmsca.webp',
  },
  {
    title: 'Campus Aggregator Website',
    kind: 'Company website · Campus Aggregator',
    description: 'Official website with a course catalogue for 14 finance certification programs, an NISM certification section, and enquiry / lead-capture forms.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'cPanel'],
    url: 'https://campusaggregator.in',
    urlLabel: 'campusaggregator.in',
    shot: '/projects/campusaggregator.webp',
  },
  {
    title: 'HMGENX Internship Portal',
    kind: 'Internship management · HMGENX',
    description: 'Internship management portal serving 100+ student applications. Replaced paper-based onboarding with a structured digital form system backed by MySQL.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
    url: 'https://internships.hmgenx.in',
    urlLabel: 'internships.hmgenx.in',
    shot: '/projects/internships.webp',
  },
  {
    title: 'HMGENX Corporate Website',
    kind: 'Corporate website · HMGENX',
    description: 'Responsive corporate website for a digital agency, delivered solo from requirements to live production and maintained since.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    url: 'https://hmgenx.in',
    urlLabel: 'hmgenx.in',
    shot: '/projects/hmgenx.webp',
  },
  {
    title: 'Kiyaraa Resort',
    kind: 'Full-stack booking system',
    description: 'Resort booking system built end-to-end: a React front end consuming a PHP/MySQL API, with room selection, availability handling and booking confirmation. Razorpay handles online payments and order state.',
    tags: ['React', 'PHP', 'MySQL', 'Razorpay'],
    code: 'https://github.com/MANEESHA-KONDAPUREDDY/kiyaraa',
  },
  {
    title: 'Sri Veda Real Estates',
    kind: 'Client website · Ongole',
    description: 'Property-listing site built and delivered for a real-estate client in Ongole, with animated, mobile-first layouts.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    url: 'https://maneesha-kondapureddy.github.io/sri-veda-real-estates/',
    urlLabel: 'Sri Veda Real Estates',
    shot: '/projects/sriveda.webp',
  },
  {
    title: 'Manaa Illuu Properties',
    kind: 'Real-estate website',
    description: 'Modern real-estate site for buying, selling and renting in Guntur, Vijayawada, Hyderabad and Vizag, with buy / rent / sell search, service cards and property listings.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    url: 'https://maneesha-kondapureddy.github.io/manailluu-website/',
    urlLabel: 'Manaa Illuu Properties',
    shot: '/projects/manailluu.webp',
  },
  {
    title: 'StylePalette',
    kind: 'Fashion e-commerce',
    description: 'Responsive fashion e-commerce platform with category filtering and mobile-first product discovery.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    url: 'https://stylepalette.in',
    urlLabel: 'stylepalette.in',
    shot: '/projects/stylepalette.webp',
  },
];

// Fixed questions for the talking avatar. The answers are the scripts the AI voice will read,
// written only from the facts above. Each `video` is added once the clip is generated.
export type QA = { id: string; q: string; a: string; video?: string };

export const questions: QA[] = [
  {
    id: 'intro',
    q: 'Tell me about yourself',
    video: '/talk/intro.mp4',
    a: "Hi, I'm Maneesha Kondapureddy, a 2026 Computer Science graduate from Ongole with a CGPA of 8.0. I'm a full-stack developer, and I've been shipping production web applications since 2024. Four of my projects are live today, serving real users.",
  },
  {
    id: 'built',
    q: 'What have you built?',
    a: 'At Campus Aggregator, I built the company website and Campus Aggregator Connect, a learning platform where candidates take finance courses, attempt assessments and earn verifiable certificates. At HMGENX, I built the corporate website and an internship portal that has handled more than one hundred student applications.',
  },
  {
    id: 'stack',
    q: "What's your tech stack?",
    a: 'I build front ends in React and TypeScript, and back ends in PHP and MySQL. I also work with JavaScript, Angular, jQuery and Bootstrap, and I handle deployment myself on cPanel, Vercel and GitHub Pages.',
  },
  {
    id: 'how',
    q: 'How do you work?',
    a: "I own the whole delivery cycle: requirements, UI, database design, server-side logic, deployment and maintenance. I've been the sole developer on every project, and I enjoy turning a founder's requirements into live, working features on short delivery cycles.",
  },
  {
    id: 'join',
    q: 'When can you join?',
    a: "I can join immediately, and I'm open to relocating anywhere in India. I'm looking for Software Engineer, Frontend, Backend or Full-Stack roles. Email me at maneesha.k2110@gmail.com, and I'll reply within 24 hours.",
  },
];

export const contactBlurb =
  "I'm actively looking for Software Engineer, Frontend, Backend, or Full-Stack roles, available to join immediately. Open to relocation across India. Drop me a line, I respond within 24 hours.";
