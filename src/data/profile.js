// Single source of truth for portfolio content.
// Sourced from public/SarthakPatil.pdf (Nov 2026 resume) and the GitHub analytics export.

const GH = 'https://github.com/Precise-Goals';
const repo = (name) => `${GH}/${name}`;
const search = (q) => `${GH}?tab=repositories&q=${encodeURIComponent(q)}`;

export const profile = {
  name: 'Sarthak Patil',
  fullName: 'Sarthak Tulsidas Patil',
  handle: '@Precise-Goals',
  location: 'Pune, India',
  timezone: 'Asia/Kolkata',
  email: 'sarthakpatil.ug@gmail.com',
  resume: '/SarthakPatil.pdf',
  roles: ['MLOps Engineer', 'AI Researcher', 'Full-Stack Developer', '7× National Hackathon Winner'],
  intro:
    'Third-year CS undergraduate designing systems that recover: self-healing infrastructure, zero-dependency agent frameworks, voice-first AI, and CI/CD that halves deploy time.',
  status: 'Open to Software & MLOps internships',
  site: 'https://sarthakpatil.vercel.app',
  blog: 'https://preciseblogs.pages.dev',
  twitter: '@elite_sarthak',
  links: [
    { label: 'GitHub', href: GH },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/sarthaktpatil' },
    { label: 'X / Twitter', href: 'https://x.com/elite_sarthak' },
    { label: 'Instagram', href: 'https://www.instagram.com/precisegoals.in/' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UC3WNgoJ9XxHWAQT_98xUC7A' },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/sarthakpatil_ug' },
    { label: 'Writing', href: 'https://preciseblogs.pages.dev' },
    { label: 'Quintoxa Lab', href: 'https://quintoxa.vercel.app' },
  ],
};

export const stats = [
  { value: 7, suffix: '×', label: 'National hackathon wins', note: '60+ hackathons & CTFs' },
  { value: 9.29, decimals: 2, label: 'CGPA', note: 'B.E. Computer Science' },
  { value: 1.6, decimals: 1, suffix: '×', label: 'Inference speedup', note: 'Intel OpenVINO' },
  { value: 97, label: 'Public repositories', note: '2,000+ contributions' },
  { value: 1200, suffix: '+', label: 'Developers reached', note: 'GDG on Campus Lead' },
  { value: 119, prefix: '#', label: 'MATPO national rank', note: 'Competitive programming' },
];

