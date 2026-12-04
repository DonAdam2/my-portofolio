//images
import signItImage from '@/public/assets/images/projects/signIt.webp';
import signItImageMedium from '@/public/assets/images/projects/signIt-720.webp';
import signItImageSmall from '@/public/assets/images/projects/signIt-360.webp';
import tammSellerImage from '@/public/assets/images/projects/tamm-seller.webp';
import tammSellerImageSmall from '@/public/assets/images/projects/tamm-seller-360.webp';
import tammWmsImage from '@/public/assets/images/projects/tamm-wms.webp';
import tammWmsImageSmall from '@/public/assets/images/projects/tamm-wms-360.webp';
import kafeelImage from '@/public/assets/images/projects/kafeel.webp';
import kafeelImageSmall from '@/public/assets/images/projects/kafeel-360.webp';
import flowardPremiumImage from '@/public/assets/images/projects/flowardPremium.webp';
import flowardPremiumImageSmall from '@/public/assets/images/projects/flowardPremium-360.webp';
import flowardSSOImage from '@/public/assets/images/projects/flowardSSO.webp';
import flowardSSOImageSmall from '@/public/assets/images/projects/flowardSSO-360.webp';
import shareFeelingsImage from '@/public/assets/images/projects/shareFeelings.webp';
import shareFeelingsImageSmall from '@/public/assets/images/projects/shareFeelings-360.webp';
import flowardHubImage from '@/public/assets/images/projects/flowardHub.webp';
import flowardHubImageSmall from '@/public/assets/images/projects/flowardHub-360.webp';
import keepConnectImage from '@/public/assets/images/projects/keepConnect.webp';
import keepConnectImageSmall from '@/public/assets/images/projects/keepConnect-360.webp';
import trinitiImage from '@/public/assets/images/projects/tiniti.webp';
import trinitiImageSmall from '@/public/assets/images/projects/tiniti-360.webp';
import fxprimusImage from '@/public/assets/images/projects/fxprimus.webp';
import fxprimusImageSmall from '@/public/assets/images/projects/fxprimus-360.webp';
//helpers
import { getYears } from '@/js/constants/helpers';

export const CAREER_START_DATE = '2017-06-01';

// copied as is from public/assets/files, so the link stays stable between builds
export const CV_URL = '/assets/files/Adam-Morsi-CV.pdf';

export const EMAIL = 'adam.morsi@yahoo.com';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/adam-morsi-715517b3/';

