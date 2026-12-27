export const PROFILE = {
  name: 'Parth Patil',
  shortName: 'parth',
  headline: "hey, i'm parth.",
  subtitle:
    'Building scalable web apps, distributed data pipelines & cloud-native AI systems — B.E. AI & Data Science (9.6 CGPA) at SIES GST, Navi Mumbai.',
  location: 'Nerul, Navi Mumbai, Maharashtra, India',
  email: 'parthvp1603@gmail.com',
  phone: '+91 70287 87909',
  phoneHref: 'tel:+917028787909',
  github: 'https://github.com/Parth-1603',
  linkedin: 'https://www.linkedin.com/in/parth-patil-aab09126a/',
  instagram: 'https://instagram.com/parth_patil_1603',
  education: [
    {
      degree: 'Bachelor of Engineering (B.E.), Artificial Intelligence and Data Science',
      school: 'SIES Graduate School of Technology, Navi Mumbai',
      period: 'Sep 2024 – Jun 2028',
      score: 'CGPA: 9.6',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'home', href: '#home' },
  { id: 'about', label: 'about', href: '#about' },
  { id: 'experience', label: 'experience', href: '#experience' },
  { id: 'projects', label: 'projects', href: '#projects' },
  { id: 'skills', label: 'skills', href: '#skills' },
  { id: 'contact', label: 'contact', href: '#contact' },
];

export const EXPERIENCE_HIGHLIGHTS = [
  {
    index: '01',
    badge: 'leadership',
    org: 'SIESGST ACM Student Chapter',
    role: 'Joint Secretary',
    period: 'Jul 2026 – Present',
    prevRole: 'Previously Management Coordinator (Sep 2025 – Jul 2026)',
    description:
      'Leading chapter operations, coordinating technical events and workshops, and driving collaborative student initiatives across the SIESGST ACM community.',
    accent: 'sky',
  },
  {
    index: '02',
    badge: 'leadership',
    org: 'CSI SIESGST',
    role: 'CSI Coordinator',
    period: 'Jul 2025 – Jul 2026',
    prevRole: 'Computer Society of India — Student Chapter',
    description:
      'Supported event planning, team coordination, and student engagement for technical sessions and chapter activities across campus.',
    accent: 'meadow',
  },
  {
    index: '03',
    badge: 'award · win',
    org: 'E-CELL SIESGST',
    role: '2nd Runner-Up — PitchCraft X Eureka',
    period: 'Competition Highlight',
    prevRole: 'Innovation & Startup Pitch Event',
    description:
      'Secured Second Runner-Up position at PitchCraft X Eureka hosted by E-CELL SIESGST for pitching a structured, real-world problem-solving idea.',
    accent: 'sun',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'cryptospark-ai',
    index: '01',
    type: 'data engineering & ml',
    title: 'CryptoSpark AI',
    tagline: 'spark pipeline & 94.2% btc accuracy.',
    description:
      'Distributed Apache Spark pipeline on AWS EMR/S3 processing 5M+ crypto records, paired with XGBoost, FastAPI, React, and Groq (Qwen 2.5) trade rationales.',
    highlights: [
      '5M+ records processed on AWS EMR & S3',
      'XGBoost hit 94.2% directional accuracy on BTC',
      'Async FastAPI + React + Qwen 2.5 fallback',
    ],
    role: 'Data & Full-Stack ML Engineer',
    tech: ['Apache Spark', 'AWS EMR', 'S3', 'FastAPI', 'React.js', 'XGBoost', 'PyTorch', 'Docker'],
    scheme: 'spark',
    github: 'https://github.com/Parth-1603/CryptoSparkAI',
  },
  {
    id: 'ai-deploy',
    index: '02',
    type: 'cloud & applied ai',
    title: 'AI Deployment Platform',
    tagline: 'k8s deployments & ai log diagnostics.',
    description:
      'Centralized platform for deploying containerized AI apps on Kubernetes with AWS, GitHub Actions, and Llama 3.3 (Groq) root-cause log insights.',
    highlights: [
      'Flask & FastAPI microservices + React dashboard',
      'Automated Docker, K8s & AWS CI/CD pipelines',
      'Llama 3.3 (Groq) runtime log analysis',
    ],
    role: 'Full-Stack & Cloud Engineer',
    tech: ['React', 'Flask', 'FastAPI', 'AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Groq'],
    scheme: 'k8s',
    github: 'https://github.com/Parth-1603/AI_Deployment',
  },
  {
    id: 'twinshield',
    index: '03',
    type: 'cybersecurity sandbox',
    title: 'TwinShield',
    tagline: 'split-screen attacker & victim sandbox.',
    description:
      'Isolated cybersecurity learning platform showing attacker actions and victim PostgreSQL effects side-by-side with controlled sqlmap SQL injection labs.',
    highlights: [
      'Controlled sqlmap SQL injection exercises',
      'Live attacker vs. victim split-screen view',
      'Safe sandbox with zero production risk',
    ],
    role: 'Backend & Security Lab Developer',
    tech: ['Python', 'JavaScript', 'HTML', 'CSS', 'PostgreSQL', 'sqlmap'],
    scheme: 'sandbox',
    github: 'https://github.com/Yadnika2006/twinshield',
  },
  {
    id: 'piezo-energy',
    index: '04',
    type: 'smart-city hardware',
    title: 'Green Energy Harvesting',
    tagline: 'footstep energy to stored power.',
    description:
      'Smart-city prototype converting footstep pressure into stored electrical energy using PZT sensors, a bridge rectifier, TP4056, and Arduino LCD readout.',
    highlights: [
      'Embedded PZT piezoelectric sensor array',
      'Bridge rectifier + TP4056 storage module',
      'Arduino + 16×2 I2C LCD voltage monitor',
    ],
    role: 'Hardware & Embedded Prototype',
    tech: ['Arduino', 'PZT Sensors', 'Electronics', 'TP4056', 'I2C LCD'],
    scheme: 'piezo',
    github: null, // Hardware project — no GitHub repo
  },
];

export const SKILL_GROUPS = [
  {
    title: 'languages & web frameworks',
    items: ['Python', 'JavaScript', 'C++', 'C', 'SQL', 'HTML', 'CSS', 'React.js', 'Node.js', 'Flask', 'FastAPI'],
  },
  {
    title: 'cloud, data & devops',
    items: ['AWS (S3, EC2, EMR)', 'Apache Spark', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'Maven', 'Tomcat'],
  },
  {
    title: 'databases, ml & analytics',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'XGBoost', 'PyTorch', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'developer tools',
    items: ['Git', 'GitHub', 'VS Code', 'Linux Terminal', 'MS Office'],
  },
  {
    title: 'hardware & security',
    items: ['Arduino', 'PZT Sensors', 'TP4056 / Electronics', 'sqlmap'],
  },
];

export const GOALS = [
  {
    index: '01',
    title: 'Master Full-Stack Development',
    description:
      'Build complete, scalable web applications from clean React interfaces to resilient Python/Node.js APIs and relational databases.',
  },
  {
    index: '02',
    title: 'Data Engineering & Cloud/DevOps',
    description:
      'Deepen expertise in Apache Spark, AWS, Docker, Kubernetes, and CI/CD automation to ship reliable data and cloud infrastructure.',
  },
  {
    index: '03',
    title: 'Applied AI & Smart Systems',
    description:
      'Combine ML models, LLMs, and real-world engineering—from forecasting pipelines and log observability to IoT hardware prototypes.',
  },
];

export const CERTIFICATIONS = [
  { title: '2nd Runner-Up at PitchCraft X Eureka', issuer: 'E-CELL SIESGST' },
  { title: 'Ultimate Web Development Course 2026', issuer: 'Udemy' },
  { title: 'AWS DevOps SDP · C Programming · Blockchain Technology', issuer: 'SIES GST' },
  { title: 'Python for Data Science · Fundamental Algorithms: Design & Analysis', issuer: 'NPTEL' },
  { title: 'Mobile Virtual Reality and Artificial Intelligence', issuer: 'NPTEL' },
];

/**
 * Easy to update whenever your current focus changes!
 */
export const NOW_ITEMS = [
  {
    tag: 'building',
    text: 'Scaling CryptoSpark AI (Apache Spark on AWS EMR/S3 + XGBoost) and Kubernetes/Groq deployment pipelines.',
  },
  {
    tag: 'learning',
    text: 'Deepening web development, data engineering, cloud-native architecture, and DevOps automation.',
  },
  {
    tag: 'leading',
    text: 'Serving as Joint Secretary at SIESGST ACM Student Chapter (Jul 2026 – Present).',
  },
];
