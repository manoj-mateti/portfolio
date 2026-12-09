// Portfolio content. Based on the résumé in public/Manoj_Kumar_Mateti_Resume.pdf (2026 version).
// The previous résumé and content are kept in backup/.
export const profile = {
  name: 'Manoj Kumar Mateti',
  role: 'Senior Software Engineer',
  company: 'Algonox Technologies',
  location: 'Hyderabad, Telangana',
  email: 'manojmateti4444@gmail.com',
  bio: '3+ years building scalable web apps with React and TypeScript across 4 domains. Cut delivery cycles from 2 days to 0.5 day and improved initial page load by 55%.',
  resume: '/Manoj_Kumar_Mateti_Resume.pdf',
  links: { github: 'https://github.com/manoj-mateti', linkedin: 'https://www.linkedin.com/in/manojmateti/', leetcode: 'https://leetcode.com/manoj445' },
}

// Phrases that rotate in the hero line: "I build ...".
export const phrases = ['scalable web apps', 'low-code platforms', 'fast web interfaces', 'secure frontends']

// Timeline: start/end are decimal years (Sep 2023 = 2023.67). end: null means "now".
export const experience = [
  {
    company: 'Algonox Technologies', role: 'Senior Software Engineer', start: 2023 + 8 / 12, end: null, color: '#3b82f6',
    place: 'Hyderabad, India', period: 'Sep 2023 – Present',
    summary: 'Frontend engineer on enterprise products, promoted to Senior Software Engineer in Feb 2026. I own core frontend platform work across performance, security, dynamic configuration and embedded experiences.',
    metrics: [['page_load', '−55%'], ['pre_login_bundle', '−51%'], ['delivery_cycle', '2d → 0.5d'], ['domains', '4']],
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'GraphQL', 'Apollo Client', 'Sentry', 'Jest', 'React Testing Library'],
    bullets: [
      'Architected an enterprise low-code platform with reactive state management, dynamic binding and GraphQL / Apollo Client APIs, cutting delivery cycles from 2 days to 0.5 day (70%+ reduction).',
      'Improved initial page load time by 55% with aggressive caching and a 51% smaller pre-login bundle, with major LCP and FCP gains.',
      'Built a config-driven dashboard engine with React and JSON schemas, so UI changes ship from the backend without frontend redeployments.',
      'Migrated a large legacy enterprise system to React, TypeScript and Redux Toolkit, establishing a modular frontend architecture.',
      'Integrated Sentry tracing and profiling and built an internal observability framework to surface UI bottlenecks.',
      'Hardened embeddable iframe integrations with CSP frame-ancestors and secure postMessage protocols.',
    ],
    children: [
      {
        name: 'Senior Software Engineer', role: 'Senior Software Engineer (Frontend)', start: 2026 + 1 / 12, end: null, when: 'Feb 2026 – Present',
        text: 'Platform-level frontend work: the low-code platform and its tooling, the data platform server and white-labeling.',
        metrics: [['delivery_cycle', '2d → 0.5d']],
        tags: ['Low-Code', 'GraphQL', 'Apollo Client', 'graphql-codegen', 'Typed-RPC', 'Harness'],
        bullets: [
          'Architected and developed an enterprise low-code platform with reactive state management, dynamic binding and integrated GraphQL / Apollo Client APIs, cutting delivery cycles from 2 days to 0.5 day (70%+ reduction).',
          'Redesigned the data platform server with a unified single-schema architecture across diverse asset types, using graphql-codegen and typed-RPC to eliminate contract drift and boost query throughput.',
          'Developed a zero-rebuild runtime environment-variable injection system using Harness pipelines, reducing deploys to lightweight restarts.',
          'Engineered an in-house low-code tracing and debugging suite capturing real-time action traces, state reactivity streams, network waterfalls, runtime errors and cyclomatic complexity metrics.',
          'Architected a scalable white-labeling framework enabling runtime client branding, dynamic vanity URLs and centralized theming.',
        ],
      },
      {
        name: 'Software Engineer', role: 'Software Engineer (Frontend)', start: 2023 + 8 / 12, end: 2026 + 1 / 12, when: 'Sep 2023 – Jan 2026',
        text: 'Owned core frontend platform initiatives around performance, security, dynamic configuration and embedded experiences.',
        metrics: [['page_load', '−55%'], ['pre_login_bundle', '−51%']],
        tags: ['React', 'TypeScript', 'Redux Toolkit', 'Sentry', 'Web Workers'],
        bullets: [
          'Improved initial page load time by 55% via aggressive caching, a 51% reduction in pre-login bundle size and eliminating redundant chunking, driving significant LCP and FCP gains.',
          'Engineered a secure auto-logout system with cross-tab idle detection using Web Worker timers and heartbeat synchronization, keeping sessions safe without impacting INP.',
          'Built a config-driven dashboard rendering engine using React and JSON schemas, with an auto-placement algorithm that arranges widgets of different sizes, allowing UI changes from the backend without frontend redeployments.',
          'Implemented a Levenshtein-based fuzzy search with dynamic precision filtering, validated at 15k-team dataset scale.',
          'Migrated a large legacy enterprise system to React, TypeScript and Redux Toolkit, using a comprehensive migration checklist to establish a modular frontend architecture.',
          'Integrated Sentry React Browser for tracing and profiling and built an internal observability framework, surfacing UI bottlenecks and streamlining developer debugging cycles.',
          'Hardened embeddable iframe integrations using CSP frame-ancestors, secure postMessage protocols and unified analytics tracking.',
          'Automated Sentry source-map uploads across environments, unlocking de-obfuscated stack traces and cutting bug discovery time in production.',
        ],
      },
    ],
  },
]