// Featured work: each `visual` key maps to an animated illustration in Visuals.jsx.
export const featured = [
  {
    id: 'horizon',
    title: 'Horizon',
    kicker: 'Self-healing infrastructure · system design',
    award: 'Agnitia Hackathon · Top 10',
    stack: ['React 19', 'TypeScript', 'Bun', 'FastAPI', 'MCP'],
    points: [
      "Models services as a dependency graph: Kahn's topological sort orders restarts in O(V+E), and Tarjan's SCC catches circular dependencies before they deadlock recovery.",
      'A 3-consecutive-miss watchdog separates real outages from noise, so alerts never flap.',
      '12-tool Model Context Protocol control plane (SSE, HTTP JSON-RPC, stdio) on Render, with Sarvam AI root-cause diagnosis.',
      'High-risk actions go through a signed human-approval gate with a tamper-evident audit log.',
    ],
    metric: { value: 'O(V+E)', label: 'recovery planning' },
    href: repo('horizon'),
    visual: 'dag',
    span: 'wide',
  },
  {
    id: 'agent',
    title: 'Zero-dep Agent Framework',
    kicker: 'Intel Unnati Program',
    award: 'AI Engineer · Intel',
    stack: ['Python', 'OpenVINO', 'YAML DAGs'],
    points: [
      'Pure-Python agent engine built from scratch, no orchestration libraries.',
      'YAML-defined DAG workflows with custom state persistence and memory.',
    ],
    metric: { value: '1.6×', label: 'faster inference' },
    href: repo('Intel-Ai-Unnati-Program---Internship'),
    visual: 'speedup',
    span: 'tall',
  },
  {
    id: 'expendry',
    title: 'Expendry',
    kicker: 'Tokenized machinist knowledge',
    award: 'Srujana AI Hackathon',
    stack: ['Next.js 16', 'Hardhat', 'Firebase', 'Sarvam AI'],
    points: [
      'Veteran machinists earn EXPEN (ERC-20) for verified posts, with a 50-token daily cap enforced on- and off-chain.',
      'RAG assistant with streaming chat and voice in English, Hindi and Marathi.',
      '179 web, 32 contract and 100 end-to-end tests behind a gated CI pipeline.',
    ],
    metric: { value: '311', label: 'automated tests' },
    href: search('expendry'),
    visual: 'token',
    span: 'half',
  },
  {
    id: 'finvoice',
    title: 'FinVoice',
    kicker: 'Multilingual voice finance',
    award: 'Paytm AI Hackathon',
    stack: ['React 19', 'Vite', 'Firebase', 'Sarvam AI'],
    points: [
      'Push-to-talk finance across 22+ Indian languages with Saaras v3 STT and sarvam-105b.',
      'Dual-layer LLM + regex parser that understands lakh and crore.',
    ],
    metric: { value: '22+', label: 'languages' },
    href: repo('finvoice'),
    visual: 'wave',
    span: 'half',
  },
  {
    id: 'segmentia',
    title: 'Segmentia',
    kicker: 'Offroad semantic segmentation',
    award: 'Deep learning',
    stack: ['PyTorch', 'DeepLabV3+', 'AMP'],
    points: [
      'Hybrid loss, grid-distortion augmentation, AdamW with cosine annealing and mixed precision.',
    ],
    metric: { value: '>0.80', label: 'mIoU' },
    href: search('segmentia'),
    visual: 'segment',
    span: 'third',
  },
  {
    id: 'falitric',
    title: 'Falitric',
    kicker: 'Blockchain AI energy marketplace',
    award: 'Most-starred repo',
    stack: ['Solidity', 'FastAPI', 'GPT-Neo'],
    points: ['Tokenizes surplus energy; a GPT-Neo service forecasts 72-hour yield from weather data.'],
    metric: { value: '72h', label: 'yield forecast' },
    href: repo('Falitric'),
    visual: 'forecast',
    span: 'third',
  },
  {
    id: 'quake',
    title: 'Quake Forecasting',
    kicker: 'Infosys Springboard',
    award: 'AI Intern · Infosys',
    stack: ['LightGBM', 'SVM', 'Random Forest'],
    points: ['End-to-end earthquake prediction over cleaned geophysical datasets.'],
    metric: { value: '0.9999', label: 'F1 score' },
    href: GH,
    visual: 'metrics',
    span: 'third',
  },
];

export const archiveFilters = ['All', 'AI / ML', 'Web3', 'Full-stack', 'DevOps', 'Mobile'];

