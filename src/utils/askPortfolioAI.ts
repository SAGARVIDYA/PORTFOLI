import { content, type ProjectItem } from '../data/content'

export interface AIResponseAction {
  label: string
  href: string
  external?: boolean
  download?: string
}

export interface AIResponse {
  answer: string
  followUps: string[]
  action?: AIResponseAction
}

function formatProjectAnswer(project: ProjectItem): AIResponse {
  const details = project.highlights.map((h) => `• ${h}`).join('\n')
  return {
    answer: `**${project.title}** (${project.category} · ${project.year})\n\n${project.summary}\n\n${details}\n\n**Stack:** ${project.tags.join(', ')}`,
    followUps: [
      'Compare all projects',
      'What skills did he use?',
      'Tell me about his internships',
    ],
    action: project.repoUrl
      ? {
          label: 'View GitHub',
          href: project.repoUrl,
          external: true,
        }
      : undefined,
  }
}

function matchesAny(text: string, terms: string[]): boolean {
  return terms.some((term) => text.includes(term))
}

/**
 * Deterministic, portfolio-grounded QA engine sourced directly from src/data/content.ts.
 * Covers projects, internships, education, skills, contact, and recruiter overview.
 */
export function askPortfolioAI(rawQuery: string): AIResponse {
  const q = rawQuery.trim().toLowerCase()

  if (!q) {
    return {
      answer: `Hi! I'm **${content.hero.fullName}'s** portfolio assistant. Ask me anything about his projects, Edunet internships, M.Sc/B.Sc education, technical stack, or how to get in touch.`,
      followUps: [
        'Dream Fitness AI Voice Coach',
        'Edunet internships & EduSimply',
        'Skills & tech stack',
      ],
    }
  }

  // 1. Specific Project Matches
  if (
    matchesAny(q, [
      'dream fitness',
      'voice coach',
      'parler',
      'whisper',
      'tamil',
      'gradio',
      'hugging face',
      'hf spaces',
      'tts',
    ])
  ) {
    const proj = content.projects.items.find(
      (p) => p.id === 'dream-fitness-ai-voice-coach',
    )
    if (proj) {
      return formatProjectAnswer(proj)
    }
  }

  if (matchesAny(q, ['facemask', 'face mask', 'image edit', 'masking'])) {
    const proj = content.projects.items.find((p) => p.id === 'facemask-ai')
    if (proj) {
      return formatProjectAnswer(proj)
    }
  }

  if (matchesAny(q, ['turf', 'booking', 'reservation', 'slot'])) {
    const proj = content.projects.items.find(
      (p) => p.id === 'turf-booking-site',
    )
    if (proj) {
      return formatProjectAnswer(proj)
    }
  }

  if (matchesAny(q, ['notepad', 'notes app', 'crud', 'mern'])) {
    const proj = content.projects.items.find((p) => p.id === 'notepad-mern')
    if (proj) {
      return formatProjectAnswer(proj)
    }
  }

  // 2. EduSimply / Internships / Experience
  if (
    matchesAny(q, [
      'edusimply',
      'edunet',
      'intern',
      'experience',
      'work history',
      'ibm',
      'rag',
      'agentic',
      'quantum',
      'cybersecurity',
    ])
  ) {
    const expText = content.experience.items
      .map(
        (exp) =>
          `• **${exp.role}** at **${exp.company}** (${exp.period} · ${exp.location})\n  ${exp.summary}`,
      )
      .join('\n\n')
    return {
      answer: `${content.hero.fullName} completed **2 internships at Edunet Foundation**:\n\n${expText}`,
      followUps: [
        'Tell me about his projects',
        'What is his education?',
        'How can I contact him?',
      ],
      action: { label: 'Jump to Experience', href: '#experience' },
    }
  }

  // 3. Projects Overview / Filter by Tech
  if (
    matchesAny(q, [
      'project',
      'work',
      'built',
      'build',
      'portfolio',
      'case study',
      'app',
    ])
  ) {
    const list = content.projects.items
      .map((p, idx) => `${idx + 1}. **${p.title}** (${p.year}) — ${p.shortSubtitle}`)
      .join('\n')
    return {
      answer: `Here are **${content.projects.items.length} featured projects** built by ${content.hero.fullName}:\n\n${list}\n\nAsk about any project by name for architecture details and tech highlights.`,
      followUps: [
        'Explain Dream Fitness AI Voice Coach',
        'Tell me about Notepad MERN',
        'Tell me about Turf Booking Site',
      ],
      action: { label: 'Explore Projects', href: '#projects' },
    }
  }

  // 4. Education / College
  if (
    matchesAny(q, [
      'education',
      'college',
      'degree',
      'study',
      'studying',
      'msc',
      'm.sc',
      'bsc',
      'b.sc',
      'vaishnav',
      'vivekananda',
    ])
  ) {
    const eduList = content.about.education
      .map((e) => `• **${e.degree}** — ${e.institution} (${e.period})`)
      .join('\n')
    return {
      answer: `Academic background:\n\n${eduList}`,
      followUps: [
        'What internships has he done?',
        'Show his technical skills',
        'Download resume',
      ],
      action: { label: 'View About & Education', href: '#about' },
    }
  }

  // 4b. Certificates / Credentials
  if (
    matchesAny(q, [
      'certificate',
      'certification',
      'credential',
      'hackerrank',
      'cisco',
      'linux',
      'udemy',
      'scaler',
      'credly',
      'generative ai in action',
      'ibm skillsbuild',
      'badge',
    ])
  ) {
    const matchedCert = content.certificates.items.find(
      (c) =>
        q.includes(c.title.toLowerCase()) ||
        q.includes(c.issuer.toLowerCase().split(' ')[0]),
    )

    if (matchedCert) {
      return {
        answer: `**${matchedCert.title}**\n• **Issuer:** ${matchedCert.issuer}\n• **Date:** ${matchedCert.date}${
          matchedCert.credentialId
            ? `\n• **Credential ID:** ${matchedCert.credentialId}`
            : ''
        }`,
        followUps: [
          'Show all certificates',
          'Tell me about his projects',
          'Skills & tech stack',
        ],
        action: matchedCert.verifyUrl
          ? { label: 'Verify on Credly', href: matchedCert.verifyUrl, external: true }
          : { label: 'View Certificates', href: '#certificates' },
      }
    }

    const list = content.certificates.items
      .map((c, idx) => `${idx + 1}. **${c.title}** — ${c.issuer} (${c.date})`)
      .join('\n')

    return {
      answer: `${content.hero.fullName} holds **${content.certificates.items.length} verified certificates**:\n\n${list}`,
      followUps: [
        'HackerRank Software Engineer Intern',
        'IBM Generative AI in Action',
        'Show his projects',
      ],
      action: { label: 'Open Certificate Deck', href: '#certificates' },
    }
  }

  // 5. Skills & Specific Tech Questions
  if (
    matchesAny(q, [
      'skill',
      'tech',
      'stack',
      'language',
      'framework',
      'database',
      'tool',
      'react',
      'node',
      'express',
      'python',
      'sql',
      'mongo',
      'javascript',
      'html',
      'css',
      'bootstrap',
      'git',
      'postman',
      'rest',
      'api',
    ])
  ) {
    const skillNames = content.skills.cards.map((c) => c.name).join(' · ')
    const matchingSkill = content.skills.cards.find((c) =>
      q.includes(c.name.toLowerCase()),
    )
    const matchingProjects = content.projects.items.filter((p) =>
      p.tags.some((t) => q.includes(t.toLowerCase().split(' ')[0])),
    )

    if (matchingSkill && matchingProjects.length > 0) {
      const projNames = matchingProjects.map((p) => `**${p.title}**`).join(', ')
      return {
        answer: `Yes! **${matchingSkill.name}** (${matchingSkill.category}) is part of his core stack. He used it in ${projNames}.\n\n**Full Stack:** ${skillNames}`,
        followUps: [
          'Show all projects',
          'Tell me about his internships',
          'How to contact him?',
        ],
        action: { label: 'View Skills', href: '#skills' },
      }
    }

    return {
      answer: `**Core Technical Toolkit:**\n${skillNames}\n\nHe also works with **PyTorch**, **Whisper**, **Indic Parler-TTS**, **Gradio**, and **Hugging Face Spaces** for AI-powered web tools.`,
      followUps: [
        'Which project uses Python & AI?',
        'Tell me about MERN projects',
        'View his experience',
      ],
      action: { label: 'Jump to Skills', href: '#skills' },
    }
  }

  // 6. Contact / Hiring / Resume / Location
  if (
    matchesAny(q, [
      'contact',
      'email',
      'mail',
      'hire',
      'job',
      'role',
      'available',
      'availability',
      'location',
      'chennai',
      'linkedin',
      'github',
      'resume',
      'cv',
      'reach',
      'whatsapp',
      'phone',
      'number',
      'call',
    ])
  ) {
    if (matchesAny(q, ['resume', 'cv'])) {
      return {
        answer: `You can download **${content.hero.fullName}'s** resume directly using the button below, or email him at **${content.contact.email}**.`,
        followUps: [
          'Why hire Vidya Sagar?',
          'Show his top projects',
          'Where is he located?',
        ],
        action: {
          label: 'Download Resume',
          href: content.hero.secondaryCta.href,
          download: content.hero.secondaryCta.downloadName,
        },
      }
    }

    return {
      answer: `**Contact & Availability:**\n• **Email:** ${content.contact.email}\n• **WhatsApp:** +91 6381099846\n• **Location:** ${content.contact.location}\n• **Status:** ${content.hero.availabilityBadge}\n• **GitHub:** github.com/SAGARVIDYA\n• **LinkedIn:** linkedin.com/in/vidya-sagar-s-879673281`,
      followUps: [
        'Download resume',
        'Why hire Vidya Sagar?',
        'Show his projects',
      ],
      action: { label: 'Go to Contact Form', href: '#contact' },
    }
  }

  // 7. About / Who is he / Why hire
  if (
    matchesAny(q, [
      'who',
      'about',
      'vidya',
      'sagar',
      'introduce',
      'summary',
      'bio',
      'why hire',
      'strength',
      'hello',
      'hi',
      'hey',
    ])
  ) {
    return {
      answer: `**${content.hero.fullName}** is an **M.Sc Computer Science** student at DG Vaishnav College in **Chennai, India**, working as a **${content.hero.role}**.\n\n• **2 Internships** at Edunet Foundation (built **EduSimply** RAG assistant on IBM Cloud + responsive web apps)\n• **4 Featured Projects** spanning MERN, SQL, React UI workflows, and bilingual Tamil+English AI voice coaching`,
      followUps: [
        'Explore his projects',
        'What is his tech stack?',
        'How can I contact him?',
      ],
      action: { label: 'About Section', href: '#about' },
    }
  }

  // Fallback
  return {
    answer: `I can answer questions about **${content.hero.fullName}'s** portfolio—including his **4 projects** (Dream Fitness AI Voice Coach, Notepad, FaceMask.ai, Turf Booking Site), **2 Edunet internships** (and EduSimply), **education** (M.Sc & B.Sc CS), **skills**, and **contact info**.\n\nTry picking one of the quick questions below!`,
    followUps: [
      'Tell me about Dream Fitness AI',
      'Edunet internships & EduSimply',
      'Skills & tech stack',
      'Contact & resume',
    ],
  }
}
