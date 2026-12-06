export const personalInfo = {
  name: 'Irtaza Nadeem',
  firstName: 'Irtaza',
  lastName: 'Nadeem',
  title: 'Senior Full-Stack Developer',
  tagline: 'Whoever said the sky is the limit didn\'t know about the universe.',
  intro:
    'Your friendly neighborhood Full Stack Developer. I spend my days turning complex business problems into scalable, production-ready systems — from patient portals to e-commerce platforms — using **C#**, **.NET Core**, and modern **JavaScript** frameworks.',
  email: 'irtazashah39@gmail.com',
  phone: '+92 335 9875527',
  location: 'Islamabad, Pakistan',
  linkedin: 'https://www.linkedin.com/in/irtaza-nadeem-12a4b4225/',
  github: 'https://github.com/irtaza173',
  resumeUrl: '/resume.html',
};

export const summary = `Senior Full-Stack Developer with 6 years of experience building, integrating and running web applications for healthcare and e-commerce clients in the USA, Europe and Pakistan. Strong in C# / .NET Core, TypeScript / Node.js, Angular and React, with hands-on cloud delivery on AWS and Azure.`;

export const yearsExperience = 6;

export const aboutSections = [
  `I'm a senior full-stack developer with 6 years of experience building, integrating and running web applications for healthcare and e-commerce clients in the USA, Europe and Pakistan.`,
  `Most of my work sits where the frontend, the API and the cloud meet: C# / .NET Core and TypeScript / Node.js services, Angular and React front ends, and delivery on AWS and Azure with containerized services, event-driven scheduling and CI/CD pipelines with approval gates and automatic rollback.`,
  `Teams bring me in to take dev builds safely to production, to modernize large legacy codebases, and to build secure tooling that other teams can reuse.`,
];

/** Measurable outcomes from recent work, shown in the Highlights section. */
export const highlights = [
  {
    figure: '70+',
    unit: 'repositories',
    title: 'Moved to GitHub with full history',
    text: 'An interactive migration tool (CLI and wizard, shipped as a .exe) with branch protection, automatic secret detection that blocks a repo until it is fixed, and sanitized sample configs.',
    tags: ['Node.js', 'GitHub', 'Secret scanning'],
  },
  {
    figure: '30 → 3',
    unit: 'minutes',
    title: 'Build-time target for a hospital SPA',
    text: 'Leading the move of a large Angular 11 hospital-operations app to an Angular Nx modular architecture, with dead-code removal and security hardening.',
    tags: ['Angular', 'Nx', 'Refactoring'],
  },
  {
    figure: 'dev → prod',
    unit: 'release flow',
    title: 'Safe production releases on AWS',
    text: 'Branching strategy, per-environment config, scripted database setup, a manual approval gate, post-deploy health checks and automatic rollback.',
    tags: ['AWS ECS', 'EventBridge', 'CloudWatch'],
  },
  {
    figure: 'MYIDC',
    unit: 'patient portal in production',
    title: 'Reports and bookings online for patients',
    text: 'Medical-report access, appointment booking and profile management, backed by .NET Core APIs connected to lab and reporting systems.',
    tags: ['.NET Core', 'Angular', 'Auth'],
  },
];

export const skills = {
  backend: {
    title: 'Backend',
    description: 'APIs and services that other systems depend on.',
    technologies: ['C#', '.NET Core', 'ASP.NET MVC / Web API', 'Node.js', 'TypeScript', 'REST APIs', 'Microservices', 'Entity Framework', 'RabbitMQ'],
  },
  frontend: {
    title: 'Frontend',
    description: 'Fast, maintainable single-page apps.',
    technologies: ['Angular', 'Nx monorepos', 'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI', 'Bootstrap'],
  },
  cloud: {
    title: 'Cloud & DevOps',
    description: 'Shipping safely, and knowing when something breaks.',
    technologies: ['AWS ECS', 'ECR', 'EventBridge', 'S3', 'CloudWatch', 'Azure DevOps', 'Docker', 'Kubernetes', 'Helm', 'GitHub Actions', 'Bitbucket'],
  },
  data: {
    title: 'Databases',
    description: 'Data modelled for the queries that matter.',
    technologies: ['SQL Server', 'MySQL', 'MariaDB', 'MongoDB', 'Firebase', 'Supabase', 'Query optimization'],
  },
  security: {
    title: 'Security',
    description: 'Least privilege by default.',
    technologies: ['JWT', 'Role-based authorization', 'Secrets management', 'Secret scanning', 'Least-privilege DB access'],
  },
  tools: {
    title: 'Tools & testing',
    description: 'How the work gets checked and tracked.',
    technologies: ['Git', 'Jira', 'Postman', 'Visual Studio', 'VS Code', 'Jest', 'Jasmine', 'Karma'],
  },
};