export const archive = [
  { name: 'Horizon', desc: 'Self-healing infrastructure: dependency-ordered recovery, flap-safe watchdog, MCP control plane', tags: ['DevOps', 'Full-stack'], lang: 'TypeScript', year: 2026, stars: 3, href: repo('horizon') },
  { name: 'Expendry', desc: 'ERC-20 rewards for verified machinist knowledge, multilingual RAG assistant', tags: ['Web3', 'AI / ML'], lang: 'TypeScript', year: 2026, href: search('expendry') },
  { name: 'BanksBuddy', desc: 'Financial web platform; led architecture and CI/CD for 4,000+ interactions', tags: ['Full-stack', 'DevOps'], lang: 'React · Express', year: 2026, href: 'https://banksbuddy.in' },
  { name: 'Brolens', desc: 'Developer tool for CI/CD teams: surfaces what broke when a pull request or commit fails', tags: ['DevOps'], lang: 'JavaScript', year: 2026, stars: 3, href: repo('Brolens') },
  { name: 'FinVoice', desc: 'Voice-first expense logging, AI summaries, cash-flow forecasting and goals', tags: ['AI / ML', 'Full-stack'], lang: 'JavaScript', year: 2026, stars: 2, href: repo('finvoice') },
  { name: 'iTantra', desc: 'Offline, ultra-low-bandwidth Android communication with on-device STT and TTS', tags: ['Mobile', 'AI / ML'], lang: 'Kotlin', year: 2026, stars: 2, href: repo('iTantra-Communication-Ecosystem') },
  { name: 'Spectra v2', desc: 'Successor to Falitric: a unified, high-fidelity decentralized energy platform', tags: ['Web3', 'AI / ML'], lang: 'JavaScript', year: 2026, stars: 3, href: repo('Spectrav2') },
  { name: 'Agent Framework', desc: 'Zero-dependency Python agents on YAML DAGs, OpenVINO-accelerated', tags: ['AI / ML'], lang: 'Python', year: 2025, stars: 4, forks: 44, href: repo('Intel-Ai-Unnati-Program---Internship') },
  { name: 'Quake Forecasting', desc: 'LightGBM / SVM / RF earthquake prediction for disaster management', tags: ['AI / ML'], lang: 'Python', year: 2025, href: GH },
  { name: 'Segmentia', desc: 'DeepLabV3+ offroad terrain segmentation at >0.80 mIoU', tags: ['AI / ML'], lang: 'Python', year: 2025, href: search('segmentia') },
  { name: 'Falitric', desc: 'Community-driven energy grid on Ethereum Sepolia with GPT-Neo forecasts', tags: ['Web3', 'AI / ML'], lang: 'JavaScript', year: 2025, stars: 5, href: repo('Falitric') },
  { name: 'Carex AI', desc: 'Medical consultation platform with real-time AI voice conversations', tags: ['AI / ML', 'Full-stack'], lang: 'TypeScript', year: 2025, stars: 4, href: repo('Carex-AI---Healthcare-Ecosystem') },
  { name: 'Artisan Marketplace Assistant', desc: 'AI marketplace assistant for local artisans · Google Gen AI Exchange', tags: ['AI / ML', 'Full-stack'], lang: 'Google Cloud', year: 2025, href: GH },
  { name: 'Trading Bot', desc: 'Python bot trading against the Binance Futures Testnet API', tags: ['AI / ML'], lang: 'Python', year: 2025, stars: 3, href: repo('Trading-Bot-on-Binance') },
  { name: 'FDRS', desc: 'Falcons Disaster Response System: SOS signals relayed through nearby phones', tags: ['Mobile'], lang: 'Dart', year: 2025, stars: 2, href: repo('Complete-FDRS') },
  { name: 'Cyprofreelance builds', desc: 'Contract web apps, storefronts and multiplayer game servers, MERN + Next.js', tags: ['Full-stack'], lang: 'MERN', year: 2023, href: GH },
];

export const recentlyActive = ['Bomi', 'Hack4Hack', 'Purify', 'Cadence'];

export const experience = [
  {
    role: 'Software Technical Lead',
    org: 'BanksBuddy',
    href: 'https://banksbuddy.in',
    period: 'Jan – Mar 2026',
    metric: { from: 30, to: 12, unit: 'min', label: 'Deploy time' },
    points: [
      'Led full-stack architecture of a financial platform (React, Express, Firebase) serving 4,000+ user interactions.',
      'Built CI/CD across microservices, cutting deploys from about 30 to 10–15 minutes.',
      'Hardened architecture to cut vulnerabilities and performance overhead.',
    ],
  },
  {
    role: 'Artificial Intelligence Engineer',
    org: 'Intel Unnati Program',
    period: 'Oct – Dec 2025',
    points: [
      'Built a zero-dependency pure-Python agent framework from scratch.',
      'YAML-defined DAG execution engine with custom state persistence and memory.',
      'Integrated Intel OpenVINO for a verified 1.6× inference speedup.',
    ],
  },
  {
    role: 'AI Project Development Intern',
    org: 'Infosys Springboard',
    period: 'Aug – Oct 2025',
    points: [
      'End-to-end earthquake prediction model for automated disaster management.',
      'LightGBM reached 0.9998 accuracy, 0.9999 F1 and 1.0 ROC-AUC on evaluation.',
    ],
  },
  {
    role: 'Project Manager & Web Developer',
    org: 'Cyprofreelance · Remote',
    period: 'Sep 2023 – Feb 2024',
    points: [
      'Led contract web apps, e-commerce storefronts and multiplayer game servers.',
      'Improved CI/CD pipelines and delivered on schedule with 100% client satisfaction.',
    ],
  },
];

export const research = [
  { role: 'Research Lead', org: 'Quintoxa Research Lab', note: 'Leads ML paper research and runs Intel AI servers for compute-heavy workloads.', href: 'https://quintoxa.vercel.app' },
  { role: 'AI/ML Collaborator', org: 'NASA Analysis Working Group', note: 'Applies AI/ML to hardware-focused problems with industry experts.' },
];

