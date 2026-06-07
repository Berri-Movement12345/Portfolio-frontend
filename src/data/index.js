// ─── Developer Info ───────────────────────────────────
export const developerInfo = {
  name: 'Mixzy',
  title: 'Full Stack Developer',
  email: 'godswillm23456@gmail.com',
  whatsappNumber: '2349155013218',
  location: '193 Oremeje Street, Meiran, Lagos',
  availability: 'Open to new projects',
  bio: "I'm a full-stack engineer with a passion for building digital products that are fast, accessible, and beautiful. I specialize in crafting end-to-end solutions using modern JavaScript ecosystems.",
  longBio: "From pixel-perfect interfaces to robust backend architectures, I bring ideas to life with clean code and thoughtful design. When I'm not coding, I write about web development, contribute to open source, and explore generative art.",
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  dribbble: 'https://dribbble.com',
  resumeUrl: '/resume.pdf',
}

// ─── Stats ────────────────────────────────────────────
export const stats = [
  { id: 1, value: 2, suffix: '', label: 'Projects Delivered' },
  { id: 2, value: 2, suffix: '', label: 'API Clients' },
  { id: 3, value: 2, suffix: '', label: 'Years Experience' },
  { id: 4, value: 12, suffix: 'k', label: 'GitHub Stars' },
]

// ─── Tech Marquee ─────────────────────────────────────
export const techStack = [
  'React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose',
  'Tailwind CSS', 'CSS', 'Axios', 'REST API', 'Redux',
]

