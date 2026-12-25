export const profile = {
  name: 'Simon-Wisdom Ogar',
  shortName: 'Simon-Wisdom',
  headline:
    'Software engineer building mobile apps with Flutter and web apps with React.',
  intro:
    'Software Engineering graduate from Topfaith University with a Second Class Upper. I build apps that work for real users, from local-first mobile tools to responsive websites, and I am looking for my first full-time role.',
  email: 'wisdomogpro2@gmail.com',
  github: 'https://github.com/simon-wisdom',
  linkedin: 'https://www.linkedin.com/in/simon-wisdom-ogar-50b270321/',
}

export interface Project {
  slug: string
  title: string
  tagline: string
  summary: string[]
  stack: string[]
  repo: string
  live: string
  screenshots: string[] // images in public/screenshots, e.g. '/screenshots/home.png'
}

export const projects: Project[] = [
  {
    slug: 'sme-sales-cashflow-tracker',
    title: 'SME Sales, Cashflow and Price Tracker',
    tagline:
      'An Android-first app that helps small businesses record sales, track cashflow and watch price changes.',
    summary: [
      'My B.Sc. final year project. One confirmed sale creates a transaction, deducts stock from inventory and adds an income entry to the cashflow record.',
      'It is local-first, so it keeps working with poor connectivity. It has ten modules, including a dashboard, inventory, price tracking from a market price API, business insights and an alerts engine with 57 rule-based scenarios.',
      'All nine functional test scenarios passed.',
    ],
    stack: ['Flutter', 'Dart', 'SQLite'],
    repo: 'https://github.com/simon-wisdom/sme-sales-cashflow-tracker',
    live: 'https://sme-sales-cashflow-tracker.vercel.app/',
    screenshots: [],
  },
  {
    slug: 'colabo',
    title: 'Colabo',
    tagline: 'A social app for groups and communities.',
    summary: [
      'Colabo brings people together in Groups and Spaces, with polls, Secret Rooms and a group wallet.',
      'Built with Flutter and Dart, using Cursor and Claude as development tools.',
    ],
    stack: ['Flutter', 'Dart'],
    repo: '',
    live: 'https://colabo-pink.vercel.app/#/welcome',
    screenshots: [],
  },
  {
    slug: 'susan-ohio-foundation',
    title: 'Susan Ohio Foundation Website',
    tagline: 'A website for the Susan Ohio Foundation.',
    summary: [
      'First built with plain HTML and CSS, then rebuilt in React with Vite.',
      'TODO: one line on who the foundation is and what visitors can do on the site.',
    ],
    stack: ['React', 'Vite', 'CSS'],
    repo: '',
    live: 'https://susan-ohio-foundation-bkmonsna5-simon-wisdoms-projects.vercel.app/',
    screenshots: [],
  },
  {
    slug: 'code-online-camp',
    title: 'Code Online Camp',
    tagline: 'TODO: one line on what Code Online Camp is.',
    summary: ['TODO: what it is, who it is for and what you built.'],
    stack: ['Flutter'],
    repo: '',
    live: 'https://codeonlinecamp.vercel.app/',
    screenshots: [],
  },
]

export const education = {
  school: 'Topfaith University',
  course: 'B.Sc. Software Engineering',
  result: 'Second Class Upper',
  date: 'October 2026',
}

export const internships = [
  {
    place: 'Bigstack Technologies Ltd',
    role: 'Intern',
    city: 'Calabar',
    period: 'March 2025 to August 2025',
    note: 'Built responsive web interfaces with HTML, CSS, JavaScript and React. Worked with Python, web scraping and MySQL, and used Git and GitHub to collaborate.',
  },
  {
    place: 'Aptech Computer Education',
    role: 'Intern',
    city: 'Calabar',
    period: 'August 2024 to October 2024',
    note: 'Developed applications in Python and designed and managed relational databases with MySQL.',
  },
  {
    place: 'Pacific College',
    role: 'Intern',
    city: 'Calabar',
    period: 'July 2023 to October 2023',
    note: 'Diagnosed and repaired hardware and software issues, and installed and configured operating systems and software.',
  },
]

export const certifications = [
  {
    title: 'KPMG UK: Audit Job Simulation',
    issuer: 'Forage',
    link: 'https://www.theforage.com/completion-certificates/M5Hbs7p5wJBCofkDL/B4ipzwbKs2KSCFujT_M5Hbs7p5wJBCofkDL_6b0163e4c3d488abab694d44_1796988660531_completion_certificate.pdf',
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'Dart', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
  { group: 'Frameworks', items: ['Flutter', 'React'] },
  { group: 'Databases', items: ['MySQL', 'SQLite'] },
  { group: 'Tools and design', items: ['Git', 'GitHub', 'Figma', 'UI design', 'UX design'] },
]