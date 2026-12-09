// Portfolio content. Based on the résumé in public/Manoj_Kumar_Mateti_Resume.pdf.
export const profile = {
  name: 'Manoj Kumar Mateti',
  role: 'Senior Software Engineer',
  company: 'Algonox Technologies',
  location: 'Hyderabad, Telangana',
  email: 'manojmateti4444@gmail.com',
  bio: '3+ years building enterprise React and TypeScript apps. Cut dashboard load time from 2.5s to 1.2s and solved 1000+ DSA problems.',
  resume: '/Manoj_Kumar_Mateti_Resume.pdf',
  links: { github: 'https://github.com/manoj-mateti', linkedin: 'https://www.linkedin.com/in/manojmateti/', leetcode: 'https://leetcode.com/manoj445' },
}

// Phrases that rotate in the hero line: "I build ...".
export const phrases = ['scalable web apps', 'reusable UI systems', 'fast web interfaces', 'React dashboards']

// Timeline: start/end are decimal years (Sep 2023 = 2023.67). end: null means "now".
export const experience = [
  {
    company: 'Algonox Technologies Pvt Ltd', role: 'Senior Software Engineer', start: 2023 + 8 / 12, end: null, color: '#3b82f6',
    place: 'Hyderabad, India', period: 'Sep 2023 \u2013 Present',
    summary: 'Frontend engineer on enterprise products, promoted to Senior Software Engineer in Feb 2026. I own the React and TypeScript layer: component architecture, performance, reliability and mentoring.',
    metrics: [['reusable_components', '30+'], ['dashboard_load', '2.5s \u2192 1.2s'], ['prod_incidents', '\u221235%'], ['test_coverage', '+40%']],
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'Jest', 'React Testing Library', 'WebSockets', 'REST APIs'],
    bullets: [
      'Designed and developed 30+ reusable React components using TypeScript, Redux and Ant Design, improving development efficiency by 25% and speeding up feature delivery across projects.',
      'Optimized frontend performance through render profiling and component refactoring, cutting dashboard load time from 2.5s to 1.2s and lowering production defects.',
      'Re-architected the API integration layer with centralized error handling, request interceptors and retry mechanisms, reducing frontend production incidents by 35%.',
      'Led frontend development for key product initiatives, driving technical decisions, implementation strategy and delivery across multiple releases.',
      'Added unit tests with Jest and React Testing Library, raising test coverage by 40% and reducing regression defects.',
      'Improved reliability with error boundaries, loading states and resilient client-side error handling.',
      'Established reusable development patterns, wrote technical documentation and mentored 4 frontend engineers.',
      'Worked closely with product managers, UX designers and backend engineers to turn complex requirements into scalable frontend solutions.',
    ],
    children: [
      { name: 'Senior Software Engineer', role: 'Senior Software Engineer (Promoted)', start: 2026 + 1 / 12, end: null, when: 'Feb 2026 \u2013 Present', text: 'Promoted after leading frontend delivery, technical decisions and mentoring across the team.' },
      { name: 'Software Engineer', role: 'Software Engineer', start: 2023 + 8 / 12, end: 2026 + 1 / 12, when: 'Sep 2023 \u2013 Feb 2026', text: 'Built reusable components, improved performance and reliability, and raised test coverage.' },
    ],
  },
]

export const projects = [
  {
    title: 'Eclat Hospital', cat: 'Healthcare', badge: 'Client project', tagline: 'Healthcare operations platform serving 3,000+ users.',
    blurb: 'A client-facing platform with secure, permission-based experiences, live operational dashboards and a highly configurable data table reused across modules.',
    points: [
      'Role-based access control for secure, permission-based user experiences.',
      'Real-time dashboards over WebSockets: reconciliation metrics and business KPIs update instantly, no refresh.',
      'Configurable DataTable: column reordering and visibility, advanced filtering, global search, sorting, pagination and reusable table configs.',
    ],
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'WebSockets'],
  },
  {
    title: 'HDFC Bank \u00B7 Document Processing', cat: 'Fintech', badge: 'Client project', tagline: 'Intelligent document processing platform.',
    blurb: 'A client-facing app where operations teams train and manage document templates, with an annotation module that feeds the ML pipeline.',
    points: [
      'Image cropping and annotation module that helps ML pipelines improve template detection and extraction accuracy.',
      'Training interface for operations teams to create, validate and manage document templates.',
      'Faster onboarding of new document formats and better processing accuracy for future ingestions.',
    ],
    tags: ['React', 'TypeScript', 'Redux Toolkit'],
  },
]