export const navLinks = [
  { id: 'ai', label: 'AI journey' },
  { id: 'work', label: 'Work' },
  { id: 'writing', label: 'Writing' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const socialLinks = [
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/DonAdam2', icon: 'github' },
  { label: 'CodePen', href: 'https://codepen.io/AdamMorsi', icon: 'codepen' },
  {
    label: 'Stack Overflow',
    href: 'https://stackoverflow.com/users/8419500/adam-morsi',
    icon: 'stackOverflow',
  },
  {
    label: 'Android CV app on Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.adam_morsi.adam_morsi_cv',
    icon: 'googlePlay',
  },
];

export const stats = [
  { value: `${getYears(CAREER_START_DATE)}+`, label: 'years shipping frontend products' },
  { value: '7', label: 'frontend engineers I lead at Signit' },
  { value: '~$30M', label: 'run-rate product I help build' },
  { value: '4.00', label: 'GPA in my first AI semester' },
];

export const journeyTracks = [
  {
    eyebrow: 'Today',
    title: 'Frontend engineering lead',
    description:
      'Large, multilingual React products with real users, real compliance and real scale.',
    icon: 'check',
    items: [
      "Lead 7 engineers on Signit's e-signature platform (React 19, TypeScript, Redux Toolkit)",
      'Own the design system: shadcn/ui + Tailwind migration, shared UI library, Rollup NPM boilerplate',
      'Arabic and English, right to left, Locize, Sentry, Mixpanel, PostHog feature flags',
      'Quality culture: reviews, Cypress end-to-end suites, Git workflows across environments',
    ],
  },
  {
    eyebrow: 'Becoming',
    title: 'AI engineer',
    description: 'Already shipping AI to users, now studying the science behind it.',
    icon: 'spark',
    isNext: true,
    items: [
      'Integrated custom LLMs: document extraction, chat with documents, and generating documents aligned with Saudi regulations',
      'Built AI-assisted development workflows: Claude skills and commands that document our architecture for the whole team',
      'MSc AI at Bath: machine learning, deep learning, NLP, AI systems engineering, responsible AI',
      'Python for machine learning coursework',
    ],
  },
];

export const agentsWorkflow = {
  title: 'A team of AI agents, with a human in the loop',
  description:
    "I run a team of specialised Claude and Cursor agents in parallel terminals. Each one owns a domain (bug fixing, PR review, QA, billing), keeps its own knowledge base, and hands work over through review gates. When an agent's context fills up, a successor takes over from a written handoff. Agents never merge on their own: every PR needs green CI, an AI review and a human approval.",
  chips: [
    'Domain-owning agents',
    'Own knowledge bases',
    'Review gates',
    'Context handoffs',
    'Human approval',
  ],
};

export const milestones = [
  {
    time: '2022 →',
    title: 'LLM features in production',
    description: 'AI document extraction, chat and generation at Signit.',
  },
  {
    time: 'Oct 2025',
    title: 'First AI semester',
    description: 'Foundations of AI and Machine Learning, European University of Cyprus. GPA 4.00.',
  },
  {
    time: '2025 →',
    title: 'AI-native engineering',
    description: 'Claude skills and agent workflows across the frontend team.',
  },
  {
    time: 'May 2026 →',
    title: 'MSc AI, University of Bath',
    description: 'ML, deep learning, NLP and a research dissertation.',
  },
];

export const featuredProject = {
  eyebrow: 'Featured · Legal tech',
  title: 'Signit',
  meta: 'E-signature and contract platform used across Saudi Arabia · Lead Frontend Engineer',
  image: signItImage,
  imageMedium: signItImageMedium,
  imageSmall: signItImageSmall,
  imageAlt: 'Signit e-signature platform on desktop, laptop, tablet and phone',
  items: [
    'Lead a team of seven frontend engineers delivering features in React and TypeScript.',
    'Integrated custom LLMs so users can extract data, chat with documents and generate compliant contracts.',
    'Built a Cube.js report builder for custom reports and visualisations from live data.',
    'Integrated PDFTron for secure digital signatures, the core of the product.',
  ],
  chips: [
    'React 19',
    'TypeScript',
    'Redux Toolkit',
    'LLMs',
    'shadcn/ui',
    'Tailwind',
    'Cube.js',
    'Cypress',
  ],
};

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'platform', label: 'Platforms & dashboards' },
  { id: 'realtime', label: 'Real-time' },
];

