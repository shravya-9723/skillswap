export type SkillCategory =
  | 'Technology'
  | 'Design'
  | 'Communication'
  | 'Creative'
  | 'Business'

export type FilterCategory = 'All' | SkillCategory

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

export interface Skill {
  id: string
  name: string
  category: SkillCategory
  description: string
  overview: string
  icon: SkillIconName
  accent: {
    badge: string
    iconBg: string
    iconColor: string
    glow: string
    ring: string
  }
  topics: string[]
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
    description:
      'Build responsive, accessible websites and interactive web apps using modern HTML, CSS, JavaScript, and React.',
    overview:
      'Learn how to structure semantic layouts, style fluid interfaces, manage state cleanly, and deploy real frontend projects that run smoothly across phones, tablets, and desktops.',
    icon: 'code',
    accent: {
      badge: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
      iconBg: 'from-sky-500/30 to-indigo-500/25',
      iconColor: 'text-sky-300',
      glow: 'hover:border-sky-400/45 hover:shadow-[0_24px_60px_-20px_rgba(56,189,248,0.32)]',
      ring: 'border-sky-400/30',
    },
    topics: ['Semantic HTML & CSS Layouts', 'TypeScript & React Basics', 'Responsive Design & Accessibility'],
    greatPairings: ['UI/UX Design', 'Digital Marketing', 'Technical Writing'],
    format: 'Code reviews, live pair-building, and mini project swaps',
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    category: 'Design',
    description:
      'Design intuitive user flows, clean wireframes, and polished interface systems grounded in real usability principles.',
    overview:
      'Explore information architecture, typographic hierarchy, color contrast, prototyping, and usability critiques so ideas turn into clear, effortless digital experiences.',
    icon: 'layout',
    accent: {
      badge: 'bg-violet-500/15 text-violet-300 border-violet-400/25',
      iconBg: 'from-violet-500/30 to-fuchsia-500/25',
      iconColor: 'text-violet-300',
      glow: 'hover:border-violet-400/45 hover:shadow-[0_24px_60px_-20px_rgba(139,92,246,0.36)]',
      ring: 'border-violet-400/30',
    },
    topics: ['User Flows & Wireframing', 'Design Systems & Components', 'Usability Testing & Critiques'],
    greatPairings: ['Web Development', 'Graphic Design', 'Public Speaking'],
    format: 'Figma critiques, redesign workshops, and portfolio feedback',
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    category: 'Design',
    description:
      'Craft memorable brand identities, posters, typography pairings, and visual assets with strong composition.',
    overview:
      'Master visual balance, grid systems, color theory, and vector illustration to create crisp graphics for campus events, student startups, and digital publications.',
    icon: 'palette',
    accent: {
      badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/25',
      iconBg: 'from-fuchsia-500/30 to-pink-500/25',
      iconColor: 'text-fuchsia-300',
      glow: 'hover:border-fuchsia-400/45 hover:shadow-[0_24px_60px_-20px_rgba(217,70,239,0.32)]',
      ring: 'border-fuchsia-400/30',
    },
    topics: ['Typography & Grid Hierarchy', 'Brand Identity & Color Systems', 'Social & Print Asset Design'],
    greatPairings: ['Digital Marketing', 'Photography', 'UI/UX Design'],
    format: 'Poster teardown sessions, layout challenges, and brand kits',
  },
  {
    id: 'public-speaking',
    name: 'Public Speaking',
    category: 'Communication',
    description:
      'Deliver clear, engaging presentations and project pitches with confident pacing, structure, and storytelling.',
    overview:
      'Practice organizing arguments, designing supportive slide narratives, handling Q&A thoughtfully, and speaking with composure in classrooms, hackathons, and interviews.',
    icon: 'mic',
    accent: {
      badge: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
      iconBg: 'from-amber-500/28 to-purple-500/20',
      iconColor: 'text-amber-300',
      glow: 'hover:border-amber-400/40 hover:shadow-[0_24px_60px_-20px_rgba(251,191,36,0.24)]',
      ring: 'border-amber-400/30',
    },
    topics: ['Story Structure & Hooks', 'Voice Pacing & Presence', 'Demo Day Pitch Practice'],
    greatPairings: ['Web Development', 'Digital Marketing', 'UI/UX Design'],
    format: 'Lightning talks, peer feedback circles, and mock pitches',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Creative',
    description:
      'Turn raw footage into cohesive stories through sharp pacing, clean audio mixing, motion graphics, and color.',
    overview:
      'Learn timeline organization, seamless cuts, sound design fundamentals, captions, and balanced color grading for explainers, reels, event recaps, and portfolio demos.',
    icon: 'film',
    accent: {
      badge: 'bg-rose-500/15 text-rose-200 border-rose-400/25',
      iconBg: 'from-rose-500/28 to-violet-500/25',
      iconColor: 'text-rose-300',
      glow: 'hover:border-rose-400/40 hover:shadow-[0_24px_60px_-20px_rgba(244,63,94,0.28)]',
      ring: 'border-rose-400/30',
    },
    topics: ['Narrative Pacing & Cuts', 'Audio Cleanup & Sound Design', 'Color Grading & Titles'],
    greatPairings: ['Photography', 'Digital Marketing', 'Public Speaking'],
    format: 'Raw-clip edit challenges and side-by-side timeline reviews',
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    category: 'Technology',
    description:
      'Automate everyday workflows, analyze datasets, and sharpen problem-solving skills with clean Python code.',
    overview:
      'Build strong foundations in data structures, scripting, file processing, APIs, and beginner-friendly data analysis notebooks tailored to coursework and practical projects.',
    icon: 'terminal',
    accent: {
      badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/25',
      iconBg: 'from-indigo-500/30 to-sky-500/25',
      iconColor: 'text-indigo-300',
      glow: 'hover:border-indigo-400/45 hover:shadow-[0_24px_60px_-20px_rgba(99,102,241,0.36)]',
      ring: 'border-indigo-400/30',
    },
    topics: ['Core Syntax & Data Structures', 'Task Automation & Scripting', 'Data Exploration Fundamentals'],
    greatPairings: ['Technical Writing', 'Web Development', 'Digital Marketing'],
    format: 'Guided problem solving, script swaps, and notebook reviews',
  },
  {
    id: 'photography',
    name: 'Photography',
    category: 'Creative',
    description:
      'Capture expressive portraits, campus architecture, and product shots by mastering light, framing, and editing.',
    overview:
      'Understand exposure triangles, natural lighting, lens composition, and thoughtful post-processing so every frame tells a clear story—whether using a phone or mirrorless camera.',
    icon: 'camera',
    accent: {
      badge: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/25',
      iconBg: 'from-cyan-500/28 to-indigo-500/25',
      iconColor: 'text-cyan-300',
      glow: 'hover:border-cyan-400/40 hover:shadow-[0_24px_60px_-20px_rgba(34,211,238,0.28)]',
      ring: 'border-cyan-400/30',
    },
    topics: ['Exposure & Natural Light', 'Composition & Framing', 'Color Editing & Curation'],
    greatPairings: ['Graphic Design', 'Video Editing', 'Digital Marketing'],
    format: 'Photo walks, lighting breakdowns, and editing walkthroughs',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    category: 'Business',
    description:
      'Grow thoughtful audiences through positioning, content strategy, search fundamentals, and campaign analysis.',
    overview:
      'Connect creative work with the people who need it by exploring audience research, messaging clarity, SEO essentials, launch planning, and measuring what genuinely resonates.',
    icon: 'trending',
    accent: {
      badge: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/25',
      iconBg: 'from-emerald-500/25 to-sky-500/25',
      iconColor: 'text-emerald-300',
      glow: 'hover:border-emerald-400/40 hover:shadow-[0_24px_60px_-20px_rgba(16,185,129,0.28)]',
      ring: 'border-emerald-400/30',
    },
    topics: ['Audience & Positioning', 'Content & SEO Foundations', 'Campaign Planning & Metrics'],
    greatPairings: ['Graphic Design', 'Video Editing', 'Web Development'],
    format: 'Launch strategy teardowns and content calendar workshops',
  },
  {
    id: 'technical-writing',
    name: 'Technical Writing',
    category: 'Communication',
    description:
      'Translate complex ideas into crisp documentation, README guides, tutorials, and clear project write-ups.',
    overview:
      'Sharpen how you structure step-by-step explanations, organize API or project docs, edit for clarity, and write case studies that help peers understand and adopt your work.',
    icon: 'file-text',
    accent: {
      badge: 'bg-purple-500/15 text-purple-200 border-purple-400/25',
      iconBg: 'from-purple-500/30 to-sky-500/20',
      iconColor: 'text-purple-300',
      glow: 'hover:border-purple-400/45 hover:shadow-[0_24px_60px_-20px_rgba(168,85,247,0.34)]',
      ring: 'border-purple-400/30',
    },
    topics: ['Clear README & Doc Structure', 'Step-by-Step Tutorials', 'Editing for Concise Tone'],
    greatPairings: ['Python Programming', 'Web Development', 'Public Speaking'],
    format: 'Doc swaps, clarity edits, and case-study outlines',
  },
] as const