// Skill clusters for the bubble field and the cards below it.
export const skillGroups = [
  { id: 'lang', name: 'Languages', sub: 'Daily drivers', color: '#8b5cf6', icon: 'code', items: ['JavaScript', 'TypeScript'] },
  { id: 'front', name: 'Frontend', sub: 'Interfaces people enjoy', color: '#14b8a6', icon: 'monitor', items: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Ant Design'] },
  { id: 'back', name: 'Backend', sub: 'Enough to ship end to end', color: '#3b82f6', icon: 'database', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { id: 'tools', name: 'Build & Testing', sub: 'Shipping safely', color: '#f59e0b', icon: 'wrench', items: ['Git', 'GitHub', 'Webpack', 'Vite', 'npm', 'Postman', 'Jira', 'Jest', 'Testing Library'] },
  { id: 'concepts', name: 'Concepts', sub: 'What makes apps feel fast', color: '#ec4899', icon: 'bot', items: ['Web performance', 'SSR', 'Accessibility', 'Responsive design', 'Code splitting', 'Lazy loading'] },
  { id: 'cs', name: 'Core CS', sub: 'The fundamentals', color: '#22c55e', icon: 'code', items: ['DSA', 'System design', 'Browser internals'] },
]

export const about = {
  intro: 'I\u2019m passionate about delivering seamless experiences to end users and building scalable, maintainable and high-quality applications, from architecture to implementation.',
  summary: 'Senior Software Engineer at Algonox Technologies with 3+ years of experience building scalable web applications and enterprise-grade frontend systems in React and TypeScript. I design reusable UI architecture, tune performance and modernize legacy codebases.',
  detail: 'Day to day: React, TypeScript, Redux Toolkit, Ant Design and Tailwind, tested with Jest and React Testing Library.',
  aiView: {
    title: 'Engineering in the age of AI',
    text: 'Think of AI as a smart junior developer: knowledgeable, but short on real-world experience. My job is to validate, debug and harden its code for production, and to use it to raise engineering productivity.',
    steps: [
      { label: 'Validate', detail: 'Does it actually do what\u2019s needed?', icon: 'check' },
      { label: 'Debug', detail: 'Find the real cause, not just the symptom', icon: 'bug' },
      { label: 'Harden', detail: 'Make it ready for production', icon: 'shield' },
    ],
  },
  building: 'Exploring AI agents and RAG pipelines alongside my frontend work.',
  education: { school: 'Vaageswari College of Engineering', degree: 'B.Tech \u00B7 Civil Engineering', start: 'Aug 2019', end: 'Jun 2022', grade: 'Karimnagar, Telangana' },
  problemSolver: '1000+ DSA problems solved across LeetCode and Codeforces.',
  stats: [
    { value: 3, suffix: '+', label: 'Years of experience', detail: 'Enterprise React and TypeScript' },
    { value: 1000, suffix: '+', label: 'DSA problems solved', detail: 'LeetCode and Codeforces' },
    { value: 30, suffix: '+', label: 'Reusable components', detail: 'Shared across multiple projects' },
    { value: 5000, suffix: '+', label: 'Users served', detail: 'Apps I’ve built for 5000+ users' },
  ],
}

// Phrases shown in the scrolling band between the hero and About.
export const roles = ['frontend engineering', 'react applications', 'typescript', 'web performance', 'reusable components', 'design systems']

// Fit finder: each need maps to a rule with evidence from the résumé.
export const fitNeeds = [
  { id: 'ui', label: 'Reusable UI systems', evidence: ['Designed and built 30+ reusable React components with TypeScript, Redux and Ant Design.', 'Improved development efficiency by 25% across multiple projects.'] },
  { id: 'perf', label: 'Web performance', evidence: ['Render profiling and component refactoring cut dashboard load time from 2.5s to 1.2s.', 'Code splitting, lazy loading and SSR in the toolbox.'] },
  { id: 'reliability', label: 'Reliability', evidence: ['Re-architected the API layer with centralized errors, interceptors and retries: 35% fewer frontend incidents.', 'Error boundaries and resilient loading states.'] },
  { id: 'testing', label: 'Testing culture', evidence: ['Jest and React Testing Library suites raised test coverage by 40%.', 'Fewer regression defects during releases.'] },
  { id: 'state', label: 'State management', evidence: ['Redux Toolkit across enterprise products with complex shared state.', 'Centralized API integration layer.'] },
  { id: 'realtime', label: 'Real-time dashboards', evidence: ['WebSocket dashboards for reconciliation metrics and KPIs, no manual refresh.', 'Configurable DataTable used across modules.'] },
  { id: 'enterprise', label: 'Enterprise apps', evidence: ['Eclat Hospital: 3,000+ users with role-based access control.', 'HDFC Bank: document processing platform with an annotation and template training UI.'] },
  { id: 'lead', label: 'Leadership & mentoring', evidence: ['Led frontend delivery and technical decisions across multiple releases.', 'Mentored 4 frontend engineers; promoted to Senior Software Engineer in 2026.'] },
  { id: 'dsa', label: 'Problem solving', evidence: ['1000+ DSA problems solved on LeetCode and Codeforces.', 'Frontend system design and browser internals.'] },
]