export const projects = [
  {
    company: 'Tamm',
    title: 'Tamm seller platform & site builder',
    description:
      'Print-on-demand platform in Saudi Arabia. Built the no-code storefront builder (publishing, footer, mobile drawer, localisation), the seller dashboard and checkout integrations (Tamara, Apple Pay, TikTok pixel).',
    image: tammSellerImage,
    imageSmall: tammSellerImageSmall,
    imageAlt: 'Tamm seller dashboard on desktop, laptop, tablet and phone',
    tags: ['ecommerce', 'platform'],
    chips: ['React', 'TypeScript', 'TanStack Query', 'Tailwind', 'Monorepo'],
  },
  {
    company: 'Tamm',
    title: 'Tamm warehouse apps',
    description:
      'Built warehouse operations apps from scratch: WMS, picking and packing, with bulk-order, tote and multi-item flows, locations, materials and workstations, packaged as desktop apps.',
    image: tammWmsImage,
    imageSmall: tammWmsImageSmall,
    imageAlt: 'Tamm warehouse apps: WMS on desktop, packer on laptop, picker on tablet and phone',
    tags: ['platform'],
    chips: ['React', 'Ant Design', 'Tauri', 'Vite'],
  },
  {
    company: 'Kafeel',
    title: 'Kafeel',
    description:
      'Recruitment platform in Riyadh connecting employers with skilled workers already in Saudi Arabia. Built the website for admins and workers and the admin dashboard, localised into Arabic, English, Hindi, Bengali, Persian and more.',
    image: kafeelImage,
    imageSmall: kafeelImageSmall,
    imageAlt: 'Kafeel logo',
    isLogo: true,
    tags: ['platform'],
    chips: ['React', 'Vite', 'TanStack Query', 'Tailwind', 'i18n · RTL'],
  },
  {
    company: 'Floward',
    title: 'Floward Premium',
    description:
      'Next.js e-commerce for VIP customers in Arabic and English, with social login and Apple Pay.',
    image: flowardPremiumImage,
    imageSmall: flowardPremiumImageSmall,
    imageAlt: 'Floward Premium site screens',
    tags: ['ecommerce'],
    chips: ['Next.js', 'Redux', 'Apple Pay'],
  },
  {
    company: 'Floward',
    title: 'Floward SSO',
    description: 'Single sign-on app for secure customer authentication across Floward services.',
    image: flowardSSOImage,
    imageSmall: flowardSSOImageSmall,
    imageAlt: 'Floward SSO screens',
    tags: ['platform'],
    chips: ['React', 'Webpack', 'Auth'],
  },
  {
    company: 'Floward',
    title: 'Share Feelings',
    description:
      'Send personalised gifts with videos, messages or links, on a custom multilingual router.',
    image: shareFeelingsImage,
    imageSmall: shareFeelingsImageSmall,
    imageAlt: 'Share Feelings app screens',
    tags: ['ecommerce'],
    chips: ['React', 'i18n'],
  },
  {
    company: 'Floward',
    title: 'Floward Hub',
    description:
      'Internal operations dashboard: auth, payments, orders, products, drivers and live notifications.',
    image: flowardHubImage,
    imageSmall: flowardHubImageSmall,
    imageAlt: 'Floward Hub dashboard screens',
    tags: ['platform', 'realtime'],
    chips: ['React', 'Socket.IO', 'Redux'],
  },
  {
    company: 'Freelance',
    title: 'KeepConnect',
    description:
      'Led the frontend team and tickets. Open multiple sites in one tab while chatting and browsing your account.',
    image: keepConnectImage,
    imageSmall: keepConnectImageSmall,
    imageAlt: 'KeepConnect app screens',
    tags: ['realtime'],
    chips: ['React', 'Socket.IO', 'Team lead'],
  },
  {
    company: 'MindGeek',
    title: 'Triniti',
    description:
      'Role-based admin for agents, subscriptions, refunds, email templates and products, with IndexedDB.',
    image: trinitiImage,
    imageSmall: trinitiImageSmall,
    imageAlt: 'Triniti admin screens',
    tags: ['platform'],
    chips: ['React', 'Redux', 'IndexedDB'],
  },
  {
    company: 'Primus Global',
    title: 'FXPRIMUS',
    description:
      'Trading website across 4 domains and 13 languages, with live market data over web sockets.',
    image: fxprimusImage,
    imageSmall: fxprimusImageSmall,
    imageAlt: 'FXPRIMUS trading site screens',
    tags: ['realtime'],
    chips: ['Angular 7', 'Drupal', 'WebSockets'],
  },
];

const GITHUB_URL = 'https://github.com/DonAdam2/';