// GitHub analytics snapshot (Dec 2026 export). Live data overrides where available.
export const github = {
  user: 'Precise-Goals',
  snapshot: { repos: 97, followers: 118, stars: 43, forks: 74, contributions: 1600, activeDays: 142, weeklyAvg: 30.4 },
  languages: [
    { name: 'TypeScript', pct: 29.3 },
    { name: 'JavaScript', pct: 24.3 },
    { name: 'Python', pct: 23.5 },
    { name: 'Kotlin', pct: 10.0 },
    { name: 'CSS', pct: 4.1 },
    { name: 'HTML', pct: 3.1 },
    { name: 'Dart', pct: 2.3 },
    { name: 'Other', pct: 3.4 },
  ],
  reposPerYear: [
    { year: '2023', count: 11 },
    { year: '2024', count: 9 },
    { year: '2025', count: 23 },
    { year: '2026', count: 35 },
  ],
  topRepos: [
    { name: 'Falitric', stars: 5, forks: 2 },
    { name: 'Agent Framework', stars: 4, forks: 44 },
    { name: 'Carex AI', stars: 4, forks: 0 },
    { name: 'Brolens', stars: 3, forks: 0 },
    { name: 'Horizon', stars: 3, forks: 3 },
    { name: 'Spectra v2', stars: 3, forks: 2 },
  ],
};

export const skills = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C/C++', 'SQL', 'Solidity'] },
  { group: 'AI / ML', items: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-Learn', 'LightGBM', 'OpenVINO', 'RAG', 'Agentic AI', 'NLP'] },
  { group: 'Web & Backend', items: ['React', 'Next.js', 'React Native', 'Node.js', 'Express', 'FastAPI', 'Vite', 'Bun', 'Tailwind'] },
  { group: 'Cloud & DevOps', items: ['GitHub Actions', 'GitLab CI', 'Docker', 'GCP', 'Firebase', 'Vercel', 'Cloudflare', 'Render'] },
  { group: 'Data', items: ['MongoDB', 'MySQL', 'Supabase', 'Neo4j', 'Firestore', 'Prisma'] },
  { group: 'Web3', items: ['Ethereum', 'Hardhat', 'ERC-20', 'ERC-721', 'EIP-712', 'Web3.js', 'SIWE', 'Aptos'] },
];

export const wins = [
  { title: 'Technex Hackathon', result: 'Runner-up' },
  { title: 'Agentic Premiere League', result: 'Runner-up' },
  { title: 'Techathon', result: 'Best Solution' },
  { title: 'Suprathon 2k25', result: 'Top 7 Nationals' },
  { title: 'Sunhacks Global', result: 'Top 10 Nationals' },
  { title: 'Agnitia Hackathon', result: 'Top 10 · Horizon' },
];

export const leadership = [
  { role: 'GDG on Campus Lead', org: "PCET's NMIET", metric: '1,200+', unit: 'developers reached' },
  { role: 'Founder & President', org: 'The Falcons Hackathon Club', metric: '50+', unit: 'member core team' },
  { role: 'Sponsorship Mentor', org: 'TEDx PCET NMIET', metric: 'TEDx', unit: 'corporate outreach' },
];

export const certifications = [
  'Oracle OCI 2025 Generative AI Professional',
  'Oracle OCI 2025 AI Foundations Associate',
  'NVIDIA · Building LLM Applications',
  'Neo4j Certified Professional',
  'Google Cloud Gen AI Exchange · Serverless, DevOps, Security',
  'Udacity · AWS AI Practitioner Challenge',
  'IIT Guwahati · Summer Analytics 2026',
  'HackerRank · 6★ Problem Solving',
];

// Client words from the Precise Goals freelance years (Discord community builds, 2022–23).
export const testimonials = [
  {
    name: 'Aniket Thakur',
    context: 'Discord community build',
    quote:
      'Thank you for creating the incredible Discord server. Your dedication and hard work deserve a 5-star rating. Your creativity, attention to detail and commitment to a safe community are inspiring.',
  },
  {
    name: 'H!manshu',
    context: 'Freelance client',
    quote:
      'Sarthak is a progressive and determined person who gets the job done ASAP. He is quite creative and impresses me with the practicality of his work.',
  },
  {
    name: 'Hiten aka Harsh',
    context: "'Homies' server build",
    quote:
      'Thanks for building my server. I appreciated your efforts and especially your efficiency: you made the whole server in a span of 3 days and gave me the environment I wanted.',
  },
  {
    name: 'just_Shinny',
    context: 'Multiple server builds',
    quote:
      'Sarthak is already next to a professional. He created one of the best-functioning servers with the best level of security, making several servers bloom within a few days.',
  },
];
