export type AccentColor = 'cyan' | 'violet'

export type SocialIconKey = 'github' | 'linkedin' | 'twitter' | 'mail' | 'globe'

export interface NavLink {
  label: string
  href: string
}

export interface StatItem {
  value: string
  label: string
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  year: string
  summary: string
  tags: string[]
  metric: string
  liveUrl?: string
  repoUrl?: string
  accent: AccentColor
  featured?: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  location: string
  summary: string
  highlights: string[]
  accent: AccentColor
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  accent: AccentColor
  items: string[]
}

export interface SocialLink {
  label: string
  handle: string
  href: string
  icon: SocialIconKey
}

export interface PortfolioContent {
  meta: {
    title: string
    description: string
    brandMark: string
    brandName: string
  }
  navigation: {
    links: NavLink[]
    ctaLabel: string
    ctaHref: string
  }
  hero: {
    availabilityBadge: string
    greeting: string
    name: string
    role: string
    roles: string[]
    headlinePrefix: string
    headlineHighlight: string
    description: string
    primaryCta: {
      label: string
      href: string
    }
    secondaryCta: {
      label: string
      href: string
      downloadName?: string
    }
    scrollHint: string
    stats: StatItem[]
  }
  about: {
    eyebrow: string
    displayName: string
    heading: string
    bio: string
    cardTitle: string
    cardSubtitle: string
    quickStats: {
      value: string
      label: string
      accent: AccentColor
    }[]
    education: {
      degree: string
      institution: string
      period: string
      score: string
    }[]
  }
  projects: {
    eyebrow: string
    heading: string
    subheading: string
    filterAllLabel: string
    liveLabel: string
    repoLabel: string
    items: ProjectItem[]
  }
  experience: {
    eyebrow: string
    heading: string
    subheading: string
    items: ExperienceItem[]
  }
  skills: {
    eyebrow: string
    heading: string
    subheading: string
    groups: SkillGroup[]
  }
  contact: {
    eyebrow: string
    heading: string
    subheading: string
    email: string
    location: string
    responseTime: string
    copyEmailLabel: string
    copiedEmailLabel: string
    form: {
      nameLabel: string
      namePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      messageLabel: string
      messagePlaceholder: string
      submitLabel: string
      successTitle: string
      successMessage: string
      resetLabel: string
    }
    socials: SocialLink[]
  }
  footer: {
    copyright: string
    tagline: string
    backToTopLabel: string
  }
}

/**
 * Single source of truth for all portfolio text and links.
 * Edit values below to customize the entire site from one place.
 */