export const articles = [
  {
    date: 'Nov 2026',
    title: 'Micro frontends in practice: three React apps, one page, zero refreshes',
    description:
      'Three independently deployed React apps on one URL with Webpack Module Federation: runtime remotes, a shared Redux store, routes inside remotes, Docker, and the 13 issues fixed on the way.',
    links: [
      {
        label: 'Read on Medium',
        href: 'https://medium.com/@adam.morsi/micro-frontends-in-practice-three-react-apps-one-page-zero-refreshes-d66a3ce61f69',
      },
      { label: 'GitHub', href: `${GITHUB_URL}micro-frontend-container-app` },
    ],
  },
  {
    date: 'Oct 2026',
    title: 'A React image cropper that feels native on every screen',
    description:
      'Pixel-exact selections, full-resolution output and touch-first controls in one small TypeScript component, with no third-party crop library.',
    links: [
      {
        label: 'Read on Medium',
        href: 'https://medium.com/@adam.morsi/a-react-image-cropper-that-feels-native-on-every-screen-078d443cd5f4',
      },
      { label: 'CodePen demo', href: 'https://codepen.io/AdamMorsi/pen/mZevwL' },
    ],
  },
  {
    date: 'Oct 2026',
    title: 'One registry, many sockets: scaling socket.io in React and Redux Toolkit',
    description:
      'A socket registry for apps that need many sockets at once (chat, AI per document, live background jobs) without duplicate connections or double handlers.',
    links: [
      {
        label: 'Read on Medium',
        href: 'https://medium.com/@adam.morsi/one-registry-many-sockets-scaling-socket-io-in-react-and-redux-toolkit-26aad51f9b74',
      },
      { label: 'GitHub', href: `${GITHUB_URL}frontend-socket-io` },
    ],
  },
  {
    date: 'Oct 2026',
    title: 'Build multi-step forms in React without the boilerplate',
    description:
      'react-dynamic-stepper, my open-source stepper and form wizard: horizontal, vertical and inline layouts, RTL, async validation and custom styling.',
    links: [
      {
        label: 'Read on Medium',
        href: 'https://medium.com/@adam.morsi/build-multi-step-forms-in-react-without-the-boilerplate-efd5f5a642ed',
      },
      { label: 'npm', href: 'https://www.npmjs.com/package/react-dynamic-stepper' },
      { label: 'CodePen demo', href: 'https://codepen.io/AdamMorsi/pen/qBRazPM' },
      { label: 'GitHub', href: `${GITHUB_URL}react-dynamic-stepper` },
    ],
  },
];

export const repositories = [
  { name: 'webpack-react-boilerplate', stars: 12 },
  { name: 'custom-react-hooks', stars: 8 },
  { name: 'react-language-router-v6', stars: 6 },
].map((repo) => ({ ...repo, href: `${GITHUB_URL}${repo.name}` }));

