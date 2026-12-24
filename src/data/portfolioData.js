export const PROFILE = {
  name: 'Labish Roopani',
  headline: 'Building Intelligent Software for Real-World Problems.',
  roles: [
    'AI & Mobile App Developer',
    'Software Developer',
    'Co-Founder of ClusterCrew',
  ],
  intro:
    'Computer Science student at Sukkur IBA University crafting production-ready AI systems, cross-platform mobile applications, and full-stack software solutions.',
  availability: 'Available for Internships & Freelance Projects',
  email: 'labeshroopani@gmail.com',
  phone: '+92 309 398 9404',
  location: 'Hyderabad, Sindh, Pakistan',
  university: 'Sukkur IBA University',
  githubUsername: 'LabishRoopani',
  githubUrl: 'https://github.com/LabishRoopani',
  linkedinUrl: 'https://www.linkedin.com/in/labish-roopani-09a0a6267/',
  resumeUrl: '/Labish_Roopani_CV.pdf',
  profileImage: '/profile.jpg',
}

export const ABOUT = {
  paragraphs: [
    'I am a Computer Science undergraduate at Sukkur IBA University (Aug 2023 – Present) focused on engineering practical, intelligent software. My journey began with core programming in Java, C++, and Python, and quickly evolved into building end-to-end applications that solve everyday operational and user problems.',
    'On the Artificial Intelligence and Automation front, I specialize in Python-based AI workflows, natural language processing, prompt engineering, and computer vision using OpenCV and MediaPipe. During my AI Development & Automation Internship at iHunar Private Limited, I built automated AI pipelines and integrated intelligent APIs into production workflows.',
    'In mobile and full-stack development, I build cross-platform applications with Flutter, Dart, Firebase, and React, alongside relational and real-time databases like MySQL and PostgreSQL. Beyond client freelancing—where I have delivered 6+ custom applications—I am the Co-Founder of ClusterCrew, a software development initiative dedicated to building scalable digital products for startups and businesses.',
    'My long-term goal is to grow as a Software & AI Engineer, contributing to high-impact teams building intelligent, reliable, and user-centric technology.',
  ],
  highlights: [
    { label: 'Focus', value: 'AI, Mobile & Full-Stack' },
    { label: 'Venture', value: 'Co-Founder, ClusterCrew' },
    { label: 'Education', value: 'BS CS, Sukkur IBA University' },
    { label: 'Location', value: 'Hyderabad, Pakistan' },
  ],
}

