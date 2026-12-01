module.exports = {
  meta: {
    title: 'Abhirup Dutta – Software Engineer',
    description:
      'Portfolio of Abhirup Dutta – CS undergraduate specializing in full-stack web development with JavaScript, Node.js and SQL.',
    resumeTitle: 'Abhirup Dutta - Software Engineer Resume',
  },
  nav: {
    logoPrefix: '<',
    logoHighlight: 'AD',
    logoSuffix: ' />',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Education', href: '#education' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    eyebrow: 'Available for opportunities',
    firstName: 'Abhirup',
    lastName: 'Dutta',
    roleHighlight: 'Full‑Stack Developer',
    roleSuffix: '& CS Undergraduate',
    bio: 'Detail‑oriented Computer Science undergraduate with a strong foundation in data structures, algorithms, and full‑stack web development. I build production-grade applications using JavaScript, Node.js, and SQL — shipping real products that solve real problems.',
    resumeUrl: '/resume',
    photoUrl: '/images/photo.jpg',
    photoAlt: 'Abhirup Dutta',
    initials: 'AD',
    stats: [
      { value: '2', suffix: '+', label: 'Projects' },
      { value: '5', suffix: '+', label: 'Technologies' },
      { value: '100k', suffix: '+', label: 'Records Handled' },
    ],
  },
  skills: {
    label: 'What I work with',
    heading: 'Technical Skills',
    subheading: 'Technologies and tools I use to build robust, scalable software.',
    categories: [
      {
        title: '// Languages',
        items: ['JavaScript', 'Java', 'SQL', 'C'],
      },
      {
        title: '// Frameworks & Libraries',
        items: [
          'Node.js',
          'Express.js',
          'Prisma ORM',
          'Mongoose',
          'Bootstrap',
          'EJS',
          'Leaflet.js',
        ],
      },
      {
        title: '// Databases',
        items: ['PostgreSQL', 'MongoDB', 'Neon Serverless'],
      },
      {
        title: '// Tools & Cloud',
        items: ['Git', 'Docker', 'AWS', 'GitHub Actions', 'CI/CD', 'Render', 'JWT'],
      },
    ],
  },
  projects: {
    label: "What I've built",
    heading: 'Projects',
    subheading: 'End-to-end applications built with production-grade architecture.',
    items: [
      {
        icon: '🏕️',
        title: 'CampVista',
        subtitle: 'Full-Stack Campground Booking & Review Platform',
        description:
          'A full-stack campground booking and review platform connecting outdoor enthusiasts with unique camping spots across 12 regions.',
        bullets: [
          'Responsive UI with Bootstrap 5 & Leaflet.js interactive maps across 12 regions',
          'RESTful backend on Neon Serverless PostgreSQL handling >100,000 stored records',
          'Secure auth via Clerk + QR-code payment flow — 20 % booking uplift in testing',
          'Automated CI/CD on Render — daily builds, 99 % uptime',
        ],
        stack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'EJS', 'Leaflet.js', 'Clerk'],
        liveUrl: 'https://camp-vista.onrender.com/',
        githubUrl: 'https://github.com/duttaabhirupdev10/Camp_Vista',
      },
      {
        icon: '🍔',
        title: 'Restaurant Food App',
        subtitle: 'Production-Grade RESTful Backend API',
        description:
          'A production-grade RESTful backend API for restaurant management — handling menus, orders, users, and role-based access control.',
        bullets: [
          '20+ REST endpoints across 5 modules: auth, users, restaurants, food, orders',
          'Role-based access control (Admin / User) with JWT & Bcryptjs password hashing',
          'Normalized MongoDB schema via Mongoose — 5 data models, full CRUD',
          'Morgan HTTP logging + modular middleware for observability',
        ],
        stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Bcryptjs'],
        liveUrl: null,
        githubUrl: 'https://github.com/duttaabhirupdev10/Restaurant_FoodApp',
      },
    ],
  },
  education: {
    label: 'Academic background',
    heading: 'Education',
    items: [
      {
        icon: '🎓',
        degree: 'Bachelor of Science in Computer Science',
        school: 'Maulana Abul Kalam Azad University of Technology',
        shortSchool: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
        year: 'Expected 2028',
      },
    ],
  },
  contact: {
    label: 'Get in touch',
    heading: 'Contact',
    subheading:
      "Open to internships, collaborations, and entry-level opportunities. Let's connect.",
    items: [
      {
        type: 'email',
        label: 'Email',
        value: 'abhirupd262@gmail.com',
        href: 'mailto:abhirupd262@gmail.com',
        external: false,
      },
      {
        type: 'phone',
        label: 'Phone',
        value: '+91 70478 08148',
        href: 'tel:+917047808148',
        external: false,
      },
      {
        type: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/abhirupdutta10',
        href: 'https://www.linkedin.com/in/abhirupdutta10/',
        external: true,
      },
      {
        type: 'github',
        label: 'GitHub',
        value: 'github.com/duttaabhirupdev10',
        href: 'https://github.com/duttaabhirupdev10',
        external: true,
      },
    ],
  },
  resume: {
    phoneDisplay: '(+91) 7047808148',
    skills: [
      {
        category: 'Languages:',
        list: 'JavaScript (ES6+), Java, SQL, C, HTML5, CSS3',
      },
      {
        category: 'Frameworks & Libraries:',
        list: 'Node.js, Express.js, EJS, Bootstrap 5, Leaflet.js',
      },
      {
        category: 'Databases & ORMs:',
        list: 'PostgreSQL (Neon Serverless), MongoDB, Prisma ORM',
      },
      {
        category: 'Developer Tools & Cloud:',
        list: 'Git, GitHub, Clerk Auth, S3-Compatible Storage, Render Cloud Deployment',
      },
      {
        category: 'Core Concepts:',
        list: 'RESTful APIs, MVC Architecture, Database Schema Design, Responsive Web Design',
      },
    ],
    campVistaDetails: {
      techStack:
        'Node.js, Express.js, EJS, Bootstrap 5, Neon PostgreSQL, Prisma ORM, Clerk, Leaflet.js, Render',
      bullets: [
        'Architected and developed a full-stack campground discovery and booking application featuring end-to-end listing management, interactive reviews, and rating workflows.',
        'Engineered database operations using <strong>Prisma ORM</strong> with <strong>Neon Serverless PostgreSQL</strong>, establishing normalized relational schemas and reducing database read latency.',
        'Integrated <strong>Clerk Authentication</strong> for secure role-based session handling, user identity management, and protected campground management routes.',
        'Incorporated <strong>Leaflet.js</strong> to render dynamic geographic maps, enabling coordinate-based campground discovery and location visualization.',
        'Implemented property monetization workflows allowing hosts to list campsites and accept payments directly via customized QR codes.',
        'Integrated S3-compatible cloud object storage for reliable multi-image uploads and configured continuous automated deployments via Render.',
      ],
    },
    competencies: [
      {
        title: 'Backend & API Architecture:',
        detail:
          'Proficient in designing scalable RESTful endpoints, custom middleware chains, error-handling mechanisms, and MVC architectures using Node.js and Express.',
      },
      {
        title: 'Database Modeling:',
        detail:
          'Hands-on experience writing complex SQL queries, migrations, and relationship schemas across relational (PostgreSQL) and NoSQL (MongoDB) databases.',
      },
      {
        title: 'Version Control & Collaboration:',
        detail:
          'Experienced in Git workflows (branching, merging, pull requests) and automated web service deployments.',
      },
    ],
  },
};
