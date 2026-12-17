export type MockupKey =
  | 'jeevan-kaushal'
  | 'english-platform'
  | 'aura-stick'
  | 'frameverse'
  | 'automation-genai';

export interface MetricItem {
  value: string;
  numericValue: number;
  suffix: string;
  decimals: number;
  caption: string;
}

export interface MetadataCell {
  value: string;
  label: string;
}

export interface WorkProject {
  id: string;
  index: string;
  edition: string;
  title: string;
  italicTagline: string;
  summary: string;
  whatIBuilt: string;
  highlights: string[];
  tags: string[];
  year: string;
  mockupKey: MockupKey;
  repoUrl: string | null;
  fallbackUrl: string;
  featuredNumber?: string;
}

export type SkillBubbleTone = 'blue' | 'navy' | 'outline';

export interface SkillBubbleItem {
  id: string;
  label: string;
  tone: SkillBubbleTone;
  category: string;
}

export interface JourneyNode {
  id: string;
  year: string;
  title: string;
  org: string;
  period: string;
  highlights: string[];
}

export interface OdometerTab {
  id: string;
  indexLabel: string;
  value: string;
  label: string;
}

export interface CredentialEntry {
  index: string;
  title: string;
  issuerAndPeriod: string;
  note: string;
}

export interface LeadershipRole {
  org: string;
  role: string;
  detail: string;
}

export type HologramPortraitVariant = 'hero' | 'about' | 'stage';

export interface HologramChapter {
  id: string;
  scene: string;
  label: string;
  portraitVariant: HologramPortraitVariant;
  narration: string;
}

export interface HologramKnowledgeItem {
  id: string;
  keywords: string[];
  portraitVariant: HologramPortraitVariant;
  targetSectionId: string;
  answer: string;
}