export const projects = [
  {
    title: 'Haggl', cat: 'AI', badge: 'Project', tagline: 'Agentic-commerce marketplace where AI agents negotiate prices.',
    blurb: 'AI agents negotiate prices for buyers and sellers, with limits enforced in code so an agent can never go beyond the bounds a user sets. PayPal Checkout settles the agreed deal.',
    points: [
      'AI agents negotiate prices on behalf of buyers and sellers.',
      'Price limits are enforced in code, so agents can never exceed user-set bounds.',
      'PayPal Checkout settles agreed deals end to end, from negotiation to payment.',
    ],
    tags: ['Node.js', 'Gemini API', 'PayPal'],
  },
]

// Skill clusters for the bubble field and the cards below it.
export const skillGroups = [
  { id: 'lang', name: 'Languages & Core', sub: 'Daily drivers', color: '#8b5cf6', icon: 'code', items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'GraphQL'] },
  { id: 'front', name: 'Frameworks & Libraries', sub: 'Interfaces people enjoy', color: '#14b8a6', icon: 'monitor', items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Redux Toolkit', 'Apollo Client', 'Zod', 'Tailwind CSS'] },
  { id: 'tools', name: 'Tooling & Infra', sub: 'Shipping safely', color: '#f59e0b', icon: 'wrench', items: ['GraphQL Codegen', 'Typed-RPC', 'Webpack', 'Vite', 'Sentry', 'Jest', 'Testing Library', 'Git', 'Harness'] },
  { id: 'concepts', name: 'Architecture & Security', sub: 'Built to last', color: '#ec4899', icon: 'shield', items: ['Low-code systems', 'Performance profiling', 'Micro-frontends', 'Web security', 'CSP', 'XSS', 'CSRF'] },
]