// ─── Projects ─────────────────────────────────────────
export const projects = [
  {
    id: '1',
    slug: 'jau-foods',
    title: 'Jau Foods',
    category: 'fullstack',
    tags: ['E-Commerce', 'Food & Beverage'],
    description:
      'Full-stack e-commerce platform for JauFoods—honouring Nigerian culinary heritage with streamlined online ordering and mobile-first checkout.',
    longDescription:
      'Built for Jecinta Ugochukwu and the JauFoods brand, this platform highlights signature menus, seasonal offerings, and a frictionless ordering experience tuned for mobile-first customers across Nigeria.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    image: '/projects/jaufoods.png',
    gallery: ['/projects/jaufoods.png'],
    liveUrl: 'https://jaufoods.com.ng',
    githubUrl: 'https://github.com/jaufoods',
    featured: true,
    features: [
      'Story-driven menu showcasing tradition and innovation',
      'Optimized online ordering and checkout',
      'Mobile-first UX for repeat customers',
      'Inventory-aware product availability',
      'Analytics dashboard for order growth tracking',
    ],
    challenges:
      'Balancing rich food storytelling with fast load times and a checkout flow optimised for repeat customers on mobile networks.',
    gradient: 'from-[#1a2a1a] to-[#2d4a2d]',
  },
  {
    id: '2',
    slug: 'we-are-not-thugs',
    title: 'We Are Not Thugs',
    category: 'fullstack',
    tags: ['Streetwear', 'E-Commerce'],
    description:
      'Streetwear e-commerce and brand platform for We Are Not Thugs—bold storytelling, limited-drop merchandising, and a fast immersive storefront.',
    longDescription:
      'Developed for founder Rector Pasca, this site challenges stereotypes through editorial content, campaign galleries, and commerce built for a culture-driven streetwear audience.',
    tech: ['React', 'CSS', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    image: '/projects/wearenotthugs.png',
    gallery: ['/projects/wearenotthugs.png'],
    liveUrl: 'https://wearenotthugs.com',
    githubUrl: 'https://github.com/wearenotthugs',
    featured: true,
    features: [
      'High-impact lookbook and campaign galleries',
      'Streetwear e-commerce with drop-style merchandising',
      'Bold typography and motion-led brand storytelling',
      'Community-driven content sections',
      'Performance-optimized media delivery',
    ],
    challenges:
      'Translating disruptive street culture into a premium digital experience without sacrificing speed. Edgy design systems, bold messaging modules, and optimized assets keep the site fast while reinforcing urban fashion credibility.',
    gradient: 'from-primary-deep to-primary',
  },
  {
    id: '3',
    slug: 'detobanis-com',
    title: 'Detobanis',
    category: 'fullstack',
    tags: ['Luxury', 'Fashion'],
    description:
      'Luxury fashion e-commerce for Detobanis—editorial lookbooks, flagship collections, and a refined purchase journey for a global audience.',
    longDescription:
      'Built for Omotosho Babatunde Israel and the Detobanis house, the platform showcases tailoring, flagship pieces, and premium product storytelling with performance-focused delivery.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    image: '/projects/detobanis.png',
    gallery: ['/projects/detobanis.png'],
    liveUrl: 'https://detobanis.com',
    featured: true,
    features: [
      'Luxury lookbook and flagship collection highlights',
      'Influencer-ready product presentation',
      'Premium checkout and brand storytelling',
      'SEO-optimized collection pages',
      'Scalable CMS-ready architecture',
    ],
    challenges:
      'Balancing opulent visual design with elite performance standards. The result is a timeless luxury experience that showcases craftsmanship while remaining fast, accessible, and conversion-focused.',
    gradient: 'from-[#0f2847] to-[#1a3a5c]',
  },
]

// ─── Skills ───────────────────────────────────────────
export const skillCategories = [
  {
    id: 1,
    title: 'Frontend',
    icon: '⬡',
    skills: [
      { name: 'React', level: 72, years: 3 },
      { name: 'CSS / Vanilla CSS', level: 63, years: 3 },
      { name: 'Tailwind CSS', level: 52, years: 2 },
      { name: 'JavaScript (ES6+)', level: 75, years: 3 },
      { name: 'Responsive Web Design', level: 70, years: 3 },
    ],
  },
  {
    id: 2,
    title: 'Backend',
    icon: '◈',
    skills: [
      { name: 'Node.js', level: 73, years: 3 },
      { name: 'Express', level: 62, years: 3 },
      { name: 'MongoDB / Mongoose', level: 82, years: 3 },
      { name: 'REST API Design', level: 62, years: 3 },
    ],
  },

  {
    id: 4,
    title: 'Design & Tools',
    icon: '❋',
    skills: [
      { name: 'Git / GitHub', level: 77, years: 5 },
      { name: 'VS Code', level: 99, years: 5 },
      { name: 'Postman', level: 62, years: 4 },
     
    ],
  },
]

// ─── Services ─────────────────────────────────────────
export const services = [
  {
    id: 1,
    num: '01',
    icon: '⬡',
    title: 'Full Stack Development',
    description: 'End-to-end web applications built with modern React frontends and scalable Node.js backends, designed for performance and growth.',
    features: ['React / Tailwind CSS', 'Node.js APIs', 'Database design', 'Authentication'],
    price: 'From ₦3,000',
  },
  {
    id: 2,
    num: '02',
    icon: '◊',
    title: 'UI/UX Design & Dev',
    description: 'Pixel-perfect interfaces with smooth animations, thoughtful micro-interactions, and accessible design systems that delight users.',
    features: ['Figma prototypes', 'Design systems', 'Motion design', 'Accessibility'],
    price: 'From ₦1,500',
  },
  {
    id: 3,
    num: '03',
    icon: '◈',
    title: 'API Development',
    description: 'RESTful APIs engineered for reliability, security, and scalability with comprehensive documentation.',
    features: ['REST APIs', 'Auth & security', 'Rate limiting', 'Documentation'],
    price: 'From ₦1,200',
  },
  {
    id: 4,
    num: '04',
    icon: '❋',
    title: 'E-Commerce Solutions',
    description: 'Custom shopping experiences with seamless payment integrations, inventory management, and conversion-optimized flows.',
    features: ['Stripe / PayPal', 'Inventory system', 'Analytics', 'Multi-currency'],
    price: 'From ₦2,500',
  },
  {
    id: 5,
    num: '05',
    icon: '◎',
    title: 'Performance Optimization',
    description: 'Comprehensive audits and optimizations to achieve elite Core Web Vitals, faster load times, and better SEO rankings.',
    features: ['Lighthouse audit', 'Bundle analysis', 'CDN setup', 'Caching strategy'],
    price: 'From ₦800',
  },
  {
    id: 6,
    num: '06',
    icon: '⊹',
    title: 'Technical Consulting',
    description: 'Strategic guidance on architecture decisions, technology selection, code quality, and scaling strategies for your product.',
    features: ['Architecture review', 'Tech stack advice', 'Code review', 'Team training'],
    price: '₦150/hour',
  },
]

// ─── Experience ───────────────────────────────────────
export const experiences = [
  {
    id: 1,
    period: '2024 — Present',
    title: 'Freelance Full Stack Developer',
    company: 'Freelance',
    location: 'Remote',
    type: 'freelance',
    description: 'Build responsive and modern web applications for clients using React, Tailwind CSS, Node.js, Express.js, and MongoDB. Develop full-stack systems with REST APIs, authentication, dashboards, and responsive UI design.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 2,
    period: '2023 — 2024',
    title: 'Frontend Web Developer',
    company: 'Freelance',
    location: 'Remote',
    type: 'freelance',
    description: 'Designed and developed responsive frontend interfaces using React, CSS, and Tailwind CSS. Focused on smooth UI, mobile responsiveness, animations, and user-friendly layouts for client projects.',
    tech: ['React', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 3,
    period: '2022 — 2023',
    title: 'Junior Web Developer',
    company: 'Freelance',
    location: 'Remote',
    type: 'freelance',
    description: 'Worked on personal and client web projects, improving frontend and backend development skills. Built reusable components and integrated APIs using Node.js and Express.js.',
    tech: ['JavaScript', 'React', 'Express.js', 'MongoDB'],
  },
]

// ─── Testimonials ─────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    text: 'Mixzy Devs built a platform that honours our culinary heritage while making online ordering effortless. Our customers can browse menus and place orders with confidence on any device.',
    author: 'Jecinta Ugochukwu',
    role: 'Founder, JauFoods',
    initials: 'JU',
  },
  {
    id: 2,
    text: 'They captured our vision from the first wireframe. The storefront is fast, bold, and gives our streetwear community a digital home that matches the energy of We Are Not Thugs.',
    author: 'Rector Pasca',
    role: 'Founder, We Are Not Thugs',
    initials: 'RP',
  },
  {
    id: 3,
    text: 'Detobanis needed a presence as refined as our craftsmanship. The experience is elegant, performant, and positions our flagship collections beautifully for a global luxury audience.',
    author: 'Omotosho Babatunde Israel',
    role: 'Founder, Detobanis',
    initials: 'OI',
  },
]

