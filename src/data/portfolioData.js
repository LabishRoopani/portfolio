export const PROFILE = {
  name: 'Labish Roopani',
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

export const PROJECTS = [
  {
    id: 'aura',
    title: 'Aura — Mood & Wellness Journal',
    category: 'Mobile App',
    featured: true,
    status: 'Completed',
    thumbnail: '/aura-1.png',
    shortDesc:
      'A private mood journal for recording daily check-ins, adding notes and reviewing patterns over time.',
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
    thumbnail: '/sdc-2.png',
    preview: [7, 9],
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
    preview: [1, 3],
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
    preview: [2, 4],
    shortDesc:
      'I built this app for a tailor to keep customer measurements, orders and delivery dates together.',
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
    preview: [1, 2],
    shortDesc:
      'An experimental app that uses hand movements to estimate stress and shows past sessions on the device.',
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
      'Used Python scripts to automate repetitive processing steps.',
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
