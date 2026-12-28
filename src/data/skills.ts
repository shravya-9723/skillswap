export type SkillCategory =
  | 'Technology'
  | 'Design'
  | 'Communication'
  | 'Creative'
  | 'Business'

export type FilterCategory = 'All' | SkillCategory
export type SkillDifficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export type SkillIconName =
  | 'code'
  | 'layout'
  | 'palette'
  | 'mic'
  | 'film'
  | 'terminal'
  | 'camera'
  | 'trending'
  | 'file-text'

export interface ProjectIdea {
  title: string
  description: string
}

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  difficulty: SkillDifficulty
  description: string
  overview: string
  whoShouldLearn: string
  icon: SkillIconName
  accent: {
    badge: string
    iconBg: string
    iconColor: string
    glow: string
    ring: string
  }
  topics: string[]
  practicalAbilities: string[]
  projectIdeas: ProjectIdea[]
  greatPairings: string[]
  format: string
}

export const SKILL_CATEGORIES: readonly FilterCategory[] = [
  'All',
  'Technology',
  'Design',
  'Communication',
  'Creative',
  'Business',
] as const

export const SKILLS: readonly Skill[] = [
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Technology',
    difficulty: 'Beginner',
    description:
      'Build responsive, accessible websites and interactive web apps using modern HTML, CSS, JavaScript, and React.',
    overview:
      'Web development teaches you how modern websites and applications are structured, styled, and made interactive in the browser. You will move from semantic HTML and fluid CSS layouts to dynamic state management and component architecture with React and TypeScript. By understanding how browsers render pages and respond to user input, you can turn ideas into real projects anyone can open with a link.',
    whoShouldLearn:
      'Students curious about building portfolios, campus web tools, startup prototypes, or pursuing frontend and full-stack software engineering roles.',
    icon: 'code',
    accent: {
      badge: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
      iconBg: 'from-sky-500/30 to-indigo-500/25',
      iconColor: 'text-sky-300',
      glow: 'hover:border-sky-400/45 hover:shadow-[0_24px_60px_-20px_rgba(56,189,248,0.32)]',
      ring: 'border-sky-400/30',
    },
    topics: [
      'Semantic HTML structure & accessible landmarks',
      'Responsive CSS with Flexbox, Grid & fluid spacing',
      'Modern JavaScript fundamentals & DOM events',
      'Component architecture with React & TypeScript',
      'Form handling, client-side validation & local state',
      'Deploying static web apps and debugging browser errors',
    ],
    practicalAbilities: [
      'Convert wireframes into responsive mobile-first layouts',
      'Debug layout overflow, state bugs, and console errors systematically',
      'Build accessible forms, modals, and keyboard-friendly navigation',
      'Ship clean, maintainable React components organized by feature',
    ],
    projectIdeas: [
      {
        title: 'Interactive Student Portfolio',
        description:
          'Build a responsive portfolio site showcasing projects, skills, and a validated contact form.',
      },
      {
        title: 'Study Task & Habit Tracker',
        description:
          'Create a lightweight task tracker with category filters, completion states, and localStorage persistence.',
      },
    ],
    greatPairings: ['UI/UX Design', 'Digital Marketing', 'Technical Writing'],
    format: 'Code reviews, live pair-building, and mini project swaps',
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    category: 'Design',
    difficulty: 'Beginner',
    description:
      'Design intuitive user flows, clean wireframes, and polished interface systems grounded in real usability principles.',
    overview:
      'UI/UX design focuses on how digital products feel, guide decisions, and solve real user problems without friction. It combines research-driven flow planning with crisp visual hierarchy, spacing systems, color contrast, and interactive prototyping. Learning UI/UX helps you think from a user perspective before writing a single line of code.',
    whoShouldLearn:
      'Developers who want sharper interfaces, visual creatives moving into product design, and students interested in designing apps, dashboards, and websites.',
    icon: 'layout',
    accent: {
      badge: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
      iconBg: 'from-violet-500/30 to-fuchsia-500/25',
      iconColor: 'text-violet-300',
      glow: 'hover:border-violet-400/45 hover:shadow-[0_24px_60px_-20px_rgba(139,92,246,0.36)]',
      ring: 'border-violet-400/30',
    },
    topics: [
      'User research basics, goals & task-flow mapping',
      'Low-fidelity wireframing & information architecture',
      'Visual hierarchy, typography scales & contrast ratios',
      'Reusable component libraries & auto-layout in Figma',
      'Interactive prototyping & micro-interaction states',
      'Conducting structured peer usability critiques',
    ],
    practicalAbilities: [
      'Translate ambiguous feature ideas into clear user journeys',
      'Spot usability bottlenecks, clutter, and contrast issues rapidly',
      'Assemble consistent design tokens and reusable UI kits',
      'Present design decisions clearly using user-centered rationale',
    ],
    projectIdeas: [
      {
        title: 'Campus App Onboarding Redesign',
        description:
          'Audit a confusing student app screen and design a cleaner three-step onboarding flow with rationale.',
      },
      {
        title: 'Habit Dashboard Wireframe Kit',
        description:
          'Create a small mobile and desktop component system for tracking weekly study sessions.',
      },
    ],
    greatPairings: ['Web Development', 'Graphic Design', 'Public Speaking'],
    format: 'Figma critiques, redesign workshops, and portfolio feedback',
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    category: 'Design',
    difficulty: 'Beginner',
    description:
      'Craft memorable brand identities, posters, typography pairings, and visual assets with strong composition.',
    overview:
      'Graphic design is the craft of communicating ideas visually through typography, balance, color harmony, and purposeful imagery. Whether designing an event poster, pitch deck, or mini brand identity, strong visual structure instantly shapes how people perceive your message. Mastering the fundamentals works across every design tool from Figma to Illustrator and Canva.',
    whoShouldLearn:
      'Club organizers, aspiring brand designers, content creators, and students who want their slides, posters, and social graphics to look deliberate and sharp.',
    icon: 'palette',
    accent: {
      badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/25',
      iconBg: 'from-fuchsia-500/30 to-pink-500/25',
      iconColor: 'text-fuchsia-300',
      glow: 'hover:border-fuchsia-400/45 hover:shadow-[0_24px_60px_-20px_rgba(217,70,239,0.32)]',
      ring: 'border-fuchsia-400/30',
    },
    topics: [
      'Grid systems, alignment & purposeful negative space',
      'Typography pairing, legibility & focal hierarchy',
      'Color psychology, accessible palettes & contrast',
      'Logo basics, mark geometry & mini brand guidelines',
      'Export specs for print posters vs. digital screens',
    ],
    practicalAbilities: [
      'Build clean visual compositions that guide the reader eye naturally',
      'Select cohesive font and color systems for events or student brands',
      'Prepare crisp, properly sized assets for slides, web, and print',
      'Give and apply constructive layout and typography critiques',
    ],
    projectIdeas: [
      {
        title: 'Campus Event Poster Series',
        description:
          'Design a cohesive poster and square social banner for a fictional workshop using one grid and palette.',
      },
      {
        title: 'Mini Personal Brand Kit',
        description:
          'Create a wordmark, two-color system, typography pair, and clean cover graphic for your portfolio.',
      },
    ],
    greatPairings: ['Digital Marketing', 'Photography', 'UI/UX Design'],
    format: 'Poster teardown sessions, layout challenges, and brand kits',
  },
  {
    id: 'public-speaking',
    name: 'Public Speaking',
    category: 'Communication',
    difficulty: 'Beginner',
    description:
      'Deliver clear, engaging presentations and project pitches with confident pacing, structure, and storytelling.',
    overview:
      'Public speaking turns solid ideas into messages that audiences remember and act on. You will practice organizing talks around a sharp central point, opening with engaging hooks, pacing your voice naturally, and handling live Q&A with calm structure. These skills pay off immediately in class presentations, hackathons, demos, and job interviews.',
    whoShouldLearn:
      'Introverted or experienced students alike who want to pitch projects clearly, speak confidently in interviews, or lead team discussions and workshops.',
    icon: 'mic',
    accent: {
      badge: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
      iconBg: 'from-amber-500/28 to-purple-500/20',
      iconColor: 'text-amber-300',
      glow: 'hover:border-amber-400/40 hover:shadow-[0_24px_60px_-20px_rgba(251,191,36,0.24)]',
      ring: 'border-amber-400/30',
    },
    topics: [
      'Structuring compelling hooks, narratives & takeaways',
      'Vocal clarity, deliberate pauses & pacing control',
      'Designing minimal, supportive presentation slides',
      'Managing nerves & anchoring body language naturally',
      'Handling tough Q&A questions concisely on the spot',
    ],
    practicalAbilities: [
      'Turn technical or complex work into a crisp three-minute pitch',
      'Reduce filler words and maintain steady, engaging cadence',
      'Keep slides uncluttered so the audience stays focused on your voice',
      'Answer unexpected follow-up questions with composure and honesty',
    ],
    projectIdeas: [
      {
        title: 'Two-Minute Project Lightning Talk',
        description:
          'Script, rehearse, and deliver a concise pitch explaining one project problem, build, and lesson learned.',
      },
      {
        title: 'Mock Interview Story Bank',
        description:
          'Prepare three structured 60-second stories highlighting teamwork, debugging, and learning something new.',
      },
    ],
    greatPairings: ['Web Development', 'Digital Marketing', 'UI/UX Design'],
    format: 'Lightning talks, peer feedback circles, and mock pitches',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Creative',
    difficulty: 'Intermediate',
    description:
      'Turn raw footage into cohesive stories through sharp pacing, clean audio mixing, motion graphics, and color.',
    overview:
      'Video editing transforms raw clips and audio recordings into tight, engaging visual stories. Beyond simply cutting footage, great editors shape rhythm, clean distracting background noise, balance exposure and color, and add clear titles or captions that keep viewers watching. It is a foundational skill for explainers, product demos, event recaps, and educational content.',
    whoShouldLearn:
      'Creators, student filmmakers, marketers, and developers who want to record crisp project walkthroughs, tutorials, or short-form storytelling videos.',
    icon: 'film',
    accent: {
      badge: 'bg-rose-500/15 text-rose-200 border-rose-400/25',
      iconBg: 'from-rose-500/28 to-violet-500/25',
      iconColor: 'text-rose-300',
      glow: 'hover:border-rose-400/40 hover:shadow-[0_24px_60px_-20px_rgba(244,63,94,0.28)]',
      ring: 'border-rose-400/30',
    },
    topics: [
      'Media organization, proxy workflows & timeline hygiene',
      'Narrative pacing, J-cuts, L-cuts & rhythmic trimming',
      'Audio cleanup, voice leveling & subtle sound design',
      'Readable captions, lower-thirds & clean title motion',
      'Basic color correction, matching shots & export presets',
    ],
    practicalAbilities: [
      'Cut rambling raw footage into a tight, engaging story arc',
      'Balance spoken voice clearly over subtle background music',
      'Match exposure and white balance across multiple clips',
      'Export crisp, lightweight videos optimized for web and mobile',
    ],
    projectIdeas: [
      {
        title: '60-Second Project Demo Video',
        description:
          'Record a screen walkthrough with voiceover, tighten pauses, add clean callouts, and export for portfolio sharing.',
      },
      {
        title: 'Day-in-the-Life Micro Recap',
        description:
          'Edit 10–15 short phone clips into a cohesive 45-second sequence with balanced audio and natural transitions.',
      },
    ],
    greatPairings: ['Photography', 'Digital Marketing', 'Public Speaking'],
    format: 'Raw-clip edit challenges and side-by-side timeline reviews',
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    category: 'Technology',
    difficulty: 'Beginner',
    description:
      'Automate everyday workflows, analyze datasets, and sharpen problem-solving skills with clean Python code.',
    overview:
      'Python combines readable syntax with a rich ecosystem suited for automation, scripting, data exploration, and backend logic. Learning Python builds strong algorithmic thinking around functions, collections, file handling, and error management. Because code reads close to plain English, students can focus directly on breaking problems into clean, testable steps.',
    whoShouldLearn:
      'First-time programmers, STEM and business students automating spreadsheets or datasets, and web builders interested in scripting and backend fundamentals.',
    icon: 'terminal',
    accent: {
      badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/25',
      iconBg: 'from-indigo-500/30 to-sky-500/25',
      iconColor: 'text-indigo-300',
      glow: 'hover:border-indigo-400/45 hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.36)]',
      ring: 'border-indigo-400/30',
    },
    topics: [
      'Core syntax, data types, loops & readable functions',
      'Lists, dictionaries, sets & clean data modeling',
      'Reading/writing CSV and JSON files safely',
      'Error handling, modular scripts & virtual environments',
      'Fetching public JSON APIs and summarizing results',
      'Introductory data exploration with standard notebooks',
    ],
    practicalAbilities: [
      'Break everyday manual workflows into small reusable scripts',
      'Parse, clean, and summarize structured CSV or JSON datasets',
      'Write defensive code that handles missing values gracefully',
      'Read stack traces and isolate bugs step by step',
    ],
    projectIdeas: [
      {
        title: 'Study Folder File Organizer',
        description:
          'Write a safe CLI script that sorts downloaded PDFs, images, and slides into tidy categorized folders.',
      },
      {
        title: 'Expense CSV Summary Tool',
        description:
          'Analyze a sample expense spreadsheet and print clean totals grouped by category and month.',
      },
    ],
    greatPairings: ['Technical Writing', 'Web Development', 'Digital Marketing'],
    format: 'Guided problem solving, script swaps, and notebook reviews',
  },
  {
    id: 'photography',
    name: 'Photography',
    category: 'Creative',
    difficulty: 'Beginner',
    description:
      'Capture expressive portraits, campus architecture, and product shots by mastering light, framing, and editing.',
    overview:
      'Photography teaches you to notice light, geometry, and timing long before pressing the shutter. By learning exposure balance, intentional framing, natural lighting direction, and restrained color editing, you can elevate everyday scenes using either a smartphone or mirrorless camera. Strong visual taste carries directly into design, filmmaking, and storytelling.',
    whoShouldLearn:
      'Students documenting campus life, designers wanting authentic original imagery, and beginners eager to move past automatic snapshots.',
    icon: 'camera',
    accent: {
      badge: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/25',
      iconBg: 'from-cyan-500/28 to-indigo-500/25',
      iconColor: 'text-cyan-300',
      glow: 'hover:border-cyan-400/40 hover:shadow-[0_24px_60px_-20px_rgba(34,211,238,0.28)]',
      ring: 'border-cyan-400/30',
    },
    topics: [
      'Exposure triangle: aperture, shutter speed & ISO basics',
      'Reading soft window light, golden hour & harsh shadows',
      'Composition rules: leading lines, framing & layering',
      'Clean portrait posing & simple background separation',
      'Non-destructive color, contrast & cropping workflow',
    ],
    practicalAbilities: [
      'Control brightness and motion blur intentionally in varying light',
      'Spot distracting edges and frame cleaner architectural or portrait shots',
      'Edit photos with cohesive natural tones rather than heavy filters',
      'Curate a tight sequence of images that tells a clear visual story',
    ],
    projectIdeas: [
      {
        title: 'Five-Frame Campus Light Study',
        description:
          'Photograph the same building or walkway at morning, midday, and dusk to compare shadow mood.',
      },
      {
        title: 'Natural-Light Desk & Product Shoot',
        description:
          'Style and shoot a simple notebook or gadget setup beside a window using basic reflector bounce.',
      },
    ],
    greatPairings: ['Graphic Design', 'Video Editing', 'Digital Marketing'],
    format: 'Photo walks, lighting breakdowns, and editing walkthroughs',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    category: 'Business',
    difficulty: 'Intermediate',
    description:
      'Grow thoughtful audiences through positioning, content strategy, search fundamentals, and campaign analysis.',
    overview:
      'Digital marketing connects useful products, clubs, and creative projects with the exact people who care about them. You will learn how to articulate clear positioning, structure search-friendly content, plan lightweight launch campaigns, and interpret engagement data honestly without relying on spammy gimmicks. Great marketing starts from understanding real audience needs.',
    whoShouldLearn:
      'Student founders, event leads, writers, designers, and developers who want their projects and portfolios to reach and resonate with real readers.',
    icon: 'trending',
    accent: {
      badge: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/25',
      iconBg: 'from-emerald-500/25 to-sky-500/25',
      iconColor: 'text-emerald-300',
      glow: 'hover:border-emerald-400/40 hover:shadow-[0_24px_60px_-20px_rgba(16,185,129,0.28)]',
      ring: 'border-emerald-400/30',
    },
    topics: [
      'Audience research, pain points & positioning statements',
      'Content pillars & structured editorial planning',
      'Search engine fundamentals (SEO) & clear page titles',
      'Landing page messaging & clear call-to-action flows',
      'Reading engagement metrics honestly without vanity noise',
    ],
    practicalAbilities: [
      'Write concise value propositions tailored to a specific audience',
      'Plan a realistic two-week launch calendar for an event or side project',
      'Audit a landing page for clarity, search structure, and friction',
      'Separate meaningful user actions from superficial impression spikes',
    ],
    projectIdeas: [
      {
        title: 'Side-Project Launch Mini Plan',
        description:
          'Draft a target audience note, key message, and five-post rollout outline for a student app or club.',
      },
      {
        title: 'Landing Page Messaging Audit',
        description:
          'Review a public product homepage and propose sharper headlines, clearer CTAs, and SEO improvements.',
      },
    ],
    greatPairings: ['Graphic Design', 'Video Editing', 'Web Development'],
    format: 'Launch strategy teardowns and content calendar workshops',
  },
  {
    id: 'technical-writing',
    name: 'Technical Writing',
    category: 'Communication',
    difficulty: 'Intermediate',
    description:
      'Translate complex ideas into crisp documentation, README guides, tutorials, and clear project write-ups.',
    overview:
      'Technical writing is the discipline of turning dense processes, codebases, and tools into clear guides that readers can follow without frustration. You will practice organizing information logically, trimming jargon, formatting step-by-step instructions, and writing concise case studies that explain trade-offs honestly. Clear writing multiplies the impact of every engineering or design project.',
    whoShouldLearn:
      'Developers, researchers, designers, and students preparing GitHub READMEs, capstone reports, tutorials, or portfolio case studies.',
    icon: 'file-text',
    accent: {
      badge: 'bg-purple-500/15 text-purple-200 border-purple-400/25',
      iconBg: 'from-purple-500/30 to-sky-500/20',
      iconColor: 'text-purple-300',
      glow: 'hover:border-purple-400/45 hover:shadow-[0_24px_60px_-20px_rgba(168,85,247,0.34)]',
      ring: 'border-purple-400/30',
    },
    topics: [
      'Audience-first planning for guides, docs & READMEs',
      'Structuring setup steps, prerequisites & troubleshooting',
      'Editing aggressively for concise, active, plain language',
      'Formatting scannable Markdown tables, lists & callouts',
      'Writing honest project case studies & architecture summaries',
    ],
    practicalAbilities: [
      'Turn messy project notes into a clean, reproducible README',
      'Simplify dense jargon without losing technical accuracy',
      'Structure step-by-step tutorials that anticipate beginner pitfalls',
      'Explain technical trade-offs clearly to reviewers and teammates',
    ],
    projectIdeas: [
      {
        title: 'GitHub Project README Overhaul',
        description:
          'Rewrite an existing project README with clear overview, setup commands, folder map, and usage examples.',
      },
      {
        title: 'Beginner Setup Mini-Tutorial',
        description:
          'Write a tested, screenshot-friendly walkthrough helping another student install and run a tool from scratch.',
      },
    ],
    greatPairings: ['Python Programming', 'Web Development', 'Public Speaking'],
    format: 'Doc swaps, clarity edits, and case-study outlines',
  },
] as const