export const content: PortfolioContent = {
  meta: {
    title: 'S. Vidya Sagar — Full Stack Developer & AI Voice Engineer',
    description:
      'M.Sc Computer Science student building responsive web apps and AI-powered tools.',
    brandMark: 'VS',
    brandName: 'vidya.sagar',
  },

  navigation: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Let’s Talk',
    ctaHref: '#contact',
  },

  hero: {
    availabilityBadge: 'Open to Internships & Full Stack / AI Roles',
    greeting: 'Hello, I’m',
    name: 'S. Vidya Sagar',
    role: 'Full Stack Developer & AI Voice Engineer',
    roles: [
      'Full Stack Developer',
      'AI Voice Engineer',
      'Tamil-first TTS Builder',
    ],
    headlinePrefix: 'Building web apps &',
    headlineHighlight: 'AI voice tools.',
    description:
      'M.Sc Computer Science student building responsive web apps and AI-powered tools—from full-stack MERN and SQL platforms to bilingual Tamil + English real-time speech systems.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download Resume',
      href: '/resume.pdf',
      downloadName: 'S_Vidya_Sagar_Resume.pdf',
    },
    scrollHint: 'Scroll to explore',
    stats: [
      { value: '5+', label: 'Featured Builds' },
      { value: '2', label: 'Edunet Internships' },
      { value: '8.0', label: 'M.Sc CGPA' },
    ],
  },

  about: {
    eyebrow: '01 / About',
    displayName: 'S. Vidya Sagar',
    heading: 'Full Stack Developer & AI Voice Engineer',
    bio: 'M.Sc Computer Science student building responsive web apps and AI-powered tools—from full-stack MERN and SQL platforms to bilingual Tamil-first real-time speech systems.',
    cardTitle: 'Snapshot',
    cardSubtitle: 'Builder Telemetry',
    quickStats: [
      { value: 'M.Sc CS', label: 'DG Vaishnav College', accent: 'cyan' },
      { value: '2 internships', label: 'Edunet Foundation', accent: 'violet' },
      { value: '5+ projects', label: 'Full Stack & AI', accent: 'cyan' },
      { value: 'Chennai', label: 'Tamil Nadu, India', accent: 'violet' },
    ],
    education: [
      {
        degree: 'M.Sc Computer Science',
        institution: 'DG Vaishnav College',
        period: '2025 – 2027',
        score: 'CGPA 8.0',
      },
      {
        degree: 'B.Sc Computer Science',
        institution: 'Ramakrishna Mission Vivekananda College',
        period: '2022 – 2025',
        score: 'CGPA 7.6',
      },
    ],
  },

  projects: {
    eyebrow: '02 / Selected Work',
    heading: 'Featured projects',
    subheading:
      'Full-stack web applications, interactive React tools, and multilingual AI voice systems.',
    filterAllLabel: 'All',
    liveLabel: 'Live Demo',
    repoLabel: 'GitHub',
    items: [
      {
        id: 'dream-fitness-ai-voice-coach',
        title: 'Dream Fitness AI Voice Coach',
        category: 'AI & Voice',
        year: '2026',
        summary:
          'Bilingual Tamil + English AI fitness voice coach combining Whisper transcription with Indic Parler-TTS synthesis, deployed across PyTorch, Gradio, Hugging Face Spaces, and a React + Vite frontend.',
        tags: [
          'Indic Parler-TTS',
          'Whisper',
          'PyTorch',
          'Gradio',
          'HF Spaces',
          'React + Vite',
        ],
        metric: 'Bilingual Tamil + English TTS',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'cyan',
        featured: true,
      },
      {
        id: 'dakini-ai',
        title: 'Dakini AI',
        category: 'AI & Voice',
        year: '2026',
        summary:
          'India-focused voice agent platform engineered for low-latency, Tamil-first real-time text-to-speech conversations and regional accessibility.',
        tags: ['Voice Agents', 'Tamil-First TTS', 'Real-Time AI', 'Python'],
        metric: 'Tamil-first real-time TTS',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'violet',
        featured: true,
      },
      {
        id: 'facemask-ai',
        title: 'FaceMask.ai',
        category: 'Frontend / AI UI',
        year: '2025',
        summary:
          'Interactive React image editing workflow designed for streamlined visual masking, previewing, and responsive browser-side editing.',
        tags: ['React', 'JavaScript', 'CSS', 'Image Workflow'],
        metric: 'Interactive React workflow',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'cyan',
      },
      {
        id: 'turf-booking-site',
        title: 'Turf Booking Site',
        category: 'Full Stack Web',
        year: '2025',
        summary:
          'End-to-end sports turf reservation web application featuring slot availability checks, booking management, and a relational database backend.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Express', 'SQL'],
        metric: 'Express + SQL booking engine',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'violet',
      },
      {
        id: 'notepad-mern',
        title: 'Notepad',
        category: 'Full Stack Web',
        year: '2024',
        summary:
          'Full-stack MERN CRUD notes application enabling users to create, organize, update, and delete notes via RESTful APIs.',
        tags: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
        metric: 'Full MERN CRUD architecture',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'cyan',
      },
    ],
  },

  experience: {
    eyebrow: '03 / Experience',
    heading: 'Internships & hands-on engineering',
    subheading:
      'Building cloud-backed AI assistants and full-stack web deliverables through industry internships.',
    items: [
      {
        id: 'edunet-emerging-tech-2026',
        role: 'Emerging Technologies Intern',
        company: 'Edunet Foundation',
        period: 'Aug – Sep 2026',
        location: 'IBM Cloud / Remote',
        summary:
          'Explored and applied Agentic AI, Cybersecurity, and Quantum Computing concepts on IBM Cloud while shipping an applied retrieval-augmented product.',
        highlights: [
          'Built EduSimply, a RAG-based educational assistant designed to surface accurate study answers from structured learning material.',
          'Worked with Agentic AI workflows, Cybersecurity fundamentals, and Quantum Computing tooling on IBM Cloud.',
        ],
        accent: 'cyan',
      },
      {
        id: 'edunet-web-dev-2025',
        role: 'Web Developer Intern',
        company: 'Edunet Foundation',
        period: 'Aug – Sep 2025',
        location: 'Remote',
        summary:
          'Designed and built responsive web interfaces and frontend workflows following modern HTML, CSS, JavaScript, and React practices.',
        highlights: [
          'Developed clean, mobile-friendly layouts and interactive UI components tested across screen sizes.',
          'Collaborated using Git and GitHub version control workflows to deliver milestone-based web builds.',
        ],
        accent: 'violet',
      },
    ],
  },

  skills: {
    eyebrow: '04 / Capabilities',
    heading: 'Technical skills & stack',
    subheading:
      'Core languages, web frameworks, databases, and developer tools I use to ship projects.',
    groups: [
      {
        id: 'frontend-ui',
        title: 'Frontend & Languages',
        description:
          'Building responsive user interfaces, interactive components, and AI scripting pipelines.',
        accent: 'cyan',
        items: ['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'Bootstrap'],
      },
      {
        id: 'backend-databases',
        title: 'Backend & Databases',
        description:
          'Designing RESTful services, server logic, and structured or document data models.',
        accent: 'violet',
        items: ['Node', 'Express', 'REST APIs', 'SQL', 'MongoDB'],
      },
      {
        id: 'tools-workflow',
        title: 'Developer Tools',
        description:
          'Version control, API verification, and collaborative software delivery.',
        accent: 'cyan',
        items: ['Git', 'GitHub', 'Postman'],
      },
    ],
  },

  contact: {
    eyebrow: '05 / Contact',
    heading: 'Let’s connect & build',
    subheading:
      'Looking for a Full Stack Developer or AI Voice Engineer for internships, freelance builds, or full-time opportunities? Reach out anytime.',
    email: 'vsagar71004@gmail.com',
    location: 'Chennai, India',
    responseTime: 'Typically responds within 24 hours',
    copyEmailLabel: 'Copy email',
    copiedEmailLabel: 'Copied!',
    form: {
      nameLabel: 'Your Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Project or Message',
      messagePlaceholder:
        'Share details about your role, project idea, or collaboration...',
      submitLabel: 'Send Message',
      successTitle: 'Message ready!',
      successMessage:
        'Thanks for reaching out. You can also email me directly at vsagar71004@gmail.com for the fastest reply.',
      resetLabel: 'Send another note',
    },
    socials: [
      {
        label: 'GitHub',
        handle: '@SAGARVIDYA',
        href: 'https://github.com/SAGARVIDYA',
        icon: 'github',
      },
      {
        label: 'LinkedIn',
        handle: 'vidya-sagar-s',
        href: 'https://www.linkedin.com/in/vidya-sagar-s-879673281',
        icon: 'linkedin',
      },
      {
        label: 'Email',
        handle: 'vsagar71004@gmail.com',
        href: 'mailto:vsagar71004@gmail.com',
        icon: 'mail',
      },
    ],
  },

  footer: {
    copyright: '© 2026 S. Vidya Sagar. All rights reserved.',
    tagline: 'Built with React, TypeScript, Three.js, GSAP & Tailwind CSS.',
    backToTopLabel: 'Back to top',
  },
}