export const experience = [
  {
    title: 'Software Engineer (Cloud & Integrations)',
    company: 'Techholden',
    location: 'Remote, U.S. Pacific hours',
    period: 'Oct 2026 – Present',
    highlights: [
      'For a U.S. healthcare client, rebuilt a .NET data-integration pipeline in TypeScript on AWS ECS: it pulls data from a vendor portal and SQL Server, generates PDF reports and delivers them to an outbound document queue on a monthly EventBridge schedule.',
      'Designed the dev → test → prod release flow: branching strategy, per-environment configuration, a scripted database setup stage, manual approval gate, post-deploy health checks and automatic rollback.',
      'Prepared the service for production: CloudWatch alarms and failure alerts, a dedicated least-privilege app database login, credential rotation, and resource tagging and monitoring.',
      'Built an interactive migration tool (CLI + wizard, shipped as a .exe) that moved 70+ repositories from an on-premises Git server to GitHub with full history and branch protection, blocking any repo with secrets until fixed.',
      'Worked with network, DBA and partner teams to resolve cross-account connectivity (transit gateway routing and firewall rules).',
    ],
  },
  {
    title: 'Full-Stack Developer',
    company: 'Islamabad Diagnostic Centre',
    location: 'Islamabad, Pakistan',
    period: 'Feb 2025 – Present',
    highlights: [
      'Develop and maintain the MYIDC Patient Portal: medical-report access, appointment booking and profile management.',
      'Build .NET Core REST APIs that connect portal features with internal, laboratory and reporting systems.',
      'Implement authentication and authorization controls that secure patient-facing features and API resources.',
      'Lead the modernization of a large Angular 11 hospital-operations SPA into an Angular Nx modular architecture, targeting a build-time cut from ~30 min to 2–3 min, with dead-code removal and security hardening.',
      'Troubleshoot production issues, review Entity Framework queries, and support testing, releases and code reviews.',
    ],
  },
  {
    title: 'Full-Stack Developer',
    company: 'Embrace IT',
    location: 'Denmark (Remote)',
    period: 'Mar 2023 – Jan 2025',
    highlights: [
      'Developed Hello Retail commerce features: product browsing, product management, cart and checkout.',
      'Built .NET Core APIs and integrated them with Angular and React front ends.',
      'Applied JWT-based access patterns and managed client–server data flow across features.',
      'Improved frontend rendering, usability and maintainability through issue investigation and refactoring.',
    ],
  },
  {
    title: 'Full-Stack Developer (Contract)',
    company: 'Ultimus',
    location: 'New York City, USA (Remote)',
    period: 'Nov 2023 – Apr 2024',
    highlights: [
      'Built .NET Core microservices and REST endpoints for modular application functionality and service-to-service communication.',
      'Developed responsive React components and integrated third-party services.',
      'Debugged APIs and service issues, and maintained backend and frontend components.',
    ],
  },
  {
    title: 'Back-End Developer',
    company: 'App In Snap',
    location: 'Islamabad, Pakistan',
    period: 'Mar 2021 – Jan 2023',
    highlights: [
      'Developed backend modules and APIs with ASP.NET MVC and .NET Core.',
      'Implemented Entity Framework data access and database operations.',
      'Maintained unit tests and handled ongoing bug fixing.',
    ],
  },
];

export const projects = {
  web: [
    {
      name: 'MyIDC Patient Portal',
      company: 'Islamabad Diagnostic Centre',
      description:
        'A healthcare web application enabling patients to securely access medical reports, book appointments, and manage profiles — improving operational efficiency for clinics.',
      tags: ['.NET Core', 'React.js', 'JWT', 'Entity Framework', 'Azure'],
      color: 'from-emerald-500/20 to-teal-500/20',
      accent: 'text-emerald-400',
    },
    {
      name: 'Hello Retail Commerce App',
      company: 'Embrace IT',
      description:
        'A full-featured e-commerce platform supporting product browsing, shopping cart management, and secure checkout workflows.',
      tags: ['.NET Core', 'React.js', 'Angular', 'REST API', 'JWT'],
      color: 'from-indigo-500/20 to-purple-500/20',
      accent: 'text-indigo-400',
    },
    {
      name: 'Ultimus Enterprise Platform',
      company: 'Ultimus',
      description:
        'Microservices-based enterprise platform with modular REST APIs, third-party integrations, and high-performance React.js frontends.',
      tags: ['.NET Core', 'Microservices', 'React.js', 'Docker', 'Kubernetes'],
      color: 'from-blue-500/20 to-cyan-500/20',
      accent: 'text-blue-400',
    },
  ],
};