export const portfolioData = {
  identity: {
    fullName: 'Gandikota Sambasiva Rao',
    heroNameParts: {
      lead: 'Gandikota',
      accent: 'Sambasiva Rao',
    },
    initials: 'GSR',
    wordmark: 'gandikota.',
    displayHeadline: 'AI, Cloud & Full-Stack Developer',
    heroEyebrow: "HI, I'M GANDIKOTA SAMBASIVA RAO",
    location: 'Guntur, Andhra Pradesh, India',
    timezone: 'Asia/Kolkata',
    email: 'sambasiva.connect@gmail.com',
    github: 'https://github.com/sam-1036-3114',
    linkedin: 'https://linkedin.com/in/sambasivarao-gandikota',
    // publicPhone: '+91 XXXXX XXXXX', // Intentionally omitted from public UI
    heroPortraitUrl: `${import.meta.env.BASE_URL}images/portrait-hero-cutout.png`,
    aboutPortraitUrl: `${import.meta.env.BASE_URL}images/portrait-about-cutout.png`,
    stagePortraitUrl: `${import.meta.env.BASE_URL}images/portrait-stage.png`,
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],

  impact: {
    eyebrow: 'ENGINEERING PHILOSOPHY',
    headlineParts: {
      before: 'Code that earns ',
      accent: 'real results',
      after: '',
    },
    supportingCopy:
      'From SAP Clean Core back-ends and Python automation to tactile interfaces and assistive IoT hardware — built to work calmly in the real world.',
    metrics: [
      {
        value: '84%',
        numericValue: 84,
        suffix: '%',
        decimals: 0,
        caption: 'NPTEL Cloud Computing · Elite',
      },
      {
        value: '78.3%',
        numericValue: 78.3,
        suffix: '%',
        decimals: 1,
        caption: 'B.Tech CSE (AI & ML) · Expected 2027',
      },
      {
        value: '5',
        numericValue: 5,
        suffix: '',
        decimals: 0,
        caption: 'Core Certifications & Security Training',
      },
    ] satisfies MetricItem[],
  },

  about: {
    eyebrow: 'ABOUT',
    headlineParts: {
      before: 'turning ideas into ',
      accent: 'calm, useful',
      after: ' systems — from cloud back-ends to the last pixel.',
    },
    bio: "I'm a B.Tech CSE (AI & ML) undergraduate at KKR & KSR Institute of Technology and Sciences in Guntur, graduating in April 2027. I build across web platforms, Python automation, assistive IoT sensors, and SAP S/4HANA ABAP Cloud extensions — driven by a practical habit of turning concepts into working solutions. Outside code, I co-founded FrameVerse, our campus media club, serve as a Placement Coordinator, and volunteer with Make A Difference (MAD).",
    metadataStrip: [
      { value: '78.30%', label: 'B.Tech AI & ML' },
      { value: '2023 – 2027', label: 'Expected Apr 2027' },
      { value: 'SAP & AI/ML', label: 'ABAP Cloud · RAP' },
      { value: 'Guntur, IN', label: 'Builder & Creator' },
    ] satisfies MetadataCell[],
  },

  portal: {
    eyebrow: 'THE ARCHIVE',
    label: "Things I've built.",
    sublabel: 'Scroll into selected software, assistive hardware, and media direction.',
  },

  projects: [
    {
      id: 'jeevan-kaushal',
      index: '01',
      edition: 'CAMPUS PLATFORM · 01',
      title: 'Jeevan Kaushal Portal',
      italicTagline: 'Gives a campus life-skills community one calm digital home.',
      summary:
        'Responsive soft-skills club site for event registration, content updates, and student engagement.',
      whatIBuilt:
        "Built a responsive web platform for KKR & KSR's soft-skills club to streamline event registration, organizer announcements, and student participation. Improved accessibility and communication clarity between coordinators and attendees.",
      highlights: [
        'Structured campus workshop listings with clear registration state',
        'Mobile-first responsive layout for fast student access across devices',
        'Centralized announcement flow connecting club leads and participants',
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Event Flow'],
      year: 'Sep 2025',
      mockupKey: 'jeevan-kaushal',
      // TODO: replace with repo URL
      repoUrl: null,
      fallbackUrl: 'https://github.com/sam-1036-3114',
      featuredNumber: '02 / 03',
    },
    {
      id: 'english-platform',
      index: '02',
      edition: 'EDTECH UI · 02',
      title: 'English Learning Platform',
      italicTagline: 'Makes daily communication practice structured, approachable, and measurable.',
      summary:
        'Structured HTML/CSS/JS learning interface for grammar, vocabulary, speaking practice, and progress tracking.',
      whatIBuilt:
        'Designed and engineered a frontend learning platform in HTML, CSS, and JavaScript centered on clean UI/UX flows. Organized structured modules spanning grammar, vocabulary, and speaking practice with progress tracking to help students build confidence steadily.',
      highlights: [
        'Dedicated module tabs separating Grammar, Vocabulary, and Speaking drills',
        'Interactive progress tracker reflecting completed practice milestones',
        'Distraction-free typography designed for calm daily study sessions',
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design', 'EdTech'],
      year: 'Nov 2025 – Mar 2026',
      mockupKey: 'english-platform',
      // TODO: replace with repo URL
      repoUrl: null,
      fallbackUrl: 'https://github.com/sam-1036-3114',
      featuredNumber: '01 / 03',
    },
    {
      id: 'aura-stick',
      index: '03',
      edition: 'ASSISTIVE IOT · 03',
      title: 'Aura Stick',
      italicTagline: 'Turns quiet sensors into real-time awareness for safer steps.',
      summary:
        'Sensor-and-buzzer obstacle detection walking stick delivering real-time mobility alerts.',
      whatIBuilt:
        'Engineered a smart assistive walking stick prototype for visually impaired users combining obstacle-detection sensors with an active buzzer alert system. Delivered immediate proximity feedback to strengthen everyday mobility and safety.',
      highlights: [
        'Continuous proximity sensing tuned for indoor and outdoor path obstacles',
        'Threshold-triggered active buzzer warning cadence as obstacles approach',
        'Lightweight, practical hardware layout focused on reliable everyday handling',
      ],
      tags: ['IoT', 'Obstacle Sensors', 'Buzzer Alerts', 'Embedded Logic', 'Assistive Tech'],
      year: 'Jun 2025',
      mockupKey: 'aura-stick',
      // TODO: replace with repo URL
      repoUrl: null,
      fallbackUrl: 'https://github.com/sam-1036-3114',
      featuredNumber: '03 / 03',
    },
    {
      id: 'frameverse',
      index: '04',
      edition: 'MEDIA DIRECTION · 04',
      title: 'FrameVerse Studio',
      italicTagline: 'Visual storytelling crafted with editorial pacing and campus energy.',
      summary:
        'Co-founded campus media club; directed promotional edits and content strategy across Canva, CapCut, InShot, and Filmora.',
      whatIBuilt:
        'Co-founded FrameVerse, our campus media and creative production club, serving as Lead Editor and Content Manager. Directed promotional reels, event recaps, and visual identity kits while mentoring student editors.',
      highlights: [
        'Co-founded and organized editorial workflows for campus events',
        'Produced multi-platform video edits in Filmora, CapCut, and InShot',
        'Designed cohesive visual announcements and posters using Canva',
      ],
      tags: ['Filmora', 'CapCut', 'InShot', 'Canva', 'Creative Direction'],
      year: 'Campus Club',
      mockupKey: 'frameverse',
      // TODO: replace with repo URL
      repoUrl: null,
      fallbackUrl: 'https://github.com/sam-1036-3114',
    },
    {
      id: 'automation-genai',
      index: '05',
      edition: 'INTERNSHIP LAB · 05',
      title: 'Automation & Prompt Lab',
      italicTagline: 'Replacing repetitive busywork with deterministic Python and structured prompts.',
      summary:
        'Hands-on Python automation scripting and structured prompt engineering workflows from two Blackbucks internships.',
      whatIBuilt:
        'Completed two intensive Blackbucks internship tracks covering Generative AI (May–Jul 2025) and Python Automation Development (listed 06/01/2026–07/01/2026; 8-week curriculum), building repeatable file automation scripts and structured prompt pipelines.',
      highlights: [
        'Authored Python utilities to automate repetitive text and batch workflows',
        'Iterated prompt templates to improve output structure and consistency',
        'Applied clean scripting practices across 8-week and summer cohorts',
      ],
      tags: ['Python', 'GenAI', 'Prompt Engineering', 'Automation', 'Workflows'],
      year: '2025 – 2026',
      mockupKey: 'automation-genai',
      // TODO: replace with repo URL
      repoUrl: null,
      fallbackUrl: 'https://github.com/sam-1036-3114',
    },
  ] as WorkProject[],

  featuredProjectIds: ['english-platform', 'jeevan-kaushal', 'aura-stick'],

  skills: {
    eyebrow: 'SKILLS PLAYGROUND',
    headlineParts: {
      before: 'The stack, ',
      accent: 'in your hands',
    },
    hint: 'Drag, toss, or collide the stack',
    bubbles: [
      { id: 'python', label: 'Python', tone: 'blue', category: 'Language' },
      { id: 'java', label: 'Java', tone: 'navy', category: 'Language' },
      { id: 'c', label: 'C', tone: 'outline', category: 'Language' },
      { id: 'abap-cloud', label: 'ABAP Cloud', tone: 'blue', category: 'SAP' },
      { id: 'sap-rap', label: 'SAP RAP', tone: 'navy', category: 'SAP' },
      { id: 'clean-core', label: 'Clean Core', tone: 'outline', category: 'SAP' },
      { id: 's4hana', label: 'S/4HANA', tone: 'blue', category: 'SAP' },
      { id: 'sql', label: 'SQL', tone: 'navy', category: 'Data' },
      { id: 'dbms', label: 'DBMS', tone: 'outline', category: 'Data' },
      { id: 'dsa', label: 'DSA', tone: 'blue', category: 'Core CS' },
      { id: 'oop', label: 'OOP', tone: 'navy', category: 'Core CS' },
      { id: 'html5', label: 'HTML5', tone: 'outline', category: 'Web' },
      { id: 'css3', label: 'CSS3', tone: 'blue', category: 'Web' },
      { id: 'javascript', label: 'JavaScript', tone: 'navy', category: 'Web' },
      { id: 'git', label: 'Git', tone: 'outline', category: 'Tooling' },
      { id: 'genai', label: 'GenAI', tone: 'blue', category: 'AI' },
      { id: 'prompt-eng', label: 'Prompt Eng.', tone: 'navy', category: 'AI' },
      { id: 'google-cloud', label: 'Google Cloud', tone: 'outline', category: 'Cloud' },
      { id: 'cyber-security', label: 'Cyber Security', tone: 'blue', category: 'Security' },
      { id: 'filmora-capcut', label: 'Filmora & CapCut', tone: 'navy', category: 'Media' },
    ] satisfies SkillBubbleItem[],
  },

  journey: {
    eyebrow: 'THE JOURNEY',
    headlineParts: {
      before: 'Milestones across ',
      accent: 'craft & study',
    },
    nodes: [
      {
        id: '2021',
        year: '2021',
        title: '10th Standard — 99%',
        org: "The Children's School, Guntur",
        period: 'Completed Jun 2021',
        highlights: [
          'Graduated with a 99% academic score, establishing strong analytical foundations.',
        ],
      },
      {
        id: '2023',
        year: '2023',
        title: 'Intermediate (MPC) — 93.5%',
        org: 'Sri Chaitanya College, Guntur',
        period: 'Completed Mar 2023',
        highlights: [
          'Focused on Mathematics, Physics, and Chemistry while preparing for engineering.',
        ],
      },
      {
        id: '2025',
        year: '2025',
        title: 'AI, Security, IoT & Campus Launch',
        org: 'Blackbucks · Edunet/AICTE · KKR & KSR',
        period: 'Jan 2025 – Dec 2025',
        highlights: [
          'Generative AI Intern at Blackbucks (May–Jul 2025) & Cyber Security 6-week internship via Edunet Foundation & AICTE (May–Jun 2025).',
          'Completed NPTEL DBMS and Google Cloud Computing Foundations.',
          'Shipped Aura Stick IoT prototype (Jun 2025) and Jeevan Kaushal Club Website (Sep 2025).',
        ],
      },
      {
        id: '2026',
        year: '2026',
        title: 'SAP ABAP Cloud, Cloud Elite & Python Automation',
        org: 'SAP · NPTEL · Blackbucks',
        period: 'Jan 2026 – Oct 2026',
        highlights: [
          'Earned SAP Certified – Back-End Developer – ABAP Cloud (valid Aug 2026 – Aug 2027).',
          "Scored 84% (Elite) in NPTEL's 12-week Cloud Computing course (Jul–Oct 2026).",
          'Completed Python Automation Developer Intern program at Blackbucks (listed 06/01/2026–07/01/2026; 8-week curriculum) and shipped English Learning Platform (Mar 2026).',
        ],
      },
      {
        id: 'next',
        year: 'Next',
        title: 'B.Tech Graduation & Engineering Roles',
        org: 'KKR & KSR Institute of Technology & Sciences',
        period: 'Expected Apr 2027',
        highlights: [
          'Graduating in CSE (AI & ML) with 78.30% standing, ready for Software, Cloud, AI, and SAP ABAP Cloud roles.',
          'Continuing leadership across FrameVerse, Training & Placement Cell, and Make A Difference (MAD) volunteering.',
        ],
      },
    ] satisfies JourneyNode[],
  },

  recognition: {
    eyebrow: 'RECOGNITION & CREDENTIALS',
    headlineParts: {
      before: 'The numbers, ',
      accent: 'and the papers',
    },
    odometerTabs: [
      {
        id: 'certifications',
        indexLabel: '01 / 03',
        value: '5',
        label: 'Certifications & Verified Credentials',
      },
      {
        id: 'nptel-score',
        indexLabel: '02 / 03',
        value: '84%',
        label: 'NPTEL Cloud Computing Elite Score',
      },
      {
        id: 'leadership-count',
        indexLabel: '03 / 03',
        value: '3',
        label: 'Campus Roles & Volunteering Initiatives',
      },
    ] satisfies OdometerTab[],
    ledger: [
      {
        index: '01',
        title: 'SAP Certified – Back-End Developer – ABAP Cloud',
        issuerAndPeriod: 'SAP · Valid Aug 2026 – Aug 2027',
        note: 'ABAP, RAP, Clean Core & S/4HANA extensions',
      },
      {
        index: '02',
        title: 'Cloud Computing (Elite — 84%)',
        issuerAndPeriod: 'NPTEL · Jul – Oct 2026',
        note: '12-week intensive course',
      },
      {
        index: '03',
        title: 'Google Cloud Computing Foundations',
        issuerAndPeriod: 'Google Cloud · Jul 2025',
        note: 'Core cloud infrastructure fundamentals',
      },
      {
        index: '04',
        title: 'Database Management Systems',
        issuerAndPeriod: 'NPTEL · Jan – Apr 2025',
        note: 'SQL, normalization, indexing & transactions',
      },
      {
        index: '05',
        title: 'Cyber Security Internship (6-Week)',
        issuerAndPeriod: 'Edunet Foundation & AICTE · May – Jun 2025',
        note: 'Cybersecurity fundamentals & hands-on labs',
      },
      {
        index: '06',
        title: 'Python Automation & Generative AI Internships',
        issuerAndPeriod: 'Blackbucks Education · 2025 – 2026',
        note: 'Automation scripting & prompt engineering workflows',
      },
    ] satisfies CredentialEntry[],
    leadership: [
      {
        org: 'FrameVerse (Co-Founder)',
        role: 'Lead Editor & Content Manager',
        detail: 'Canva, CapCut, InShot, Filmora',
      },
      {
        org: 'Training & Placement Cell',
        role: 'Placement Coordinator',
        detail: 'Jeevan Kaushal Active Member',
      },
      {
        org: 'Make A Difference (MAD)',
        role: 'Active Volunteer',
        detail: 'Supporting education for underprivileged children',
      },
    ] satisfies LeadershipRole[],
  },

  contact: {
    eyebrow: 'CONTACT',
    headlineLine1: 'Have an idea?',
    headlineLine2Before: "Let's build it ",
    headlineLine2Accent: 'calmly.',
    copyrightName: 'Gandikota Sambasiva Rao',
  },

  hologram: {
    badgeTitle: 'AI HOLOGRAM CONCIERGE',
    greeting:
      "Hello! I'm the interactive hologram of Gandikota Sambasiva Rao. Ask me anything about my projects, SAP ABAP Cloud, AI/ML studies, or let me walk you through the entire portfolio.",
    fallbackAnswer:
      "I'm Gandikota Sambasiva Rao — a B.Tech CSE (AI & ML) builder graduating April 2027, SAP ABAP Cloud certified, and NPTEL Cloud Elite (84%). Try asking about my projects (Aura Stick, English Platform, Jeevan Kaushal), internships, skills, or how to contact me!",
    quickPrompts: [
      'Who are you?',
      'Explain your projects',
      'SAP & Cloud credentials',
      'AI & Python internships',
      'Aura Stick IoT',
      'How to contact you?',
    ],
    chapters: [
      {
        id: 'top',
        scene: '01',
        label: 'Opening Reel',
        portraitVariant: 'hero',
        narration:
          "Welcome to my reel! I'm Gandikota Sambasiva Rao — bridging AI & ML, SAP ABAP Cloud, full-stack web interfaces, assistive IoT hardware, and creative media direction.",
      },
      {
        id: 'impact',
        scene: '02',
        label: 'Philosophy',
        portraitVariant: 'hero',
        narration:
          'Everything I build aims for real results: 84% Elite in NPTEL Cloud Computing, 78.3% standing in B.Tech AI & ML, and 5 core industry and security credentials.',
      },
      {
        id: 'about',
        scene: '03',
        label: 'Profile',
        portraitVariant: 'about',
        narration:
          "I'm a B.Tech CSE (AI & ML) undergraduate at KKR & KSR Institute of Technology and Sciences in Guntur, graduating in April 2027 — turning practical concepts into calm, working systems.",
      },
      {
        id: 'portal',
        scene: '04',
        label: 'The Archive',
        portraitVariant: 'hero',
        narration:
          'Step through the portal into my selected builds — spanning campus portals, EdTech platforms, assistive IoT sensors, media production, and Python automation.',
      },
      {
        id: 'work',
        scene: '05',
        label: 'Selected Work',
        portraitVariant: 'about',
        narration:
          'Here are five flagship builds in 3D coverflow: Jeevan Kaushal Portal, English Learning Platform, Aura Stick IoT, FrameVerse Studio, and my Blackbucks Automation & Prompt Lab.',
      },
      {
        id: 'projects',
        scene: '06',
        label: 'Case Studies',
        portraitVariant: 'about',
        narration:
          'Each case study has a live interactive preview on the right — switch Grammar/Vocab tabs, toggle club registrations, or slide the Aura Stick obstacle radar from 0.3m to 3.0m.',
      },
      {
        id: 'skills',
        scene: '07',
        label: 'Stack Pit',
        portraitVariant: 'hero',
        narration:
          'Grab and toss my engineering stack! It spans Python, Java, C, SAP ABAP Cloud, RAP, Clean Core, S/4HANA, SQL, DSA, HTML/CSS/JS, GenAI, Google Cloud, Cyber Security, and Filmora/CapCut.',
      },
      {
        id: 'journey',
        scene: '08',
        label: 'Journey',
        portraitVariant: 'stage',
        narration:
          'Trace my journey on the radial dial: from 99% in 10th Standard and 93.5% in Intermediate, through 2025–2026 internships and SAP ABAP Cloud, toward B.Tech graduation in April 2027.',
      },
      {
        id: 'recognition',
        scene: '09',
        label: 'Credentials',
        portraitVariant: 'stage',
        narration:
          'Here are my verified papers and campus leadership: SAP Back-End Developer ABAP Cloud, NPTEL Cloud Elite (84%), Google Cloud Foundations, FrameVerse Co-Founder, Placement Coordinator, and MAD volunteer.',
      },
      {
        id: 'contact',
        scene: '10',
        label: 'Contact',
        portraitVariant: 'about',
        narration:
          'Ready to collaborate on Software, Cloud, AI, or SAP ABAP Cloud roles! Copy sambasiva.connect@gmail.com in one click or connect via GitHub and LinkedIn below.',
      },
    ] satisfies HologramChapter[],
    knowledgeBase: [
      {
        id: 'identity',
        keywords: ['who', 'name', 'about', 'yourself', 'introduce', 'bio', 'guntur', 'college', 'kkr', 'btech', 'degree', 'cgpa', '78.3'],
        portraitVariant: 'about',
        targetSectionId: 'about',
        answer:
          "I'm Gandikota Sambasiva Rao, a B.Tech CSE (AI & ML) student at KKR & KSR Institute of Technology and Sciences in Guntur (78.30% standing, graduating April 2027). Earlier, I scored 99% in 10th Standard and 93.5% in Intermediate (MPC).",
      },
      {
        id: 'projects-all',
        keywords: ['project', 'projects', 'built', 'build', 'work', 'portfolio', 'explain'],
        portraitVariant: 'about',
        targetSectionId: 'projects',
        answer:
          'I built the English Learning Platform (Nov 2025–Mar 2026), Jeevan Kaushal Club Website (Sep 2025), and Aura Stick — an ultrasonic assistive walking stick for visually impaired users (Jun 2025) — alongside directing media at FrameVerse Studio and automation scripts at Blackbucks.',
      },
      {
        id: 'aura-stick',
        keywords: ['aura', 'stick', 'iot', 'sensor', 'buzzer', 'blind', 'visually', 'hardware', 'obstacle'],
        portraitVariant: 'hero',
        targetSectionId: 'projects',
        answer:
          'Aura Stick (Jun 2025) is my assistive IoT walking stick prototype combining obstacle-detection sensors with an active buzzer alert system to deliver real-time proximity awareness for visually impaired users.',
      },
      {
        id: 'english-jeevan',
        keywords: ['english', 'grammar', 'vocab', 'speaking', 'jeevan', 'kaushal', 'club', 'edtech', 'website'],
        portraitVariant: 'about',
        targetSectionId: 'projects',
        answer:
          'My English Learning Platform (Nov 2025–Mar 2026) organizes grammar, vocabulary, and speaking drills with live progress tracking. Earlier in Sep 2025, I built the responsive Jeevan Kaushal Club Website for event registrations and student engagement.',
      },
      {
        id: 'sap-cloud',
        keywords: ['sap', 'abap', 'rap', 'clean core', 's/4hana', 's4hana', 'cloud', 'nptel', 'google cloud', 'credential', 'certification', '84'],
        portraitVariant: 'stage',
        targetSectionId: 'recognition',
        answer:
          "I'm SAP Certified – Back-End Developer – ABAP Cloud (valid Aug 2026–Aug 2027), covering ABAP, RAP, Clean Core, and S/4HANA extensions. I also scored 84% (Elite) in NPTEL's 12-week Cloud Computing course, completed Google Cloud Computing Foundations, and NPTEL DBMS.",
      },
      {
        id: 'internships',
        keywords: ['intern', 'internship', 'blackbucks', 'python', 'genai', 'generative', 'prompt', 'cyber', 'security', 'edunet', 'aicte'],
        portraitVariant: 'hero',
        targetSectionId: 'journey',
        answer:
          'I completed two Blackbucks internships: Generative AI (May–Jul 2025) focused on prompt engineering workflows, and Python Automation Developer (listed 06/01/2026–07/01/2026; 8-week curriculum). I also completed a 6-week Cyber Security internship with Edunet Foundation & AICTE (May–Jun 2025).',
      },
      {
        id: 'skills',
        keywords: ['skill', 'skills', 'stack', 'tech', 'language', 'java', 'html', 'css', 'javascript', 'sql', 'dbms', 'dsa', 'oop', 'git'],
        portraitVariant: 'hero',
        targetSectionId: 'skills',
        answer:
          'My stack bridges Python, Java, C, SQL, DBMS, DSA, and OOP; Enterprise SAP (ABAP Cloud, SAP RAP, Clean Core, S/4HANA); Web (HTML5, CSS3, JavaScript, Git); Cloud & AI (Google Cloud, GenAI, Prompt Engineering, Cyber Security); and creative tools (Filmora, CapCut, InShot, Canva).',
      },
      {
        id: 'leadership',
        keywords: ['frameverse', 'leader', 'leadership', 'mad', 'volunteer', 'placement', 'club', 'video', 'edit', 'media'],
        portraitVariant: 'stage',
        targetSectionId: 'recognition',
        answer:
          "Outside code, I co-founded FrameVerse (our campus media club) as Lead Editor & Content Manager using Canva, CapCut, InShot, and Filmora. I also serve as a Placement Coordinator, an active Jeevan Kaushal member, and volunteer with Make A Difference (MAD) supporting children's education.",
      },
      {
        id: 'contact',
        keywords: ['contact', 'email', 'hire', 'reach', 'github', 'linkedin', 'connect', 'mail'],
        portraitVariant: 'about',
        targetSectionId: 'contact',
        answer:
          'You can email me directly at sambasiva.connect@gmail.com, inspect my code on GitHub (sam-1036-3114), or connect on LinkedIn (sambasivarao-gandikota).',
      },
    ] satisfies HologramKnowledgeItem[],
  },
};