export const about = {
  intro: 'I’m passionate about delivering seamless experiences to end users and building scalable, maintainable and high-quality applications, from architecture to implementation.',
  summary: 'Product-focused Senior Software Engineer at Algonox Technologies with 3+ years of experience building scalable web applications across 4 different domains with React and TypeScript. I collaborate across functions, lean on AI to accelerate development, and care about responsive interfaces, performance, security and scalability.',
  detail: 'Day to day: React, TypeScript, Redux Toolkit, GraphQL and Apollo Client, tested with Jest and React Testing Library.',
  aiView: {
    title: 'Engineering in the age of AI',
    text: 'Think of AI as a smart junior developer: knowledgeable, but short on real-world experience. My job is to validate, debug and harden its code for production, and to use it to raise engineering productivity.',
    steps: [
      { label: 'Validate', detail: 'Does it actually do what’s needed?', icon: 'check' },
      { label: 'Debug', detail: 'Find the real cause, not just the symptom', icon: 'bug' },
      { label: 'Harden', detail: 'Make it ready for production', icon: 'shield' },
    ],
  },
  building: 'Exploring AI agents and RAG pipelines alongside my frontend work.',
  education: { school: 'Jawaharlal Nehru Technological University Hyderabad (JNTUH)', degree: 'B.Tech · Civil Engineering', start: '2019', end: '2022', grade: '6.8 CGPA' },
  problemSolver: '1000+ DSA problems solved across LeetCode and Codeforces.',
  stats: [
    { value: 3, suffix: '+', label: 'Years of experience', detail: 'Across 4 different domains' },
    { value: 55, suffix: '%', label: 'Faster page load', detail: 'Initial load, via caching and a smaller bundle' },
    { value: 70, suffix: '%+', label: 'Shorter delivery cycles', detail: 'From 2 days to 0.5 day on the low-code platform' },
    { value: 1000, suffix: '+', label: 'DSA problems solved', detail: 'LeetCode and Codeforces' },
  ],
}

// Phrases shown in the scrolling band between the hero and About.
export const roles = ['frontend engineering', 'react applications', 'typescript', 'graphql', 'web performance', 'low-code platforms']

// Fit finder: each need maps to a rule with evidence from the résumé.
export const fitNeeds = [
  { id: 'perf', label: 'Web performance', evidence: ['Initial page load improved by 55% through aggressive caching and a 51% smaller pre-login bundle.', 'Significant LCP and FCP gains, plus performance profiling.'] },
  { id: 'platform', label: 'Low-code & internal platforms', evidence: ['Architected a low-code platform that cut delivery cycles from 2 days to 0.5 day.', 'Built an in-house tracing and debugging suite for it.'] },
  { id: 'config', label: 'Config-driven UI', evidence: ['Dashboard rendering engine driven by JSON schemas, so UI changes ship from the backend.', 'White-labeling framework with runtime branding and centralized theming.'] },
  { id: 'api', label: 'GraphQL & API contracts', evidence: ['GraphQL and Apollo Client across the low-code platform.', 'Unified single-schema design with graphql-codegen and typed-RPC to eliminate contract drift.'] },
  { id: 'security', label: 'Frontend security', evidence: ['Secure auto-logout with cross-tab idle detection using Web Worker timers.', 'CSP frame-ancestors and secure postMessage for embeddable iframes.'] },
  { id: 'observability', label: 'Observability & debugging', evidence: ['Sentry tracing and profiling with an internal observability framework.', 'Automated source-map uploads for readable production stack traces.'] },
  { id: 'migration', label: 'Legacy modernization', evidence: ['Migrated a large legacy enterprise system to React, TypeScript and Redux Toolkit.', 'Established a modular frontend architecture using a migration checklist.'] },
  { id: 'ai', label: 'AI & agents', evidence: ['Haggl: an agentic-commerce marketplace where AI agents negotiate prices.', 'Uses AI to accelerate development and solve engineering problems.'] },
  { id: 'dsa', label: 'Problem solving', evidence: ['1000+ DSA problems solved on LeetCode and Codeforces.', 'Levenshtein-based fuzzy search validated at 15k-team scale.'] },
]