/** Personal and open-source projects, each with source code and (where it has a UI) a live demo. */
export const openSource = [
  {
    name: 'QueueLess',
    subtitle: 'Clinic queue & token system',
    description:
      'Digital tokens for clinics: reception, staff counters, a live TV board that calls tokens aloud, and a phone page where patients track their wait. Screens sync live across tabs.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Web Speech API'],
    stack: 'Next.js',
    image: '/projects/queueless.webp',
    live: 'https://irtaza-queueless.vercel.app',
    github: 'https://github.com/irtaza173/Clinic-Queue-System',
    isNew: true,
  },
  {
    name: 'ShipBoard',
    subtitle: 'DevOps pipeline dashboard',
    description:
      'A simulated CI/CD control room for an AWS microservices platform: live pipelines, a production approval gate, environment drift and DORA metrics.',
    tags: ['Angular 22', 'Signals', 'Zoneless', 'SVG charts'],
    stack: 'Angular',
    image: '/projects/shipboard.webp',
    live: 'https://irtaza-shipboard.vercel.app',
    github: 'https://github.com/irtaza173/DevOps-Pipeline-Dashboard',
    isNew: true,
  },
  {
    name: 'Resume Analyzer',
    subtitle: 'ATS-style resume matcher',
    description:
      'Paste a resume and a job post to get a match score, the required skills you are missing, and specific fixes. Reads PDFs in the browser; nothing is uploaded.',
    tags: ['React 19', 'TypeScript', 'pdf.js', 'Vite'],
    stack: 'React',
    image: '/projects/resume.webp',
    live: 'https://irtaza-resume-analyzer.vercel.app',
    github: 'https://github.com/irtaza173/Resume-Analyzer',
    isNew: true,
  },
  {
    name: 'Splitly',
    subtitle: 'Expense splitter PWA',
    description:
      'Split trip and flat expenses equally, by exact amounts or by shares, then settle up in the fewest payments. Installable, works offline, PKR and USD.',
    tags: ['React 19', 'PWA', 'TypeScript', 'Unit tests'],
    stack: 'React',
    image: '/projects/splitly.webp',
    live: 'https://irtaza-splitly.vercel.app',
    github: 'https://github.com/irtaza173/Expense-Splitter-PWA',
    isNew: true,
  },
  {
    name: 'MedSlot API',
    subtitle: 'Appointment booking REST API',
    description:
      'Clinic booking API with JWT roles, a slot engine, double-booking protection down to a filtered unique index, and RFC 7807 errors.',
    tags: ['.NET 10', 'EF Core', 'Clean Architecture', 'JWT'],
    stack: '.NET',
    image: '/projects/medslot.webp',
    github: 'https://github.com/irtaza173/MedSlot-API',
  },
  {
    name: 'ShopFlow',
    subtitle: 'Event-driven microservices',
    description:
      'E-commerce backend where .NET services talk only through RabbitMQ events behind a YARP gateway, with all-or-nothing stock reservation.',
    tags: ['.NET 10', 'RabbitMQ', 'YARP', 'Docker Compose'],
    stack: '.NET',
    image: '/projects/shopflow.webp',
    github: 'https://github.com/irtaza173/ShopFlow-Microservices',
  },
  {
    name: 'TaskFlow',
    subtitle: 'Kanban board',
    description:
      'A fast Kanban board with drag and drop, filters, due-date cues and priority sorting, built on Angular signals and the CDK.',
    tags: ['Angular 22', 'Signals', 'CDK Drag & Drop'],
    stack: 'Angular',
    image: '/projects/taskflow.webp',
    live: 'https://irtaza173.github.io/TaskFlow-Angular/',
    github: 'https://github.com/irtaza173/TaskFlow-Angular',
  },
  {
    name: 'Invoice Creator',
    subtitle: 'PDF invoice generator',
    description:
      'Create, save and export invoices as PDF with a live A4 preview, tax and discounts, 10 currencies and custom branding.',
    tags: ['React 19', 'TypeScript', 'PDF export'],
    stack: 'React',
    image: '/projects/invoice.webp',
    live: 'https://irtaza173.github.io/Invoice-Creator/?demo',
    github: 'https://github.com/irtaza173/Invoice-Creator',
  },
];

export const education = {
  degree: 'Bachelor of Computer Science',
  institution: 'SZABIST University',
  location: 'Islamabad',
  period: '2017 – 2021',
};

export const certifications = [
  {
    title: 'Building an App with .NET Core & React.js',
    issuer: 'Udemy',
  },
  {
    title: 'Building an App with .NET Core & Angular',
    issuer: 'Udemy',
  },
];

export const languages = ['English', 'Urdu'];

export const techStack = [
  'JavaScript',
  'React.js',
  'Angular',
  'C#',
  '.NET Core',
  'Node.js',
  'TypeScript',
  'REST API',
  'RabbitMQ',
  'Express.js',
  'MySQL',
  'MongoDB',
  'Firebase',
  'Entity Framework',
  'TailwindCSS',
  'Material UI',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'Next.js',
  'Vercel',
  'Git',
  'Jest',
  'Postman',
  'CI/CD',
  'Microservices',
];
