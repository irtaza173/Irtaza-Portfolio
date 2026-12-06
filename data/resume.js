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

export const summary = `Full Stack Developer with 5+ years of experience building scalable web applications using C#, .NET Core, ASP.NET MVC, and modern JavaScript frameworks (React.js, Angular). Strong expertise in REST APIs, microservices, and cloud solutions on AWS and Azure. Focused on performance optimization, clean architecture, and delivering high-quality production systems.`;

export const aboutSections = [
  `I am a results-driven Full Stack Software Developer with a strong focus on building reliable, high-performance applications. My career spans healthcare, e-commerce, and enterprise platforms — always with an emphasis on clean architecture and customer satisfaction.`,
  `Possessing solid expertise in C#/.NET ecosystems alongside React.js and Angular, I design and integrate complex software solutions — from JWT-secured REST APIs to microservices deployed on Azure with Docker and Kubernetes.`,
  `I am passionate about architecting software that delivers tangible value. Whether optimizing Entity Framework queries, building modular UI components, or integrating third-party services, I strive for excellence in every layer of the stack.`,
  `Outside of work, I stay current with the latest in cloud-native development and continuously upskill through certifications and hands-on project work.`,
];

export const skills = {
  frontend: {
    title: 'frontend',
    description:
      'I develop responsive, dynamic client-side applications with modern SPA architecture and best practices for performance and maintainability, using technologies like HTML5, CSS3, TailwindCSS, JavaScript, TypeScript, React.js, Angular, Material UI, Bootstrap, and unit testing with Jest and Jasmine.',
    technologies: [
      'React.js',
      'Angular',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'TailwindCSS',
      'Material UI',
      'Bootstrap',
      'Jest',
      'Jasmine',
    ],
  },
  backend: {
    title: 'backend',
    description:
      'I build scalable and maintainable backend applications using C#, .NET Core, ASP.NET MVC, Node.js, and Express.js — designing RESTful APIs, microservices, and event-driven architectures with RabbitMQ and webhooks.',
    technologies: [
      'C#',
      '.NET Core',
      'ASP.NET MVC',
      'Node.js',
      'Express.js',
      'REST API',
      'Microservices',
      'RabbitMQ',
      'Webhooks',
    ],
  },
  database: {
    title: 'database & cloud',
    description:
      'I work with relational and NoSQL databases including MySQL, MariaDB, MongoDB, and Firebase, using Entity Framework as ORM. I deploy and run applications on AWS (Lambda, ECS, S3, SQS) and Microsoft Azure with Docker, Kubernetes, and CI/CD pipelines.',
    technologies: [
      'MySQL',
      'MariaDB',
      'MongoDB',
      'Firebase',
      'Supabase',
      'Entity Framework',
      'AWS',
      'Azure',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
    ],
  },
};

export const experience = [
  {
    title: 'Full Stack Developer',
    company: 'Islamabad Diagnostic Centre',
    location: 'Islamabad',
    period: 'Feb 2025 – Present',
    highlights: [
      'Designed and developed the MYIDC Patient Portal for secure medical report access, appointment booking, and profile management.',
      'Built scalable RESTful APIs using .NET Core supporting high-volume data transactions.',
      'Implemented JWT-based authentication and authorization for sensitive patient data.',
      'Optimized backend performance through query refactoring and improved Entity Framework usage.',
      'Integrated third-party lab systems and reporting services for real-time data synchronization.',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Embrace IT',
    location: 'Denmark',
    period: 'Mar 2023 – Jan 2025',
    highlights: [
      'Developed the Hello Retail Commerce App — a full-stack e-commerce platform with product management, cart, and checkout.',
      'Built scalable backend services using .NET Core and RESTful APIs.',
      'Created modular UI components with React.js and Angular for faster feature development.',
      'Implemented JWT-based authentication for user sessions and protected routes.',
      'Optimized performance by reducing API calls and improving rendering efficiency.',
    ],
  },
  {
    title: 'Full Stack Developer (Remote)',
    company: 'Ultimus',
    location: 'New York City',
    period: 'Nov 2023 – Apr 2024',
    highlights: [
      'Designed scalable microservices architecture using .NET Core for modular, independently deployable services.',
      'Built enterprise-grade RESTful APIs for internal and external client integrations.',
      'Developed responsive UIs with React.js across devices.',
      'Integrated multiple third-party APIs for real-time data exchange.',
      'Optimized API response times and reduced system bottlenecks.',
    ],
  },
  {
    title: 'Back End Developer',
    company: 'App In Snap',
    location: 'Islamabad',
    period: 'Mar 2021 – Jan 2023',
    highlights: [
      'Developed robust backend systems and RESTful APIs using ASP.NET MVC and .NET Core.',
      'Implemented data access layers with Entity Framework for efficient database interactions.',
      'Built scalable modules for authentication, business logic, and data processing.',
      'Wrote and maintained unit tests to increase code reliability.',
      'Debugged and resolved complex production issues.',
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
  institution: 'SZABIST (Shaheed Zulfikar Ali Bhutto Institute of Science and Technology)',
  location: 'Islamabad, Pakistan',
  period: '2017 – 2021',
};

export const certifications = [
  {
    title: 'Building an App with .Net Core & React.js',
    issuer: 'Udemy',
  },
  {
    title: 'Building an App with .Net Core & Angular',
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
