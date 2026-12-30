/**
 * Centralized portfolio data.
 * Replace placeholder URLs, email, dates, and form endpoint below
 * without needing to edit any UI component files.
 */

export const PROFILE = {
  initials: 'VB',
  fullName: 'Veda Bhavishya Gudivaka',
  greeting: "HELLO, I'M",
  tagline: 'Building Technology. Solving Problems. Creating Impact.',
  shortIdentity: 'Technology Enthusiast | Developer | Problem Solver',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  college: 'Shri Vishnu Engineering College for Women',
  cgpa: '9.56',
  heroDescription:
    "I'm a technology enthusiast passionate about building innovative applications, developing intelligent solutions, working with data and exploring emerging technologies. I enjoy turning ideas into practical solutions through creativity, technical knowledge and continuous learning.",
  rotatingRoles: [
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'AI/ML Enthusiast',
    'Data Analytics Enthusiast',
    'Problem Solver',
  ],
  heroVisual: '', // Optional: add '/images/profile.jpg' to replace the default geometric portrait frame
  resumeUrl: '/Veda_Bhavishya_Gudivaka_Resume.pdf',
  resumeFileName: 'Veda_Bhavishya_Gudivaka_Resume.pdf',
  socials: {
    email: 'your.email@example.com', // Placeholder: replace with actual email
    emailIsPlaceholder: true,
    linkedin: 'https://www.linkedin.com/in/your-profile', // Placeholder
    linkedinIsPlaceholder: true,
    github: 'https://github.com/your-username', // Placeholder
    githubIsPlaceholder: true,
  },
  /**
   * Real form submission endpoint (e.g. Formspree or Web3Forms).
   * Set VITE_CONTACT_FORM_ENDPOINT in a `.env` file or paste your endpoint URL here.
   * Example (Formspree): 'https://formspree.io/f/xxxxxxxx'
   * Example (Web3Forms): 'https://api.web3forms.com/submit'
   * Note: Submissions are NEVER simulated — if left empty, the form clearly
   * reports that the endpoint needs configuration and offers a direct mailto link.
   */
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  heading: 'Get to Know Me',
  subtitle: 'A little about my journey, interests and aspirations.',
  paragraphs: [
    "I'm currently pursuing my B.Tech in Artificial Intelligence and Machine Learning at Shri Vishnu Engineering College for Women, maintaining a CGPA of 9.56.",
    "I'm passionate about exploring different areas of technology, including software development, full-stack development, data analytics and artificial intelligence.",
    "Through academic projects and internship experiences, I've gained practical exposure to developing web applications, working with databases, implementing machine learning solutions and solving technical problems.",
    "I enjoy learning new technologies, experimenting with ideas and building solutions that address real-world challenges.",
    "I'm currently exploring opportunities across different technology domains where I can apply my skills, learn from experienced professionals and grow as a technology professional.",
  ],
  highlights: [
    {
      title: 'Problem Solving',
      description:
        'Approaching challenges methodically with strong CS fundamentals, clean logic, and structured debugging.',
      icon: 'Lightbulb',
    },
    {
      title: 'Continuous Learning',
      description:
        'Actively exploring new frameworks, AI workflows, and analytical tools through hands-on experimentation.',
      icon: 'BookOpen',
    },
    {
      title: 'Technical Adaptability',
      description:
        'Comfortable moving across frontend interfaces, backend APIs, databases, ML pipelines, and data analysis.',
      icon: 'Layers',
    },
    {
      title: 'Building Real-World Solutions',
      description:
        'Translating ideas into practical, maintainable applications designed to address genuine problems.',
      icon: 'Rocket',
    },
  ],
  snapshotStats: [
    { label: 'B.Tech CGPA', value: '9.56' },
    { label: 'Internships', value: '04' },
    { label: 'Featured Projects', value: '04' },
    { label: 'Certifications', value: '05' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    accent: 'violet',
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    accent: 'blue',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    accent: 'lavender',
    skills: ['Node.js', 'Flask', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database Technologies',
    icon: 'Database',
    accent: 'blue',
    skills: ['SQL', 'SQLite'],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    icon: 'Brain',
    accent: 'violet',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'SciPy',
      'Scikit-learn',
      'YOLOv8',
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    icon: 'BarChart3',
    accent: 'lavender',
    skills: [
      'SQL',
      'Advanced Excel',
      'Power BI',
      'Data Visualization',
      'Data Analysis',
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    icon: 'Cpu',
    accent: 'violet',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Problem Solving',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    accent: 'blue',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const EXPERIENCES = [
  {
    id: 'ananya-hi-solutions',
    position: 'Full Stack Development Intern',
    organization: 'Ananya Hi Solutions',
    orgInitials: 'AH',
    duration: 'Duration: Add dates',
    durationIsPlaceholder: true,
    type: 'Internship',
    summary:
      'Gained practical experience in full-stack web development and application development.',
    responsibilities: [
      'Gained practical experience in full-stack web development and application development.',
    ],
    technologies: ['Full Stack Development', 'Web Applications'],
  },
  {
    id: 'infosys-springboard',
    position: 'AI/ML Intern',
    organization: 'Infosys Springboard',
    orgInitials: 'IS',
    duration: 'Duration: Add dates',
    durationIsPlaceholder: true,
    type: 'Internship',
    summary:
      'Worked with machine learning concepts and ML pipelines, gaining exposure to practical AI/ML workflows.',
    responsibilities: [
      'Worked with machine learning concepts and ML pipelines, gaining exposure to practical AI/ML workflows.',
    ],
    technologies: ['Machine Learning', 'ML Pipelines', 'AI/ML Workflows'],
  },
  {
    id: 'startup-fullstack',
    position: 'Full Stack Developer Intern',
    organization: 'Startup',
    orgInitials: 'ST',
    duration: 'Duration: Add dates',
    durationIsPlaceholder: true,
    type: 'Internship',
    summary:
      'Contributed to building reusable e-commerce storefront solutions and testing end-to-end flows.',
    responsibilities: [
      'Developed reusable e-commerce website solutions.',
      'Built client-side interfaces and administrative panels.',
      'Worked on payment integration testing using a dummy PhonePe integration.',
      'Gained experience in full-stack application development.',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Admin Panels', 'PhonePe Sandbox'],
  },
  {
    id: 'aptpath-java',
    position: 'Java Intern',
    organization: 'AptPath',
    orgInitials: 'AP',
    duration: 'Duration: Add dates',
    durationIsPlaceholder: true,
    type: 'Internship',
    summary:
      'Applied core Java programming concepts while contributing to the RouteMax project.',
    responsibilities: [
      'Worked on Java development.',
      'Gained practical programming experience.',
      'Worked on the RouteMax project.',
    ],
    technologies: ['Java', 'RouteMax'],
  },
];

export const PROJECT_FILTERS = [
  'All Projects',
  'Web Development',
  'AI & Machine Learning',
  'Data & Analytics',
];

export const PROJECTS = [
  {
    id: 'cardiovision',
    title: 'CardioVision – Contactless Cardiovascular Monitoring Using RGB Video',
    shortTitle: 'CardioVision',
    primaryCategory: 'AI & Machine Learning',
    categories: ['AI & Machine Learning'],
    visualType: 'cardiovision',
    image: '', // Optional: add '/images/cardiovision.png' when screenshot is available
    shortDescription:
      'A contactless cardiovascular monitoring system that explores heart rate and blood pressure estimation using facial video and remote photoplethysmography (rPPG).',
    technologies: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'SciPy',
      'Scikit-learn',
    ],
    githubUrl: '', // Placeholder: add repository URL
    liveUrl: '', // Placeholder: add live demo URL
    overview:
      'CardioVision explores non-invasive estimation of cardiovascular indicators—specifically heart rate and blood pressure—directly from standard RGB facial video using remote photoplethysmography (rPPG) techniques.',
    problemStatement:
      'Conventional cardiovascular monitoring typically requires physical contact sensors or dedicated medical hardware, which limits convenience for quick, everyday, or remote screening scenarios.',
    proposedSolution:
      'Using computer vision to track facial regions of interest and signal processing to extract subtle RGB color variations caused by blood flow, the system models cardiovascular signals and explores heart rate and blood pressure estimation without physical sensors.',
    keyFeatures: [
      'Facial region-of-interest detection and tracking using MediaPipe and OpenCV.',
      'Extraction of temporal RGB signals for remote photoplethysmography (rPPG) analysis.',
      'Signal filtering and numerical processing implemented with NumPy and SciPy.',
      'Machine learning modeling pipeline built with Scikit-learn to explore heart rate and blood pressure estimation.',
    ],
    contributions: [
      'Designed and implemented the video processing and facial ROI extraction workflow.',
      'Applied signal processing techniques to prepare rPPG waveforms for downstream analysis.',
      'Built and experimented with Scikit-learn modeling pipelines for estimation tasks.',
    ],
    challenges: [
      'Reducing noise in extracted optical signals caused by subtle head motion and varying lighting conditions.',
      'Structuring a clean preprocessing pipeline suitable for physiological time-series signals.',
    ],
    screenshots: [
      {
        visualType: 'cardiovision',
        caption: 'CardioVision visual preview — facial ROI tracking & rPPG waveform analysis',
      },
    ],
  },
  {
    id: 'multi-tenant-ecommerce',
    title: 'Multi-Tenant E-Commerce Platform',
    shortTitle: 'Multi-Tenant E-Commerce Platform',
    primaryCategory: 'Web Development',
    categories: ['Web Development'],
    visualType: 'ecommerce',
    image: '', // Optional: add '/images/ecommerce.png' when screenshot is available
    shortDescription:
      'A configurable e-commerce platform that generates independent storefronts for different clients, featuring separate databases, dedicated admin panels and reusable website components.',
    technologies: ['React', 'Next.js', 'Node.js', 'Drizzle ORM', 'SQLite'],
    githubUrl: '', // Placeholder: add repository URL
    liveUrl: '', // Placeholder: add live demo URL
    overview:
      'A full-stack multi-tenant e-commerce architecture designed to spin up independent, configurable online storefronts for different clients while maximizing code reuse across the platform.',
    problemStatement:
      'Building separate custom e-commerce websites from scratch for each client leads to duplicated engineering effort, inconsistent tooling, and difficult maintenance across isolated codebases.',
    proposedSolution:
      'A configurable platform built with reusable frontend components, client-specific admin panels, and isolated SQLite databases managed through Drizzle ORM—enabling independent storefront deployments from a unified system.',
    keyFeatures: [
      'Configurable generation of independent storefronts for multiple clients.',
      'Dedicated per-client databases managed with Drizzle ORM and SQLite.',
      'Reusable React and Next.js UI components for consistent, fast storefront assembly.',
      'Client-facing storefronts paired with dedicated administrative management panels.',
    ],
    contributions: [
      'Developed reusable frontend components and storefront interfaces using React and Next.js.',
      'Built administrative panel workflows and connected client interfaces with backend services.',
      'Worked on structured database separation using Drizzle ORM and SQLite.',
    ],
    challenges: [
      'Keeping shared components flexible enough to support distinct client configurations without over-complicating props or state.',
      'Maintaining clean isolation between separate client databases and corresponding admin panels.',
    ],
    screenshots: [
      {
        visualType: 'ecommerce',
        caption: 'Multi-tenant architecture preview — independent storefronts & isolated SQLite databases',
      },
    ],
  },
  {
    id: 'eyespy',
    title: 'EyeSpy',
    shortTitle: 'EyeSpy',
    primaryCategory: 'AI & Machine Learning',
    categories: ['AI & Machine Learning'],
    visualType: 'eyespy',
    image: '', // Optional: add '/images/eyespy.png' when screenshot is available
    shortDescription:
      'A computer vision-based eye monitoring application that detects and analyzes eye regions using YOLOv8, MediaPipe and OpenCV.',
    technologies: ['Python', 'YOLOv8', 'MediaPipe', 'OpenCV'],
    githubUrl: '', // Placeholder: add repository URL
    liveUrl: '', // Placeholder: add live demo URL
    overview:
      'EyeSpy is a computer vision application focused on detecting and analyzing eye regions from visual input by combining object detection, facial landmark tracking, and image processing.',
    problemStatement:
      'Reliable eye-region localization and analysis can be challenging under varied framing, head orientation, or real-time video conditions when relying on a single brittle heuristic.',
    proposedSolution:
      'Combine YOLOv8 detection with MediaPipe landmark analysis and OpenCV processing utilities to accurately isolate eye regions and support focused visual monitoring.',
    keyFeatures: [
      'Eye region detection powered by YOLOv8.',
      'Facial and ocular landmark tracking integrated with MediaPipe.',
      'Video capture, preprocessing, and frame handling with OpenCV.',
      'Modular Python pipeline for straightforward experimentation and inspection.',
    ],
    contributions: [
      'Integrated YOLOv8, MediaPipe, and OpenCV into a cohesive eye-monitoring workflow.',
      'Handled frame processing and eye-region isolation logic in Python.',
    ],
    challenges: [
      'Coordinating detection bounding boxes from YOLOv8 with landmark coordinates from MediaPipe.',
      'Ensuring smooth processing of visual frames during analysis.',
    ],
    screenshots: [
      {
        visualType: 'eyespy',
        caption: 'EyeSpy visual preview — YOLOv8 bounding box & ocular landmark mesh',
      },
    ],
  },
  {
    id: 'prognosai',
    title: 'PrognosAI',
    shortTitle: 'PrognosAI',
    primaryCategory: 'AI & Machine Learning',
    categories: ['AI & Machine Learning', 'Data & Analytics'],
    visualType: 'prognosai',
    image: '', // Optional: add '/images/prognosai.png' when screenshot is available
    shortDescription:
      'A predictive maintenance application that estimates the Remaining Useful Life of industrial engines using NASA CMAPSS data and a BiLSTM-based machine learning model.',
    technologies: ['Python', 'BiLSTM', 'Machine Learning', 'Streamlit'],
    githubUrl: '', // Placeholder: add repository URL
    liveUrl: '', // Placeholder: add live demo URL
    overview:
      'PrognosAI applies sequence-based deep learning to the NASA CMAPSS dataset to estimate the Remaining Useful Life (RUL) of industrial engines and presents predictions through an interactive Streamlit interface.',
    problemStatement:
      'Unplanned industrial equipment failures cause costly downtime, while overly conservative scheduled maintenance replaces components before the end of their useful life.',
    proposedSolution:
      'Train a Bidirectional LSTM (BiLSTM) model on historical multivariate engine sensor sequences from the NASA CMAPSS dataset to estimate Remaining Useful Life and surface insights via a web interface.',
    keyFeatures: [
      'Uses the NASA CMAPSS turbofan engine degradation dataset.',
      'BiLSTM-based sequence modeling for Remaining Useful Life (RUL) estimation.',
      'Interactive Streamlit application for exploring predictions and engine inputs.',
      'Data-driven predictive maintenance workflow combining ML and time-series analysis.',
    ],
    contributions: [
      'Prepared and structured NASA CMAPSS sensor sequences for BiLSTM modeling.',
      'Developed the predictive maintenance application interface using Streamlit.',
    ],
    challenges: [
      'Modeling temporal degradation patterns across multivariate sensor sequences.',
      'Bridging the trained BiLSTM pipeline cleanly with an interactive Streamlit frontend.',
    ],
    screenshots: [
      {
        visualType: 'prognosai',
        caption: 'PrognosAI visual preview — turbine sensor sequences & BiLSTM RUL curve',
      },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech – Artificial Intelligence and Machine Learning',
    institution: 'Shri Vishnu Engineering College for Women',
    scoreLabel: 'CGPA',
    score: '9.56',
    period: 'Currently Pursuing',
    highlight: 'Undergraduate Engineering',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate',
    institution: 'Bhashyam Junior College',
    scoreLabel: 'Percentage',
    score: '98.7%',
    period: 'Completed',
    highlight: 'Higher Secondary Education',
  },
  {
    id: 'secondary',
    degree: 'Secondary Education',
    institution: 'Class 10',
    scoreLabel: 'Marks',
    score: '598',
    period: 'Completed',
    highlight: 'Secondary School',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-se',
    title: 'Software Engineering',
    issuer: 'NPTEL',
    issuerShort: 'NP',
    date: 'Add completion date',
    dateIsPlaceholder: true,
    certificateUrl: '', // Placeholder
    category: 'Core CS',
  },
  {
    id: 'infosys-internship',
    title: 'Infosys Springboard Internship',
    issuer: 'Infosys Springboard',
    issuerShort: 'IS',
    date: 'Add completion date',
    dateIsPlaceholder: true,
    certificateUrl: '', // Placeholder
    category: 'Internship',
  },
  {
    id: 'infosys-aiml',
    title: 'Infosys Springboard AI/ML Internship',
    issuer: 'Infosys Springboard',
    issuerShort: 'AI',
    date: 'Add completion date',
    dateIsPlaceholder: true,
    certificateUrl: '', // Placeholder
    category: 'AI & ML',
  },
  {
    id: 'skill-nation-excel',
    title: 'Advanced Excel',
    issuer: 'Skill Nation',
    issuerShort: 'SN',
    date: 'Add completion date',
    dateIsPlaceholder: true,
    certificateUrl: '', // Placeholder
    category: 'Data Analytics',
  },
  {
    id: 'skill-nation-powerbi',
    title: 'Power BI',
    issuer: 'Skill Nation',
    issuerShort: 'PB',
    date: 'Add completion date',
    dateIsPlaceholder: true,
    certificateUrl: '', // Placeholder
    category: 'Data Analytics',
  },
];
