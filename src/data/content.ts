export type AccentTone = 'primary' | 'secondary'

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
  accent: AccentTone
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
  accent: AccentTone
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  accent: AccentTone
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
      accent: AccentTone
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
    title: 'S. Vidya Sagar — Full Stack Developer',
    description:
      'M.Sc Computer Science student building responsive web apps and AI-powered tools.',
    brandMark: 'VS',
    brandName: 'S. Vidya Sagar',
  },

  navigation: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Contact',
    ctaHref: '#contact',
  },

  hero: {
    availabilityBadge: 'Open to Internships & Full Stack Roles',
    greeting: 'Portfolio · 2026',
    name: 'S. Vidya Sagar',
    role: 'Full Stack Developer',
    roles: [
      'Full Stack Developer',
      'MERN & SQL Builder',
      'Applied AI Developer',
    ],
    headlinePrefix: 'Building web apps &',
    headlineHighlight: 'AI-powered tools.',
    description:
      'M.Sc Computer Science student based in Chennai building responsive web applications, RESTful backends, and practical AI tools.',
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
      { value: '4', label: 'Featured Projects' },
      { value: '2', label: 'Edunet Internships' },
      { value: '8.0', label: 'M.Sc CGPA' },
    ],
  },

  about: {
    eyebrow: '01 / About',
    displayName: 'S. Vidya Sagar',
    heading: 'Full Stack Developer & M.Sc Computer Science Student',
    bio: 'M.Sc Computer Science student building responsive web apps and AI-powered tools. I work across full-stack JavaScript with React, Node.js, Express, MongoDB, and SQL alongside Python-based AI workflows.',
    cardTitle: 'Overview',
    cardSubtitle: 'Profile Snapshot',
    quickStats: [
      { value: 'M.Sc CS', label: 'DG Vaishnav College', accent: 'primary' },
      { value: '2 internships', label: 'Edunet Foundation', accent: 'secondary' },
      { value: '4 projects', label: 'Web & Applied AI', accent: 'primary' },
      { value: 'Chennai', label: 'Tamil Nadu, India', accent: 'secondary' },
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
    heading: 'Projects',
    subheading:
      'Full-stack web applications, React workflows, and applied AI tools.',
    filterAllLabel: 'All',
    liveLabel: 'Live Demo',
    repoLabel: 'GitHub',
    items: [
      {
        id: 'dream-fitness-ai-voice-coach',
        title: 'Dream Fitness AI Voice Coach',
        category: 'AI & Web App',
        year: '2026',
        summary:
          'Bilingual Tamil and English fitness voice coach integrating Whisper transcription and Indic Parler-TTS with PyTorch, Gradio, Hugging Face Spaces, and a React + Vite frontend.',
        tags: [
          'Indic Parler-TTS',
          'Whisper',
          'PyTorch',
          'Gradio',
          'HF Spaces',
          'React + Vite',
        ],
        metric: 'Bilingual Tamil + English',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'primary',
        featured: true,
      },
      {
        id: 'facemask-ai',
        title: 'FaceMask.ai',
        category: 'Frontend / AI UI',
        year: '2025',
        summary:
          'Interactive React image editing workflow designed for streamlined visual masking, live previewing, and responsive browser-side editing.',
        tags: ['React', 'JavaScript', 'CSS', 'Image Workflow'],
        metric: 'React image workflow',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'secondary',
      },
      {
        id: 'turf-booking-site',
        title: 'Turf Booking Site',
        category: 'Full Stack Web',
        year: '2025',
        summary:
          'End-to-end sports turf reservation web application featuring slot availability checks, booking management, and a relational SQL backend.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Express', 'SQL'],
        metric: 'Express + SQL backend',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'primary',
      },
      {
        id: 'notepad-mern',
        title: 'Notepad',
        category: 'Full Stack Web',
        year: '2024',
        summary:
          'Full-stack MERN CRUD notes application enabling users to create, organize, update, and delete notes via RESTful APIs.',
        tags: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
        metric: 'MERN CRUD architecture',
        repoUrl: 'https://github.com/SAGARVIDYA',
        accent: 'secondary',
      },
    ],
  },

  experience: {
    eyebrow: '03 / Experience',
    heading: 'Internships',
    subheading:
      'Hands-on engineering across cloud AI tooling and responsive web development.',
    items: [
      {
        id: 'edunet-emerging-tech-2026',
        role: 'Emerging Technologies Intern',
        company: 'Edunet Foundation',
        period: 'Aug – Sep 2026',
        location: 'IBM Cloud / Remote',
        summary:
          'Worked on Agentic AI, Cybersecurity, and Quantum Computing on IBM Cloud, and built EduSimply, a RAG-based educational assistant.',
        highlights: [
          'Built EduSimply, a RAG-based educational assistant designed to surface accurate study answers from structured learning material.',
          'Explored Agentic AI workflows, Cybersecurity fundamentals, and Quantum Computing tooling on IBM Cloud.',
        ],
        accent: 'primary',
      },
      {
        id: 'edunet-web-dev-2025',
        role: 'Web Developer Intern',
        company: 'Edunet Foundation',
        period: 'Aug – Sep 2025',
        location: 'Remote',
        summary:
          'Designed and built responsive web interfaces and frontend workflows using HTML, CSS, JavaScript, and modern version control.',
        highlights: [
          'Developed clean, mobile-friendly layouts and interactive UI components tested across screen sizes.',
          'Collaborated using Git and GitHub workflows to deliver milestone-based web builds.',
        ],
        accent: 'secondary',
      },
    ],
  },

  skills: {
    eyebrow: '04 / Skills',
    heading: 'Technical stack',
    subheading:
      'Core languages, web frameworks, databases, and developer tools.',
    groups: [
      {
        id: 'frontend-ui',
        title: 'Frontend & Languages',
        description:
          'Building responsive interfaces, component architectures, and Python automation.',
        accent: 'primary',
        items: ['HTML', 'CSS', 'JavaScript', 'Python', 'React', 'Bootstrap'],
      },
      {
        id: 'backend-databases',
        title: 'Backend & Databases',
        description:
          'Designing RESTful APIs, server-side logic, and relational or document schemas.',
        accent: 'secondary',
        items: ['Node', 'Express', 'REST APIs', 'SQL', 'MongoDB'],
      },
      {
        id: 'tools-workflow',
        title: 'Developer Tools',
        description:
          'Version control, API verification, and collaborative software delivery.',
        accent: 'primary',
        items: ['Git', 'GitHub', 'Postman'],
      },
    ],
  },

  contact: {
    eyebrow: '05 / Contact',
    heading: 'Get in touch',
    subheading:
      'Open to internships, full-stack projects, and software engineering opportunities.',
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
      messageLabel: 'Message',
      messagePlaceholder:
        'Share details about your role, project idea, or collaboration...',
      submitLabel: 'Send Message',
      successTitle: 'Message ready',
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
    tagline: 'Built with React, TypeScript & Tailwind CSS.',
    backToTopLabel: 'Back to top',
  },
}