export const PROJECTS = [
  {
    id: 'aura',
    title: 'Aura — Mood & Wellness Journal',
    category: 'Mobile App',
    featured: true,
    status: 'Completed',
    thumbnail: '/aura-1.png',
    shortDesc:
      'Mental health and daily mood-tracking mobile application with interactive logging, streaks, and visual well-being analytics.',
    problem:
      'Users looking to build consistent mental wellness habits often abandon journaling apps that feel cluttered or lack actionable visual feedback on mood patterns.',
    solution:
      'Designed and built a calm, intuitive Flutter mobile app with fast daily mood check-ins, customizable journal entries, streak tracking, and clear analytics.',
    contribution:
      'Sole developer responsible for UI/UX design, state management, local database persistence, and analytics visualization.',
    tech: ['Flutter', 'Dart', 'Local DB', 'UI/UX'],
    features: [
      'Interactive daily mood logging and custom notes',
      'Streak tracking to encourage consistent journaling',
      'Visual mood breakdown and insights timeline',
      'Offline-first local database storage',
    ],
    screenshots: ['/aura-1.png', '/aura-2.png', '/aura-3.png', '/aura-4.png', '/aura-5.png'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'smart-door-camera',
    title: 'Smart Door Camera System',
    category: 'Computer Vision',
    featured: true,
    status: 'Completed',
    thumbnail: '/sdc-1.png',
    shortDesc:
      'ML-based facial recognition security system integrated with a Flutter mobile app for real-time monitoring and push notifications.',
    problem:
      'Traditional door cameras record footage passively without distinguishing known visitors from unknown individuals or alerting homeowners in real time.',
    solution:
      'Built an end-to-end computer vision pipeline in Python and OpenCV paired with a Flutter + Firebase mobile client for live alerts and access monitoring.',
    contribution:
      'Architected the facial recognition backend, Firebase real-time synchronization, and the cross-platform Flutter companion app.',
    tech: ['Python', 'OpenCV', 'Machine Learning', 'Flutter', 'Firebase'],
    features: [
      'Real-time facial detection and recognition',
      'Instant push notifications on visitor detection',
      'Flutter mobile dashboard for monitoring',
      'Cloud-synced event logs via Firebase',
    ],
    screenshots: [
      '/sdc-1.png', '/sdc-2.png', '/sdc-3.png', '/sdc-4.png', '/sdc-5.png',
      '/sdc-6.png', '/sdc-7.png', '/sdc-8.png', '/sdc-9.png', '/sdc-10.png',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'ai-excel-agent',
    title: 'AI Excel Agent',
    category: 'AI & Automation',
    featured: true,
    status: 'Completed',
    thumbnail: '/ae-1.png',
    shortDesc:
      'Natural-language AI assistant for managing Excel spreadsheets—supporting dynamic add, update, delete, and search operations.',
    problem:
      'Non-technical users and analysts spend significant time performing repetitive manual edits, lookups, and formatting across large Excel sheets.',
    solution:
      'Created an AI-powered agent that translates plain-English instructions into structured Excel operations, automating data management tasks.',
    contribution:
      'Designed the NLP command parsing logic, Excel integration layer, and mobile/client interface.',
    tech: ['Python', 'AI APIs', 'NLP', 'Excel Integration'],
    features: [
      'Natural language commands for CRUD operations',
      'Automated search and filtering across sheets',
      'Reduced manual spreadsheet handling',
      'Clean conversational interface',
    ],
    screenshots: ['/ae-1.png', '/ae-2.png', '/ae-3.png', '/ae-4.png'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'tailor-management',
    title: 'Tailor Management System',
    category: 'Mobile App',
    featured: false,
    status: 'Completed',
    thumbnail: '/tms-1.png',
    shortDesc:
      'Freelance Flutter + Firebase application for tailoring businesses to manage customer measurements, orders, and delivery schedules.',
    problem:
      'Local tailoring shops relied on paper registers for customer measurements and order tracking, leading to lost records and missed deadlines.',
    solution:
      'Delivered a custom digital management app with structured customer profiles, measurement templates, order status tracking, and cloud sync.',
    contribution:
      'End-to-end freelance delivery: client requirements gathering, UI/UX design, Firebase backend setup, and deployment.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore'],
    features: [
      'Digital customer measurement profiles',
      'Order lifecycle and deadline tracking',
      'Real-time cloud synchronization with Firebase',
      'Fast search by customer name or order ID',
    ],
    screenshots: ['/tms-1.png', '/tms-2.png', '/tms-3.png', '/tms-4.png', '/tms-5.png'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'hand-stress-pro',
    title: 'Hand Stress Pro',
    category: 'Mobile App',
    featured: false,
    status: 'Completed',
    thumbnail: '/hsp-1.png',
    shortDesc:
      'Real-time stress detection mobile application analyzing hand motion and gestures using machine learning with local history tracking.',
    problem:
      'Monitoring physical stress indicators through accessible mobile hardware without specialized wearables remains challenging.',
    solution:
      'Developed a Flutter application integrated with an ML gesture-analysis model to evaluate hand motion patterns and track stress trends over time.',
    contribution:
      'Built the mobile UI, ML model integration, local history storage, and gesture analytics screens.',
    tech: ['Flutter', 'Dart', 'Machine Learning', 'Computer Vision', 'Firebase'],
    features: [
      'Low-latency hand motion and gesture analysis',
      'Local history tracking and trend analytics',
      'Customizable user settings',
      'Clean, accessible mobile interface',
    ],
    screenshots: ['/hsp-1.png', '/hsp-2.png', '/hsp-3.png', '/hsp-4.png'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'ai-sales-agent',
    title: 'AI Sales Agent',
    category: 'AI & Automation',
    featured: false,
    status: 'Completed',
    thumbnail: null,
    shortDesc:
      'AI-powered sales assistant automating customer interactions and repetitive sales queries using NLP-based response handling.',
    problem:
      'Businesses lose leads when customer inquiries go unanswered outside working hours or when teams are overwhelmed by repetitive questions.',
    solution:
      'Implemented an automated Python + AI APIs sales assistant capable of understanding customer intent and delivering context-aware responses.',
    contribution:
      'Designed the prompt architecture, API integration, and automated query-handling pipeline.',
    tech: ['Python', 'AI APIs', 'NLP', 'Automation'],
    features: [
      'Automated handling of repetitive sales inquiries',
      'NLP-driven intent recognition and response generation',
      'Modular Python backend for easy integration',
    ],
    screenshots: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'airpointer',
    title: 'YouTube Gesture Controller — AirPointer',
    category: 'Computer Vision',
    featured: false,
    status: 'Completed',
    thumbnail: null,
    shortDesc:
      'Touchless real-time YouTube media controller powered by OpenCV, MediaPipe, and PyAutoGUI.',
    problem:
      'Controlling media playback from a distance during presentations, cooking, or workouts typically requires a keyboard, mouse, or remote.',
    solution:
      'Built a computer vision controller that tracks hand landmarks via webcam and maps specific gestures to playback, volume, and navigation shortcuts.',
    contribution:
      'Implemented hand-tracking pipeline with MediaPipe and OpenCV and mapped low-latency system controls via PyAutoGUI.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI'],
    features: [
      'Touchless webcam-based hand gesture recognition',
      'Play/pause, volume, and seek controls',
      'Lightweight real-time processing',
    ],
    screenshots: [],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'sloppy-rush',
    title: 'Sloppy Rush — Mobile Game',
    category: 'Game Dev',
    featured: false,
    status: 'Completed',
    thumbnail: null,
    shortDesc:
      'Physics-based mobile arcade game built in Unity and C# featuring custom level design and a complete playable game loop.',
    problem:
      'Creating responsive, satisfying mobile physics gameplay requires tight tuning of frame-rate-independent mechanics and intuitive touch controls.',
    solution:
      'Developed a complete Unity mobile game with physics-based obstacles, progressive levels, and a clean HUD.',
    contribution:
      'Implemented C# gameplay scripts, physics tuning, level design, and UI.',
    tech: ['Unity', 'C#', 'Game Design'],
    features: [
      'Physics-based movement and obstacle mechanics',
      'Complete playable game loop and scoring',
      'Polished mobile UI',
    ],
    screenshots: [],
    githubUrl: null,
    liveUrl: null,
  },
]

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'code',
    skills: ['Python', 'Dart', 'Java', 'C++', 'JavaScript', 'C#'],
  },
  {
    title: 'Artificial Intelligence & ML',
    icon: 'cpu',
    skills: ['OpenCV', 'MediaPipe', 'Prompt Engineering', 'NLP', 'AI API Integration', 'PyAutoGUI'],
  },
  {
    title: 'Mobile Development',
    icon: 'smartphone',
    skills: ['Flutter', 'React Native', 'Android Studio', 'Cross-Platform UI/UX'],
  },
  {
    title: 'Frontend Development',
    icon: 'globe',
    skills: ['React', 'HTML5', 'CSS3', 'Responsive Design', 'Figma'],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    skills: ['Python Scripting', 'REST APIs', 'Firebase Auth & Functions', 'Automation Pipelines'],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: ['Firebase Realtime DB', 'Cloud Firestore', 'MySQL', 'PostgreSQL', 'Local DB'],
  },
  {
    title: 'Cloud & Deployment',
    icon: 'cloud',
    skills: ['Vercel', 'Firebase Hosting', 'GitHub Pages'],
  },
  {
    title: 'Development Tools',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Unity'],
  },
]

export const EXPERIENCE = [
  {
    role: 'Co-Founder & Software Developer',
    company: 'ClusterCrew',
    period: '2025 – Present',
    type: 'Entrepreneurship',
    description:
      'Co-founded ClusterCrew, a collaborative software development venture delivering custom web, mobile, and AI-powered solutions for startups and local businesses.',
    highlights: [
      'Leading technical architecture and client delivery for mobile and full-stack software projects.',
      'Managing end-to-end product lifecycles from discovery and UI/UX design to deployment.',
      'Building scalable, maintainable codebases tailored to real-world business workflows.',
    ],
    tech: ['Flutter', 'React', 'Python', 'Firebase'],
  },
  {
    role: 'AI Development & Automation Intern',
    company: 'iHunar Private Limited',
    period: 'Jul 2026 – Aug 2026',
    type: 'Internship',
    description:
      'Completed a 6-week intensive internship focused on AI development, workflow automation, Python scripting, AI API integration, and prompt engineering.',
    highlights: [
      'Built automated AI workflows and integrated intelligent AI APIs into Python applications.',
      'Applied prompt engineering techniques to optimize system responses and data processing.',
      'Delivered assigned technical tasks with professionalism and strong attention to reliability.',
    ],
    tech: ['Python', 'AI APIs', 'Prompt Engineering', 'Automation'],
  },
  {
    role: 'Freelance Software Engineer',
    company: 'Independent',
    period: '2024 – Present',
    type: 'Freelance',
    description:
      'Providing end-to-end software development services for clients, specializing in cross-platform mobile and full-stack applications.',
    highlights: [
      'Developed and delivered 6+ custom software applications, including Aura and a Tailor Management System.',
      'Designed clean, responsive interfaces and structured database architectures using Firebase and local storage.',
      'Handled system optimization, API integration, and post-launch maintenance.',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'React', 'Python'],
  },
]

export const CLUSTERCREW = {
  name: 'ClusterCrew',
  tagline: 'Engineering Scalable Digital Products for Startups & Businesses',
  description:
    'ClusterCrew is a software development collective I co-founded to bridge the gap between ambitious ideas and production-grade software. We partner with founders, SMEs, and organizations to design, build, and launch reliable mobile apps, web platforms, and AI automation systems.',
  pillars: [
    {
      title: 'Product-First Engineering',
      desc: 'We focus on clean architecture, maintainable code, and intuitive user experiences rather than quick hacks.',
    },
    {
      title: 'AI & Automation Ready',
      desc: 'Integrating modern AI APIs and workflow automation directly into business operations.',
    },
    {
      title: 'End-to-End Delivery',
      desc: 'From Figma wireframes and database schema design to cloud deployment and post-launch support.',
    },
  ],
}

export const SERVICES = [
  {
    icon: 'cpu',
    title: 'AI Solutions & Automation',
    desc: 'Custom Python automation scripts, NLP assistants, computer vision pipelines, and AI API integrations.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile App Development',
    desc: 'Cross-platform iOS and Android applications built with Flutter and React Native with smooth, native-feel UI.',
  },
  {
    icon: 'globe',
    title: 'Full-Stack Web Development',
    desc: 'Modern, responsive, SEO-friendly web applications using React, Vite, and cloud-native backends.',
  },
  {
    icon: 'server',
    title: 'API & Backend Integration',
    desc: 'Reliable REST API integration, third-party service connections, and Firebase cloud architectures.',
  },
  {
    icon: 'database',
    title: 'Database Management',
    desc: 'Structured schema design and optimization across MySQL, PostgreSQL, Firebase Realtime DB, and Firestore.',
  },
  {
    icon: 'layers',
    title: 'Custom Software Development',
    desc: 'Tailored business management tools, dashboards, and operational software built around your exact workflow.',
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Sukkur IBA University',
    period: 'Aug 2023 – Present',
    detail: 'Core coursework in Data Structures, Algorithms, Software Engineering, Databases, and Artificial Intelligence.',
  },
  {
    degree: 'Intermediate (Pre-Engineering)',
    school: 'Shah Abdul Latif Degree College',
    period: '2020 – 2022',
    detail: 'Mathematics, Physics, and Chemistry.',
  },
  {
    degree: 'Matriculation (Science)',
    school: 'The Stepping Stone High School',
    period: '2018 – 2020',
    detail: 'Science & Computer Studies.',
  },
]

export const CERTIFICATIONS = [
  {
    name: 'AI Development & Automation Internship Certificate',
    issuer: 'iHunar Private Limited',
    date: 'Aug 2026',
    image: '/cert-ihunar.png',
    verifyUrl: null,
  },
  {
    name: 'Mastering Deep Learning for Generative AI',
    issuer: 'Udemy',
    date: 'Nov 2025',
    image: '/cert-deep-learning.png',
    verifyUrl: null,
  },
  {
    name: 'Introduction to Neural Network',
    issuer: 'Great Learning Academy',
    date: 'Jun 2024',
    image: '/cert-neural-networks.png',
    verifyUrl: null,
  },
  {
    name: 'Basics of Data Structures and Algorithms',
    issuer: 'Simplilearn',
    date: 'Jun 2024',
    image: '/cert-dsa.png',
    verifyUrl: null,
  },
  {
    name: 'Mobile App Development - Android App Development',
    issuer: 'Simplilearn',
    date: 'Apr 2024',
    image: '/cert-android.png',
    verifyUrl: null,
  },
  {
    name: 'Java Programming for Beginners',
    issuer: 'Simplilearn',
    date: 'Feb 2024',
    image: '/cert-java.png',
    verifyUrl: null,
  },
]

export const FALLBACK_GITHUB_REPOS = [
  {
    name: 'portfolio',
    description: 'Personal developer portfolio built with React and Vite showcasing AI, Mobile, and Full-Stack projects.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/LabishRoopani/portfolio',
  },
]
