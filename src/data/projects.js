// To add a live link or change a status after finishing a task,
// edit the matching entry below. Nothing else needs to change.
//
// category: 'internship' | 'personal' | 'course' | 'academic'
// status:   'Live' | 'Up next' | 'Planned' | 'Completed' | 'In progress'

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'personal', label: 'Personal Projects' },
  { id: 'internship', label: 'Future Interns' },
  { id: 'academic', label: 'Academic' },
  { id: 'course', label: 'Courses' },
]

export const projects = [
  {
    id: 'staybnb',
    category: 'personal',
    step: 'Web app',
    when: 'Dec 2026',
    title: 'Staybnb, a property rental marketplace',
    status: 'Completed',
    description:
      'A managed marketplace with four roles. Guests search and book, hosts list properties through a five-step wizard, and admins approve host applications. Every booking moves through a strict status flow with pricing calculated on the server, and every login, role change and booking change is written to an audit log.',
    stack: ['ASP.NET Core MVC', '.NET 10', 'C#', 'EF Core', 'SQL Server', 'Bootstrap'],
    links: [
      { label: 'Source code', href: 'https://github.com/sufiyaansafy/Staybnb' },
    ],
  },
  {
    id: 'pims',
    category: 'personal',
    step: 'Desktop app',
    when: 'Dec 2026',
    title: 'Pharmacy inventory and point of sale',
    status: 'Completed',
    description:
      'A desktop system that replaces an independent pharmacy’s paper records. Administrators manage medicines, suppliers and staff, while cashiers see only the till and a stock check, because the admin screens are never built for a till account. Reports cover sales, reorder levels and stock about to expire.',
    stack: ['Java', 'Swing', 'JDBC', 'MySQL'],
    links: [
      { label: 'Source code', href: 'https://github.com/sufiyaansafy/Pharmacy-Inventory-Management-System' },
    ],
  },
  {
    id: 'pantrypal',
    category: 'personal',
    step: 'Android app',
    when: 'Sep 2026',
    title: 'Pantry Pal, cook with what you have',
    status: 'Completed',
    description:
      'An Android app that tracks the ingredients you have at home and suggests only the recipes you can cook in full. The matching engine resolves plurals and local names, converts every quantity to a common base unit before comparing, and never measures weight against volume.',
    stack: ['Java', 'Android', 'Supabase', 'PostgreSQL', 'JUnit'],
    links: [
      { label: 'Source code', href: 'https://github.com/sufiyaansafy/PantryPal' },
    ],
  },
  {
    id: 'fs-01',
    category: 'internship',
    step: 'Task 1',
    when: '20 to 27 Oct 2026',
    title: 'Personal portfolio website',
    status: 'Live',
    description:
      'The site you’re on. A React portfolio pre-rendered to plain HTML so search engines can read it, with a responsive, high-contrast design and a contact form that saves messages to Supabase and emails me through an Edge Function.',
    stack: ['React', 'Vite', 'Supabase', 'Edge Functions', 'CSS'],
    links: [
      { label: 'Source code', href: 'https://github.com/sufiyaansafy/FUTURE_FS_01' },
    ],
  },
  {
    id: 'fs-02',
    category: 'internship',
    step: 'Task 2',
    when: '28 Oct to 4 Nov 2026',
    title: 'Mini CRM for an optometry practice',
    status: 'Live',
    description:
      'A lead manager for Focal Point Optometry, a demo practice. Requests from a “Book an eye test” form become leads that staff move from new to contacted to converted, with notes, follow-up dates, email alerts and a view-only demo login.',
    stack: ['React', 'Supabase Auth', 'PostgreSQL', 'Row Level Security', 'Edge Functions', 'Resend'],
    links: [
      { label: 'Live demo', href: 'https://focal-point-crm.vercel.app' },
      { label: 'Source code', href: 'https://github.com/sufiyaansafy/FUTURE_FS_02' },
    ],
  },
  {
    id: 'fs-03',
    category: 'internship',
    step: 'Task 3',
    when: '4 to 11 Nov 2026',
    title: 'Local business website and pitch',
    status: 'Live',
    description:
      'A website for Akhalwayas Signet, a takeaway in Lenasia, pitched to the owner. A 3D version of the shop’s sign, a Dagwood that comes apart layer by layer as you scroll, and the full menu with an order bag that sends orders straight to the shop on WhatsApp.',
    stack: ['React', 'Vite', 'Three.js', 'WebGL', 'CSS'],
    links: [
      { label: 'Live site', href: 'https://akhalwayas-signet.vercel.app' },
      { label: 'Source code', href: 'https://github.com/sufiyaansafy/FUTURE_FS_03' },
    ],
  },
  {
    id: 'medistock',
    category: 'academic',
    step: 'Capstone',
    when: 'Sep to Nov 2026',
    title: 'MediStock, prescription and pharmacy stock platform',
    status: 'Completed',
    description:
      'My final-year capstone, built by a team of six: an Android app for patients, an Express and MongoDB API, and a web portal for pharmacy staff. I built the patient dashboard, the notifications screen and the medicine inventory and stock verification features, working across the Android app and the backend. The team worked on feature branches merged into a shared develop branch through pull requests, and presented the finished system to a panel. The repository is private to the team; code and screenshots available on request.',
    stack: ['Java', 'Android', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    links: [],
  },
  {
    id: 'academic',
    category: 'academic',
    step: 'Richfield',
    when: '2024 to 2026',
    title: 'Academic programming projects',
    status: 'Completed',
    description:
      'Coursework applications in four languages, spanning object-oriented design, SQL-backed data management and web front ends.',
    stack: ['Java', 'C#', 'Python', 'C++', 'SQL'],
    links: [],
  },
  {
    id: 'fcc',
    category: 'course',
    step: 'freeCodeCamp',
    when: 'Front End Development certification',
    title: 'Front-end web applications',
    status: 'Completed',
    description:
      'A series of responsive, interactive browser apps built to earn the certification, applying semantic markup, Flexbox and Grid layouts, and DOM manipulation.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    links: [],
  },
  {
    id: 'ibm',
    category: 'course',
    step: 'IBM',
    when: 'AI Fundamentals with Capstone Project',
    title: 'Machine learning model',
    status: 'Completed',
    description:
      'Designed, trained and evaluated a machine learning model as the capstone of the course, covering data preparation, model training and performance evaluation.',
    stack: ['Python', 'Machine learning'],
    links: [],
  },
  {
    id: 'scrimba',
    category: 'course',
    step: 'Scrimba',
    when: 'Full Stack Developer Career Path',
    title: 'Full stack applications',
    status: 'In progress',
    description:
      'React applications built with component-based architecture, state management and REST API integration.',
    stack: ['React', 'JavaScript', 'REST APIs'],
    links: [],
  },
]
