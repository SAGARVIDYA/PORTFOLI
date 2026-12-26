export type AccentTone = 'gold' | 'crimson'

export type ActionPhase = 'walking' | 'sitting' | 'coding' | 'achieved'

export type SocialIconKey = 'github' | 'linkedin' | 'mail' | 'whatsapp' | 'globe'

export interface NavLink {
  label: string
  href: string
}

export interface ProjectAudioSample {
  label: string
  src: string
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  year: string
  shortSubtitle: string
  summary: string
  highlights: string[]
  tags: string[]
  metric: string
  image?: string
  featured?: boolean
  audioSample?: string
  audioSamples?: ProjectAudioSample[]
  liveUrl?: string
  repoUrl?: string
  theme: 'crimson' | 'gold' | 'amber' | 'burgundy'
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

export interface SkillCardItem {
  name: string
  category: string
  variant: 'crimson' | 'dark'
  iconKey:
    | 'react'
    | 'js'
    | 'node'
    | 'api'
    | 'python'
    | 'ai'
    | 'mongo'
    | 'html'
    | 'sql'
    | 'git'
    | 'postman'
    | 'bootstrap'
}

export interface CertificateItem {
  id: string
  title: string
  issuer: string
  date: string
  credentialId?: string
  verifyUrl?: string
  image: string
  tag: string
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
    firstName: string
    lastName: string
    fullName: string
    role: string
    roles: string[]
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
    floatingCards: {
      title: string
      subtitle: string
      tone: 'crimson' | 'dark'
    }[]
    techStrip: string[]
  }
  about: {
    eyebrow: string
    heading: string
    bio: string
    cardTitle: string
    cardSubtitle: string
    quickStats: {
      value: string
      label: string
    }[]
    education: {
      degree: string
      institution: string
      period: string
    }[]
  }
  projects: {
    eyebrow: string
    heading: string
    subheading: string
    primaryActionLabel: string
    repoActionLabel: string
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
    cards: SkillCardItem[]
  }
  certificates: {
    eyebrow: string
    heading: string
    subheading: string
    items: CertificateItem[]
  }
  contact: {
    eyebrow: string
    heading: string
    email: string
    location: string
    copyEmailLabel: string
    copiedEmailLabel: string
    form: {
      namePlaceholder: string
      emailPlaceholder: string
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
  voiceDemo: {
    projectId: string
    badgeLabel: string
    heading: string
    subtitle: string
    reopenPillLabel: string
    caseStudyLabel: string
    closeLabel: string
    chips: string[]
    languages: {
      ta: {
        label: string
        src: string
        avatar: string
        coachLabel: string
      }
      en: {
        label: string
        src: string
        avatar: string
        coachLabel: string
      }
    }
    captions: {
      ta: string
      en: string
    }
  }
}

/**
 * Single source of truth for all portfolio text and links.
 * Edit values below to customize the entire site from one place.
 */
export const content: PortfolioContent = {
  meta: {
    title: 'S. Vidya Sagar — Full Stack Developer · AI Tools',
    description:
      'M.Sc Computer Science student in Chennai building responsive web apps, RESTful backends, and practical AI tools.',
    brandMark: 'VS',
    brandName: 'S. Vidya Sagar',
  },

  navigation: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Certificates', href: '#certificates' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Hire me',
    ctaHref: '#contact',
  },

  hero: {
    availabilityBadge: 'Open to Tech Roles',
    firstName: 'Vidya',
    lastName: 'Sagar',
    fullName: 'S. Vidya Sagar',
    role: 'Full Stack Developer · AI Tools',
    roles: [
      'Full Stack Developer · AI Tools',
      'MERN & SQL Engineer',
      'M.Sc Computer Science · Chennai',
    ],
    description:
      'M.Sc Computer Science student in Chennai building responsive web apps, RESTful backends and practical AI tools.',
    primaryCta: {
      label: 'View projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download resume',
      href: '/resume.pdf',
      downloadName: 'S_Vidya_Sagar_Resume.pdf',
    },
    floatingCards: [
      {
        title: 'API · 200 OK',
        subtitle: 'REST backend live',
        tone: 'crimson',
      },
      {
        title: '<UI /> shipped',
        subtitle: 'Responsive on every screen',
        tone: 'dark',
      },
      {
        title: 'Chennai · IN',
        subtitle: 'Open to Tech Roles',
        tone: 'dark',
      },
    ],
    techStrip: [
      'React',
      'Node.js',
      'REST APIs',
      'Python',
      'AI Tools',
      'MongoDB',
      'JavaScript',
    ],
  },

  about: {
    eyebrow: 'ABOUT ME',
    heading: 'Engineering craft meets practical AI.',
    bio: 'M.Sc Computer Science student building responsive web apps and AI-powered tools. I bridge clean React interfaces with reliable Node.js, Express, MongoDB, and SQL backends alongside applied Python AI workflows.',
    cardTitle: 'Builder Snapshot',
    cardSubtitle: 'M.Sc CS · Chennai',
    quickStats: [
      { value: 'M.Sc CS', label: 'DG Vaishnav College' },
      { value: '2 Internships', label: 'Edunet Foundation' },
      { value: '4 Projects', label: 'Full Stack & AI' },
      { value: 'Chennai', label: 'Tamil Nadu, India' },
    ],
    education: [
      {
        degree: 'M.Sc Computer Science',
        institution: 'DG Vaishnav College',
        period: '2025 – 2027',
      },
      {
        degree: 'B.Sc Computer Science',
        institution: 'Ramakrishna Mission Vivekananda College',
        period: '2022 – 2025',
      },
    ],
  },

  projects: {
    eyebrow: 'SELECTED PROJECTS',
    heading: 'Crafted & Shipped.',
    subheading:
      'Interactive 3D showcase of full-stack web apps, React workflows, and applied AI builds.',
    primaryActionLabel: 'Open case study',
    repoActionLabel: 'GitHub',
    items: [
      {
        id: 'dream-fitness-ai-voice-coach',
        title: 'Dream Fitness AI Voice Coach',
        category: 'AI & Full Stack',
        year: '2026',
        shortSubtitle: 'Bilingual Tamil + English AI coach · React + Vite',
        summary:
          'Bilingual Tamil and English AI fitness voice coach integrating Whisper speech recognition and Indic Parler-TTS on PyTorch, Gradio, Hugging Face Spaces, and a React + Vite interface.',
        highlights: [
          'Built bilingual Tamil + English TTS synthesis pipeline with Indic Parler-TTS and Whisper.',
          'Deployed inference API on Hugging Face Spaces with Gradio and connected it to a responsive React + Vite client.',
        ],
        tags: ['Indic Parler-TTS', 'Whisper', 'PyTorch', 'React + Vite'],
        metric: 'Bilingual Tamil + English',
        image: '/projects/dream-fitness.jpg',
        featured: true,
        audioSample: '/audio/dream-fitness-sample.wav',
        audioSamples: [
          { label: 'Tamil TTS', src: '/audio/dream-fitness-sample.wav' },
          { label: 'English TTS', src: '/audio/dream-fitness-english.wav' },
        ],
        liveUrl: 'https://frontend-eta-smoky-30.vercel.app/',
        repoUrl: 'https://github.com/SAGARVIDYA/dream-fitness-voice-coach',
        theme: 'gold',
      },
      {
        id: 'notepad-mern',
        title: 'Notepad',
        category: 'Full Stack Web',
        year: '2024',
        shortSubtitle: 'MERN CRUD notes · REST API + auth',
        summary:
          'Full-stack MERN CRUD notes application enabling users to create, organize, edit, and delete notes seamlessly over Express and MongoDB REST APIs.',
        highlights: [
          'Structured Express REST endpoints backed by MongoDB collections with clean CRUD state management.',
          'Built a fast, responsive React UI for instant note creation, search, and editing.',
        ],
        tags: ['React', 'Node.js', 'MongoDB', 'Express'],
        metric: 'MERN CRUD App',
        image: '/projects/notepad.png',
        liveUrl: 'https://thinkboard-2-o01k.onrender.com/',
        repoUrl: 'https://github.com/SAGARVIDYA/thinkboard',
        theme: 'crimson',
      },
      {
        id: 'facemask-ai',
        title: 'FaceMask.ai',
        category: 'AI UI Workflow',
        year: '2025',
        shortSubtitle: 'React image editing workflow · fast preview',
        summary:
          'Interactive React image editing workflow crafted for streamlined visual masking, canvas adjustments, and responsive browser-side previews.',
        highlights: [
          'Engineered clean multi-step React editing controls with instant visual feedback.',
          'Optimized responsive layout for smooth desktop and mobile browser editing.',
        ],
        tags: ['React', 'JavaScript', 'CSS', 'UI Workflow'],
        metric: 'Image Editing UI',
        image: '/projects/facemask-ai.jpg',
        liveUrl: 'https://facemask-ai.vercel.app/',
        repoUrl: 'https://github.com/SAGARVIDYA/facemask.ai',
        theme: 'amber',
      },
      {
        id: 'turf-booking-site',
        title: 'Turf Booking Site',
        category: 'Full Stack Web',
        year: '2025',
        shortSubtitle: 'Slot reservation · Express + SQL backend',
        summary:
          'End-to-end sports turf reservation platform featuring real-time slot availability checks, booking confirmation flows, and a relational SQL backend.',
        highlights: [
          'Modeled relational SQL tables for turf slots, customer bookings, and schedule conflict prevention.',
          'Built interactive booking flows in HTML, CSS, and JavaScript backed by Express APIs.',
        ],
        tags: ['HTML/CSS', 'JavaScript', 'Express', 'SQL'],
        metric: 'Express + SQL',
        image: '/projects/turf-booking.jpg',
        repoUrl: 'https://github.com/SAGARVIDYA/AADUKALAM',
        theme: 'burgundy',
      },
    ],
  },

  experience: {
    eyebrow: 'EXPERIENCE',
    heading: 'Internships & shipped engineering.',
    subheading:
      'Applied cloud AI assistants and responsive frontend builds at Edunet Foundation.',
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
          'Built EduSimply, a RAG-based educational assistant delivering grounded answers from study content.',
          'Applied Agentic AI workflows, Cybersecurity fundamentals, and Quantum Computing tooling on IBM Cloud.',
        ],
        accent: 'gold',
      },
      {
        id: 'edunet-web-dev-2025',
        role: 'Web Developer Intern',
        company: 'Edunet Foundation',
        period: 'Aug – Sep 2025',
        location: 'Remote',
        summary:
          'Designed and shipped responsive web interfaces using modern HTML, CSS, JavaScript, and structured Git workflows.',
        highlights: [
          'Crafted clean, mobile-friendly layouts and interactive UI components verified across viewports.',
          'Delivered milestone-driven web projects using Git and GitHub collaboration workflows.',
        ],
        accent: 'crimson',
      },
    ],
  },

  skills: {
    eyebrow: 'SKILLS',
    heading: 'The toolkit behind the build.',
    subheading:
      'Interactive 3D-tilted skill cards spanning full-stack web, databases, APIs, and AI tooling.',
    cards: [
      { name: 'React', category: 'Frontend', variant: 'crimson', iconKey: 'react' },
      { name: 'JavaScript', category: 'Language', variant: 'dark', iconKey: 'js' },
      { name: 'Node.js', category: 'Runtime', variant: 'crimson', iconKey: 'node' },
      { name: 'REST APIs', category: 'Architecture', variant: 'dark', iconKey: 'api' },
      { name: 'Python', category: 'Language & AI', variant: 'dark', iconKey: 'python' },
      { name: 'AI Tools', category: 'RAG & Speech', variant: 'crimson', iconKey: 'ai' },
      { name: 'MongoDB', category: 'NoSQL DB', variant: 'dark', iconKey: 'mongo' },
      { name: 'HTML / CSS', category: 'Web Core', variant: 'crimson', iconKey: 'html' },
      { name: 'SQL', category: 'Relational DB', variant: 'crimson', iconKey: 'sql' },
      { name: 'Express', category: 'Backend', variant: 'dark', iconKey: 'node' },
      { name: 'Bootstrap', category: 'UI Framework', variant: 'crimson', iconKey: 'bootstrap' },
      { name: 'Git & GitHub', category: 'Version Control', variant: 'dark', iconKey: 'git' },
      { name: 'Postman', category: 'API Testing', variant: 'dark', iconKey: 'postman' },
    ],
  },

  certificates: {
    eyebrow: 'CERTIFICATIONS',
    heading: 'Verified credentials & milestones.',
    subheading:
      'Browse the interactive certificate deck or pick any credential from the sidebar.',
    items: [
      {
        id: 'hackerrank-swe-intern',
        title: 'Software Engineer Intern',
        issuer: 'HackerRank',
        date: '02 Nov 2026',
        credentialId: 'A757FDB04FE1',
        image: '/certificates/hackerrank-software-engineer-intern.png',
        tag: 'Role Certification',
      },
      {
        id: 'cisco-linux-unhatched',
        title: 'Linux Unhatched',
        issuer: 'Cisco Networking Academy · NDG',
        date: '16 Oct 2026',
        credentialId: '7a911419-f402-4f08-87f1-e3667c7d6b08',
        image: '/certificates/cisco-linux-unhatched.jpg',
        tag: 'Systems & Linux',
      },
      {
        id: 'udemy-python-masterclass',
        title: 'The Complete Python Masterclass',
        issuer: 'Udemy',
        date: '17 Dec 2025',
        credentialId: 'UC-251647fa-208e-496c-9c4c-c4ee20d54374',
        image: '/certificates/udemy-python-masterclass.jpg',
        tag: 'Python · 13 hrs',
      },
      {
        id: 'ibm-generative-ai',
        title: 'Generative AI in Action',
        issuer: 'IBM SkillsBuild',
        date: '17 Aug 2025',
        verifyUrl:
          'https://www.credly.com/badges/fbee3794-5bb7-43e4-88e2-35ed29f3c098',
        image: '/certificates/ibm-generative-ai-in-action.jpg',
        tag: 'Generative AI',
      },
      {
        id: 'scaler-react-js',
        title: 'React JS Course — Certificate of Excellence',
        issuer: 'Scaler Topics',
        date: '10 Aug 2025',
        image: '/certificates/scaler-react-js.jpg',
        tag: 'React · 10 Modules',
      },
      {
        id: 'scaler-javascript',
        title: 'JavaScript Course — Certificate of Excellence',
        issuer: 'Scaler Topics',
        date: '20 May 2025',
        image: '/certificates/scaler-javascript.jpg',
        tag: 'JavaScript · 9 Modules',
      },
    ],
  },

  contact: {
    eyebrow: 'CONTACT',
    heading: "Let's work together.",
    email: 'vsagar71004@gmail.com',
    location: 'Chennai, India',
    copyEmailLabel: 'Copy email',
    copiedEmailLabel: 'Copied!',
    form: {
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email',
      messagePlaceholder: 'Tell me about the role or project',
      submitLabel: 'Send message',
      successTitle: 'Message ready!',
      successMessage:
        'Thanks for reaching out. Email vsagar71004@gmail.com directly for the fastest response.',
      resetLabel: 'Send another',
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
      {
        label: 'WhatsApp',
        handle: '+91 6381099846',
        href: 'https://wa.me/916381099846',
        icon: 'whatsapp',
      },
    ],
  },

  footer: {
    copyright: '© 2026 S. Vidya Sagar. All rights reserved.',
    tagline: 'Built with React, Three.js, GSAP & Tailwind CSS.',
    backToTopLabel: 'Back to top',
  },

  voiceDemo: {
    projectId: 'dream-fitness-ai-voice-coach',
    badgeLabel: 'Dream Fitness AI Voice Coach',
    heading: 'Hold on a second...',
    subtitle: 'Hear what I built: a bilingual AI voice coach.',
    reopenPillLabel: 'Hear my work',
    caseStudyLabel: 'See the case study',
    closeLabel: 'Close',
    chips: ['10 coach personas', 'Tamil + English', '44.1 kHz'],
    languages: {
      ta: {
        label: 'தமிழ் Tamil',
        src: '/audio/dream-fitness-sample.wav',
        avatar: '/audio/coach-male.jpg',
        coachLabel: 'Tamil Coach',
      },
      en: {
        label: 'English',
        src: '/audio/dream-fitness-english.wav',
        avatar: '/audio/coach-female.jpg',
        coachLabel: 'English Coach',
      },
    },
    captions: {
      ta: '',
      en: '',
    },
  },
}