// main jobs in order, each followed by the part-time roles that ran alongside it
export const jobs = [
  {
    title: 'Lead Front-End Engineer',
    where: 'Signit · Riyadh, KSA · Remote',
    time: 'May 2022 – Present',
    isCurrent: true,
    items: [
      'Lead a team of seven frontend engineers delivering scalable, user-centric features in React and TypeScript.',
      'Integrated custom LLMs for document extraction, chat with documents and compliant document generation.',
      'Authored Claude skills and commands that document our architecture and conventions for AI-assisted development.',
      'Migrated the frontend to shadcn/ui and Tailwind; architect the Signit UI library and a Rollup NPM boilerplate.',
      'Built a Cube.js report builder; set up Git workflows; Cypress end-to-end testing.',
    ],
  },
  {
    title: 'Senior Front-End Engineer',
    where: 'Tamm · Dammam, KSA · Remote, part-time',
    time: 'Jun 2025 – Mar 2026',
    isPartTime: true,
    items: [
      "Built Tamm's no-code storefront builder: publishing with page screenshots, footer, mobile drawer, localisation and shared auth with the seller dashboard.",
      'Delivered seller-dashboard features: store design, static pages, a Notion-style editor (Novel) for products and pages, and dashboard charts.',
      'Integrated storefront search, Tamara checkout, Apple Pay and TikTok pixel tracking.',
      'Built warehouse apps from scratch (WMS, picker, packer) with Ant Design, packaged as desktop apps with Tauri.',
      'Updated the shared design system (button, card, modal) in a pnpm monorepo with Storybook and Jest.',
    ],
  },
  {
    title: 'Senior Front-End Engineer',
    where: 'Kafeel · Riyadh, KSA · Remote, part-time',
    time: 'Dec 2023 – Jan 2025',
    isPartTime: true,
    items: [
      "Built the website (used by admins and workers) and the admin dashboard of Kafeel's recruitment platform, connecting employers in Saudi Arabia with skilled workers already in the Kingdom.",
      'Localised both apps into Arabic, English, Hindi, Bengali, Persian and other languages, with right-to-left and left-to-right layouts.',
      'Stack: React, Vite, TanStack Query and Tailwind CSS.',
    ],
  },
  {
    title: 'Advanced Software Engineer',
    where: 'Amdocs · Limassol, Cyprus',
    time: 'Dec 2021 – May 2022',
    items: [
      'Shipped customer-facing React and TypeScript apps for major telecom operators.',
      'Maintained the CSR and Self-Care flagship platforms; Cypress, Mocha, Chai and Enzyme tests.',
    ],
  },
  {
    title: 'Senior Front-End Engineer',
    where: 'Signit · Riyadh, KSA · Remote, part-time',
    time: 'Feb 2022 – May 2022',
    isPartTime: true,
    items: [
      'Built the React, TypeScript and Redux architecture.',
      'Integrated PDFTron for secure digital signatures.',
      'Built a custom language router with Locize localisation.',
      'Set up Sentry, Mixpanel and PostHog feature flags.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    where: 'MindGeek · Nicosia, Cyprus',
    time: 'Feb 2019 – Dec 2021',
    items: [
      'Guided the frontend broadcast team on real-time streaming features for high-traffic platforms.',
      'Live video with WebRTC and NanoCosmos; real-time chat with SignalR.',
      'Built a custom feature-flag system; migrated AngularJS apps to React.',
    ],
  },
  {
    title: 'Senior Front-End Engineer',
    where: 'Floward · London, UK · Remote, part-time',
    time: 'Jan 2021 – Jul 2021',
    isPartTime: true,
    items: [
      'Built Floward Premium in Next.js with Arabic and English.',
      'Built the Floward SSO app, Help Center and Share Feelings apps.',
      'Created a Next.js SSR boilerplate and Dockerised all environments.',
    ],
  },
  {
    title: 'Front-End Developer',
    where: 'Primus Global (FXPRIMUS) · Limassol, Cyprus',
    time: 'Sep 2017 – Feb 2019',
    items: [
      'Revamped the trading website across 4 domains and 13 languages.',
      'Migrated the members area to Angular 7 and the website to Drupal.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'code',
    skills: ['React 19', 'Next.js', 'TypeScript', 'JavaScript', 'React Native', 'Angular', 'HTML5'],
  },
  {
    title: 'Design systems & styling',
    icon: 'layers',
    skills: ['shadcn/ui', 'Tailwind CSS', 'SCSS', 'Component libraries', 'RTL / i18n'],
  },
  {
    title: 'AI & machine learning',
    icon: 'brain',
    isHighlighted: true,
    skills: ['Python', 'LLM integration', 'Claude skills & agents', 'Machine learning', 'NLP'],
  },
  {
    title: 'State, data & real-time',
    icon: 'globe',
    skills: ['Redux Toolkit', 'Cube.js', 'WebRTC', 'Socket.IO', 'SignalR'],
  },
  {
    title: 'Quality & observability',
    icon: 'shield',
    skills: ['Cypress', 'Jest', 'React Testing Library', 'Sentry', 'PostHog', 'Mixpanel'],
  },
  {
    title: 'Tooling & delivery',
    icon: 'tool',
    skills: ['Git', 'Webpack', 'Rollup', 'Docker', 'Node.js', 'WordPress', 'Drupal'],
  },
];

export const education = [
  {
    time: 'May 2026 – Present',
    title: 'MSc Artificial Intelligence',
    school: 'University of Bath, UK',
    description:
      'Machine learning, deep learning, NLP, AI systems engineering and responsible AI, with a research dissertation.',
    isCurrent: true,
  },
  {
    time: 'Oct 2025 – Jan 2026',
    title: "Master's coursework in AI",
    school: 'European University of Cyprus',
    description: 'Foundations of AI and Introduction to Machine Learning, before moving to Bath.',
    gpa: 'GPA 4.00 / 4.00',
  },
  {
    time: '2014 – 2017',
    title: 'BSc Computer Science',
    school: 'CTL Eurocollege, Limassol',
    description: 'Graduation project: a native Android hotel management system (Excellent).',
    gpa: 'GPA 3.88 / 4.00',
  },
];

export const languages = ['Arabic · native', 'English · fluent', 'Greek · intermediate'];