// ─── Education ────────────────────────────────────────
export const education = [
  {
    id: 1,
    degree: 'Photography',
    institution: 'Polytechnic of Esa-Oke',
    period: 'Ongoing',

  },
  {
    id: 2,
    degree: 'Academic Learning',
    institution: 'OTS Academic',
    period: '2024',
    grade: 'Earned as skill',
  },
]

// ─── Projects and Self-Learning ──────────────────────
export const selfLearning = [
  {
    id: 1,
    title: 'Freelance E-Commerce Storefront',
    skills: 'React, Tailwind CSS, Node.js, Express, MongoDB',
    description: 'Designed and deployed a bespoke storefront featuring secure checkout, automated inventory sync, and a dynamic customer portal.',
    year: '2024',
  },
  {
    id: 2,
    title: 'AI Storytelling Platform',
    skills: 'React, Express, OpenAI API, MongoDB, REST API',
    description: 'Built a web application that generates personalized children stories from creative text prompts with automated reading bookmark capabilities.',
    year: '2024',
  },
  {
    id: 3,
    title: 'Supply Chain Tracker',
    skills: 'React, Node.js, Mongoose, REST API Design',
    description: 'Developed an internal agribusiness logistics scheduler and inventory dashboard that helps track fresh produce harvest scheduling.',
    year: '2023',
  },
]

// ─── FAQ ──────────────────────────────────────────────
export const faqs = [
  {
    id: 1,
    q: 'What is your typical project timeline?',
    a: 'Most projects take 4–12 weeks depending on complexity. I always provide a detailed timeline before starting.',
  },
  {
    id: 2,
    q: 'Do you work with international clients?',
    a: 'Absolutely. I work with clients globally and am comfortable with async communication across time zones.',
  },
  {
    id: 3,
    q: 'What is your revision policy?',
    a: 'All projects include 2 rounds of revisions within the scope. Additional revisions are billed hourly.',
  },
  {
    id: 4,
    q: 'Do you provide ongoing maintenance?',
    a: 'Yes — I offer monthly retainer packages for maintenance, updates, and feature additions.',
  },
]
