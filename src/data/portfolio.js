/*
 * All portfolio content lives here — edit this file to update the site.
 */
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { FaCss3Alt, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import { FiBookOpen, FiCode, FiLayers, FiMonitor, FiPenTool, FiServer, FiShoppingBag } from 'react-icons/fi';
import { LuAtom, LuPuzzle } from 'react-icons/lu';

export const profile = {
  name: 'Chandra Prakash Singh',
  role: 'Software Engineer',
  tagline: 'Software Engineer & Web Enthusiast',
  location: 'Greater Noida, India',
  locationFull: 'Greater Noida, U.P., India',
  email: 'chandraprakashsingh281@gmail.com',
  phone: '+91 8810503029',
  whatsapp: '+91 8810503029',
  education: 'B.C.A (Computer Application)',
  languages: 'Hindi, English',
  established: 2025,
  // About page story, one string per paragraph
  bio: [
    'Hello! I’m Chandra Prakash Singh, a software engineer from Greater Noida with a B.C.A in Computer Applications and a strong foundation in web development. I enjoy building scalable, user-friendly applications and I’m always learning new technologies.',
    'My journey started with an internship at DIGI GROUP in 2024, followed by a year as a full stack developer at Tirahuttech and a project with IIT Roorkee. Today I work with clients as a freelance developer.',
    'Along the way I’ve built products like Shelf UI, an open-source React component library, and Menuo, a digital menu platform for restaurants. My goal is to keep working on meaningful products and grow as a full stack developer.',
  ],
  quote: 'Technology is best when it brings people together and creates real value.',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
];

export const stats = [
  { value: '3+', label: 'Years Learning' },
  { value: '10+', label: 'Products Built' },
  { value: '8+', label: 'Happy Clients' },
  { value: '100%', label: 'Passion' },
];

// `image` is a file in src/assets/projects/ (16:10 screenshot, e.g. 1440×900).
// Fill `liveUrl` / `githubUrl` to show those buttons; leave them empty to hide them.
// Shown on the site as "Products", at /products.
export const projects = [
  {
    slug: 'hsrif',
    title: 'HSRIF',
    category: 'Climate & Health Web App',
    summary:
      'A UTCI-based heat stress risk forecast for Delhi, with hourly heat maps at 333 m resolution and a personal risk index.',
    description:
      'HSRIF (UTCI based Heat Stress Risk Index Forecast) turns hourly Universal Thermal Climate Index forecasts for Delhi into risk people can act on. After signing in, users fill a vulnerability and exposure profile covering health, lifestyle, workplace and residence. For their location, the dashboard combines a Heat Index, Vulnerability Index and Exposure Index into a single Risk Index, breaks each factor down as low, medium or high, and plots the risk hour by hour beside the UTCI heat map at 333 m resolution, in English or Hindi.',
    tags: ['React', 'Leaflet', 'Chart.js', 'i18next'],
    stack: ['React', 'React Router', 'Leaflet', 'OpenStreetMap', 'Chart.js', 'i18next', 'Axios', 'REST API'],
    features: [
      'Hourly UTCI heat maps for Delhi at 333 m',
      'Risk Index from heat, vulnerability and exposure',
      'Low / medium / high factor breakdown and hourly risk chart',
      'Vulnerability & exposure profile forms',
      'Sign-in, sign-up and user profile',
      'English and Hindi interface',
    ],
    image: 'hsrif.webp',
    liveUrl: 'https://hsrif.com',
    githubUrl: '',
  },
  {
    slug: 'bluemart',
    title: 'BlueMart',
    category: 'E-Commerce Platform',
    summary:
      'A multi-category online store for fashion, footwear, electronics, beauty and home, with Razorpay checkout and an admin dashboard.',
    description:
      'BlueMart is a multi-category online store for fashion, footwear, electronics, beauty and home essentials. Shoppers browse categories and brands, search from anywhere with Ctrl K, keep a wishlist and check out in steps with coupons, paying online through Razorpay or cash on delivery. Accounts cover email verification, saved addresses, order history and product reviews, and an admin dashboard manages products, inventory, orders, customers, coupons, payments and analytics.',
    tags: ['React', 'Tailwind CSS', 'TanStack Query', 'Razorpay'],
    stack: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'Zod', 'Axios', 'Razorpay'],
    features: [
      'Categories, brands and Ctrl K search',
      'Wishlist, cart and multi-step checkout',
      'Razorpay and cash on delivery',
      'Accounts, addresses, orders and reviews',
      'Admin dashboard with inventory and analytics',
    ],
    image: 'bluemart.webp',
    liveUrl: 'https://bluemart.vercel.app',
    githubUrl: '',
  },
  {
    slug: 'shelf-ui',
    title: 'Shelf UI',
    category: 'Open-Source React Library',
    summary:
      'An accessible, open-source React component library: 50 components, light and dark themes and design tokens.',
    description:
      'Shelf UI is an open-source React component library published on npm as shelf-ui-react. Its 50 components follow the WAI-ARIA Authoring Practices for keyboard support and focus management, light and dark themes switch with a single attribute, and design tokens re-brand everything through a few CSS variables. It has no runtime dependencies besides React, is SSR-safe for the Next.js App Router, and comes with a documentation site with guides, a blog and a changelog.',
    tags: ['React', 'Design Tokens', 'Accessibility', 'npm'],
    stack: ['React', 'Vite', 'React Router', 'CSS Variables', 'WAI-ARIA', 'npm'],
    features: [
      '50 accessible components',
      'Light and dark themes',
      'Design tokens to match any brand',
      'No runtime dependencies besides React',
      'Docs, guides and changelog',
    ],
    image: 'shelf-ui.webp',
    liveUrl: 'https://shelfui.chandradev.in',
    githubUrl: 'https://github.com/ChandraPrakashSingh00/Shelf-UI',
  },
  {
    slug: 'menuo',
    title: 'Menuo',
    category: 'Restaurant SaaS',
    summary:
      'A SaaS for restaurants to build digital menus, print branded QR codes and update prices in real time. Guests need no app.',
    description:
      'Menuo replaces printed menus with a digital menu that restaurants control from a phone or laptop. Owners organise dishes into categories with photos, prices and dietary tags, generate high-resolution QR codes in their brand colours as PNG or SVG, and mark dishes sold out so every table sees the change instantly. Guests open the menu in any phone browser with no app or login, and owners see daily menu views and their busiest hours. Restaurants start on a 7-day free trial and move to Starter or Pro plans billed through Razorpay.',
    tags: ['React', 'Tailwind CSS', 'Razorpay', 'QR Codes'],
    stack: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Axios', 'Razorpay'],
    features: [
      'Menu builder with categories, photos and dietary tags',
      'Branded QR codes as PNG or SVG',
      'Real-time prices and sold-out dishes',
      'Menu analytics: daily views and busy hours',
      'Free trial and Razorpay subscriptions',
    ],
    image: 'menuo.webp',
    liveUrl: 'https://menuo-five.vercel.app',
    githubUrl: '',
  },
  {
    slug: 'hk-wedding-events',
    title: 'H.K Wedding Events',
    category: 'Wedding & Events Website',
    summary:
      'Website for a wedding decoration and catering business in Greater Noida West, with service pages, a video tour and WhatsApp bookings.',
    description:
      'The website for H.K. Wedding Event’s & Caterers, a wedding decoration, catering and event management business near Gaur City, Greater Noida West. Seven service pages cover haldi, mehndi, flower, bridal entry, tent, birthday and kitty party decoration. A gallery and a video tour with chapters walk visitors through a real venue, from the flower entry gate to the banquet hall, and the booking form collects the event type, date, guest count and venue, then sends the enquiry straight to WhatsApp. Local business structured data, search titles and link previews help nearby families find it.',
    tags: ['React', 'Vite', 'Local SEO', 'WhatsApp'],
    stack: ['React', 'Vite', 'Custom CSS', 'Pre-rendered pages', 'Schema.org', 'WhatsApp'],
    features: [
      'Seven decoration and event service pages',
      'Photo gallery and a video tour with chapters',
      'Booking form that sends enquiries to WhatsApp',
      'Call, WhatsApp and map directions in one tap',
      'Local business structured data and link previews',
    ],
    image: 'hk-wedding-events.webp',
    liveUrl: 'https://www.hkweddinge.in',
    githubUrl: '',
  },
  // {
  //   slug: 'alfacure-lifescience',
  //   title: 'Alfacure Lifescience',
  //   category: 'Pharma Company Website',
  //   summary:
  //     'Website for an Ahmedabad-based exporter of Large Volume Parenteral (LVP) formulations, with a product catalogue, gallery and blog.',
  //   description:
  //     'The company website for Alfacure Lifescience Pvt. Ltd., an Ahmedabad-based pharmaceutical exporter of Large Volume Parenteral (LVP) formulations: IV fluids, anti-infective infusions and critical care products. It presents the portfolio by therapeutic category with individual product pages, the company’s export markets and story, a gallery and a blog, and turns visits into enquiries through a quote request and a WhatsApp button. Page content is served by the company’s own content API.',
  //   tags: ['React', 'React Router', 'Custom CSS', 'Content API'],
  //   stack: ['React', 'Vite', 'React Router', 'CSS Variables', 'REST API', 'Render'],
  //   features: [
  //     'Product catalogue by therapeutic category',
  //     'Individual product pages',
  //     'Export markets and company story',
  //     'Gallery and blog',
  //     'Quote requests and WhatsApp enquiries',
  //   ],
  //   image: 'alfacure.webp',
  //   liveUrl: 'https://alfacurelifescience.com',
  //   githubUrl: '',
  // },
];

// `blurb` introduces each group on the Skills page; `kind` is the small label under each skill.
// `color: null` uses the text colour, so black logos stay visible in the dark theme.
export const skillGroups = [
  {
    title: 'Frontend',
    blurb: 'Responsive, accessible interfaces built with modern frameworks and clean CSS.',
    skills: [
      { name: 'React', icon: SiReact, color: '#149eca', kind: 'UI library' },
      { name: 'Next.js', icon: SiNextdotjs, color: null, kind: 'React framework' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0ea5c6', kind: 'Utility-first CSS' },
      { name: 'JavaScript', icon: SiJavascript, color: '#e2bd12', kind: 'Language' },
      { name: 'HTML5', icon: SiHtml5, color: '#e34f26', kind: 'Markup' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572b6', kind: 'Styling' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'Server logic, REST APIs and the services that power an application.',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e', kind: 'JavaScript runtime' },
      { name: 'Express.js', icon: SiExpress, color: null, kind: 'Web framework' },
      { name: 'Python', icon: SiPython, color: '#3776ab', kind: 'Language' },
      { name: 'Flask', icon: SiFlask, color: null, kind: 'Web microframework' },
    ],
  },
  {
    title: 'Database',
    blurb: 'Storing and querying data with relational and document databases.',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248', kind: 'Document database' },
      { name: 'MySQL', icon: SiMysql, color: '#4479a1', kind: 'Relational database' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1', kind: 'Relational database' },
    ],
  },
  {
    title: 'Tools & Others',
    blurb: 'Version control, containers, API testing and design — the everyday toolkit.',
    skills: [
      { name: 'Git', icon: SiGit, color: '#f05032', kind: 'Version control' },
      { name: 'GitHub', icon: SiGithub, color: null, kind: 'Code hosting' },
      { name: 'Docker', icon: SiDocker, color: '#2496ed', kind: 'Containers' },
      { name: 'VS Code', icon: VscVscode, color: '#007acc', kind: 'Code editor' },
      { name: 'Postman', icon: SiPostman, color: '#ff6c37', kind: 'API testing' },
      { name: 'Figma', icon: SiFigma, color: '#f24e1e', kind: 'UI design' },
    ],
  },
];

// Newest first. `period` and `duration` are optional (e.g. 'Oct 2024 – Sep 2025', '6 months');
// `current: true` marks what you're doing now. Add `highlights: ['…', '…']` to list what you worked on.
export const experience = [
  {
    company: 'Client Projects',
    role: 'Freelance Developer',
    type: 'Freelance',
    period: 'Present',
    duration: '',
    current: true,
    description: 'Currently working with clients on their web projects as a freelance developer.',
    highlights: [],
  },
  {
    company: 'IIT Roorkee',
    role: 'Project Developer',
    type: 'Project',
    period: '',
    duration: '',
    description: 'Worked as a developer on a project with IIT Roorkee (Indian Institute of Technology Roorkee).',
    highlights: [],
  },
  {
    company: 'Tirahuttech',
    role: 'Full Stack Developer',
    type: 'Full-time',
    period: '',
    duration: '1 year',
    description:
      'Worked full-time as a full stack developer, building and maintaining web applications across the frontend and backend.',
    highlights: [],
  },
  {
    company: 'DIGI GROUP',
    role: 'Intern',
    type: 'Internship',
    period: '2024',
    duration: '3 months',
    description: 'A three-month internship, and my first professional role in web development.',
    highlights: [],
  },
];

// Hackathons, awards and certificates — the first one is featured on the Home page.
// Optional fields appear only when filled: `result` (e.g. 'Winner', 'Finalist'), `date`,
// `project` (what you built) and `link` (certificate or project URL).
export const achievements = [
  {
    title: 'CodeArambh',
    kind: 'Hackathon',
    hours: 24,
    result: '',
    date: 'April 2025',
    project: '',
    description:
      'A 24-hour hackathon: one day and one night to take an idea from a blank screen to a working prototype, designing, building and debugging against the clock.',
    highlights: ['Idea to working prototype in 24 hours', 'Non-stop building and debugging under time pressure'],
    link: '',
  },
];

// Certificates page groups, in the order they appear.
export const certificateCategories = [
  { key: 'recognition', title: 'Awards & Recognition' },
  { key: 'hackathon', title: 'Hackathons' },
  { key: 'course', title: 'Courses & Training' },
];

// `image` is a file in src/assets/certificates/, with a smaller copy of the same name in
// src/assets/certificates/thumbs/ for the cards. `category` is a key from certificateCategories.
// Optional: `result` (shown as a badge), `featured: true` (the large lead certificate), and for
// the featured one `quote` (a line from it), `facts` (label/value pairs) and `project` (a project slug to link to).
export const certificates = [
  {
    title: 'Letter of Appreciation',
    issuer: 'IIT Roorkee',
    category: 'recognition',
    date: '23 May 2025',
    featured: true,
    description:
      'For my contribution to UTCI_HSRIF (hsrif.com), the heat stress risk dashboard behind the paper “Personalized heat stress early warning system for an urban area”.',
    facts: [
      { label: 'Signed by', value: 'Prof. Mahua Mukherjee' },
      { label: 'Department', value: 'Architecture & Planning' },
      { label: 'Project', value: 'UTCI_HSRIF dashboard' },
      { label: 'Published in', value: 'Environment International' },
    ],
    quote:
      'Your help in integrating the ideology of the research paper into a working dashboard has significantly enhanced the applicability and relevance of the index.',
    project: 'hsrif',
    image: 'iit-roorkee-appreciation.webp',
  },
  {
    title: 'Eduspark Showcase',
    issuer: 'Code Crafter Club, IPEM Ghaziabad',
    category: 'recognition',
    result: '3rd Position',
    date: 'Sep 2025',
    description: 'Certificate of Achievement for commendable coding, problem-solving and innovative skills.',
    image: 'code-crafter-club.webp',
  },
  {
    title: 'Tech Fusion Innovators Challenge',
    issuer: 'IPEM Ghaziabad',
    category: 'recognition',
    date: 'Nov 2024',
    description: 'Certificate of Appreciation for outstanding performance and contribution during the fest.',
    image: 'tech-fusion.webp',
  },
  {
    title: 'CodeArambh-25',
    issuer: 'HI-TECH Institute of Engineering & Technology',
    category: 'hackathon',
    date: 'Apr 2025',
    description: 'Took part in the 24-hour hackathon held on 11–12 April 2025.',
    image: 'codearambh-25.webp',
  },
  {
    title: 'Technohack 2.0',
    issuer: 'INMANTEC Institutions',
    category: 'hackathon',
    date: 'Apr 2025',
    description: 'Took part with Project Prism in the hackathon run by the Department of IT on 2–3 April 2025.',
    image: 'technohack-2.webp',
  },
  {
    title: 'HackShastra',
    issuer: 'HackShastra',
    category: 'hackathon',
    date: '',
    description: 'Took part in Round 1 – Idea Submission (online) as a member of Team Loopers.',
    image: 'hackshastra.webp',
  },
  {
    title: 'MERN Stack Development',
    issuer: 'Mega Career Institute · IPEM Ghaziabad',
    category: 'course',
    date: 'Sep – Nov 2024',
    description: 'Value-added program in MongoDB, Express.js, React and Node.js.',
    image: 'mern-stack.webp',
  },
  {
    title: 'Introduction to SQL',
    issuer: 'Simplilearn SkillUp',
    category: 'course',
    date: 'Jun 2024',
    description: 'Online course in SQL fundamentals.',
    image: 'simplilearn-sql.webp',
  },
  {
    title: 'Web Development',
    issuer: 'Mega Career Institute · IPEM Ghaziabad',
    category: 'course',
    date: 'Apr – Jun 2024',
    description: 'Value-added program in web development.',
    image: 'web-development.webp',
  },
];

export const whatIDo = [
  { label: 'Build Web Applications', icon: FiCode },
  { label: 'Work with Modern Tech', icon: LuAtom },
  { label: 'Solve Real-World Problems', icon: LuPuzzle },
  { label: 'Keep Learning', icon: FiBookOpen },
];

/*
 * Services: listed at /services and on the Home page, each with its own page at /services/<slug>.
 * `tech` names skills from `skillGroups` (their icons are shown); `projects` are product slugs
 * shown as related work; `topic` pre-selects that topic on the Contact form.
 */
export const services = [
  {
    slug: 'web-app-development',
    title: 'Web App Development',
    icon: FiLayers,
    summary: 'Full stack web applications, dashboards and SaaS products, from the first screen to deployment.',
    description:
      'When an idea needs more than a website — user accounts, data, dashboards, payments — I build it as a complete web application. React or Next.js on the front, Node.js and Express behind it, and a database that fits the data. HSRIF turns climate forecasts into a personal heat risk dashboard; Menuo lets restaurants run their menus as a subscription product.',
    idealFor: 'Startups and businesses that need a custom tool, dashboard or SaaS product.',
    deliverables: [
      'Dashboards and admin panels',
      'Sign-in, user accounts and profiles',
      'REST APIs and database design',
      'Charts, maps and real-time updates',
      'Payments and subscriptions with Razorpay',
      'Deployment and handover',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL'],
    projects: ['hsrif', 'menuo'],
    topic: 'Web app',
  },
  {
    slug: 'ecommerce-development',
    title: 'E-Commerce Stores',
    icon: FiShoppingBag,
    summary: 'Online stores with catalogues, search, checkout and payments, plus an admin dashboard to run them.',
    description:
      'An online store has to be easy to browse, quick to check out and simple to manage. I build the whole flow: categories and search, wishlist and cart, a step-by-step checkout with Razorpay or cash on delivery, customer accounts and orders, and an admin dashboard for products, inventory, coupons and sales. BlueMart is a multi-category store built exactly this way.',
    idealFor: 'Brands and sellers who want their own store instead of a marketplace listing.',
    deliverables: [
      'Product catalogue, categories and search',
      'Wishlist, cart and multi-step checkout',
      'Razorpay payments and cash on delivery',
      'Customer accounts, addresses and orders',
      'Admin dashboard for inventory and orders',
      'Coupons, reviews and sales analytics',
    ],
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    projects: ['bluemart'],
    topic: 'E-commerce',
  },
  {
    slug: 'business-websites',
    title: 'Business Websites',
    icon: FiMonitor,
    summary: 'Fast, responsive websites that present your business clearly and turn visitors into enquiries.',
    description:
      'Your website is often the first thing a customer sees. I build sites that load quickly, read well on every screen and make it easy to get in touch: clear pages for what you offer, enquiry forms and a WhatsApp button, and the titles, descriptions and link previews that help people find and share you.',
    idealFor: 'Companies, shops and professionals who need a modern site that works on every device.',
    deliverables: [
      'Responsive pages that load fast',
      'Product and service pages',
      'Enquiry forms and WhatsApp button',
      'Search titles, descriptions and link previews',
      'Gallery, blog or news sections',
      'Launch on your own domain',
    ],
    tech: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
    projects: ['hk-wedding-events'],
    topic: 'Website',
  },
  {
    slug: 'ui-development',
    title: 'Frontend & UI Development',
    icon: FiPenTool,
    summary: 'Designs turned into accessible, pixel-careful React interfaces and reusable component libraries.',
    description:
      'Good interfaces are consistent, accessible and easy to extend. I turn Figma designs into React components that work with a keyboard and a screen reader, switch between light and dark themes, and re-brand through design tokens. Shelf UI, my open-source library of 50 accessible components, is the same approach packaged for anyone to use.',
    idealFor: 'Teams with a design to build, or a product whose interface needs a consistent system.',
    deliverables: [
      'Figma designs built in React',
      'Reusable component libraries',
      'Light and dark themes with design tokens',
      'Keyboard and screen reader support',
      'Responsive layouts for every screen',
      'Animations and micro-interactions',
    ],
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'CSS3', 'Figma'],
    projects: ['shelf-ui'],
    topic: 'Freelance work',
  },
  {
    slug: 'backend-apis',
    title: 'Backend & APIs',
    icon: FiServer,
    summary: 'REST APIs, databases and server logic that keep your product fast, secure and reliable.',
    description:
      'Behind every app is the part users never see: the API, the database and the rules that hold them together. I design REST APIs in Node.js and Express or Python and Flask, model data in MongoDB, MySQL or PostgreSQL, and package services with Docker so they run the same everywhere.',
    idealFor: 'Products that need a new API, a database redesign or a backend for an existing frontend.',
    deliverables: [
      'REST API design and development',
      'Database modelling and queries',
      'Authentication and access control',
      'Third-party and payment integrations',
      'API testing with Postman',
      'Docker setup for deployment',
    ],
    tech: ['Node.js', 'Express.js', 'Python', 'Flask', 'MongoDB', 'MySQL', 'PostgreSQL', 'Docker'],
    projects: [],
    topic: 'Web app',
  },
];

// How a project runs, shown on the Services pages.
export const workProcess = [
  {
    title: 'Discover',
    text: 'We talk through the idea, who it is for and what success looks like, and agree on the scope.',
  },
  {
    title: 'Design',
    text: 'I plan the structure and screens, in Figma when the project needs it, so you see it before it is built.',
  },
  {
    title: 'Build',
    text: 'I develop it in steps and share previews along the way, so your feedback shapes it early.',
  },
  {
    title: 'Launch',
    text: 'I deploy it, test it on real devices and hand over everything you need to run it.',
  },
];

// Questions answered on the Services page.
export const serviceFaqs = [
  {
    q: 'How do we get started?',
    a: 'Tell me about your project through the contact form, email or WhatsApp: what you want to build, who it is for and any deadline. I will reply with questions and the next steps.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the scope: a business website is quicker than a full web app with accounts and payments. After our first conversation I will share a timeline for your project.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'Mostly React, Next.js and Tailwind CSS on the frontend; Node.js, Express or Python and Flask on the backend; and MongoDB, MySQL or PostgreSQL for data. The choice depends on what the project needs.',
  },
  {
    q: 'Can you work on an existing project?',
    a: 'Yes. I can fix bugs, add features or redesign parts of an existing website or web app.',
  },
  {
    q: 'What do you need from me?',
    a: 'A short description of the idea, any designs, content or examples you like, and access to existing code or hosting if there is any.',
  },
];

/*
 * The "Offer available now" pop-up: it opens a moment after the site loads (on every load, not
 * when moving between pages), and once closed a small "Offer" button stays at the bottom left
 * to bring it back. Set `active: false` to switch it off.
 * `points` adds a checklist (e.g. ['Free domain for a year', '20% off']); `endsAt` adds a live
 * countdown and hides the offer once it has passed (e.g. '2027-01-31T23:59:59+05:30'); leave
 * either empty to leave it out. `whatsappText` is the message the "Claim" button starts.
 */
export const offer = {
  active: true,
  badge: 'Offer available now',
  title: 'Special offer on',
  highlight: 'new projects',
  text: 'Planning a website, an online store or a web app? Start it now at a special price. Message me on WhatsApp and I will share the details.',
  points: [],
  endsAt: '',
  note: 'Limited period offer.',
  whatsappText: 'Hi Chandra, I saw the offer on your portfolio and would like to know more.',
};

// Add your profile URLs — an icon with an empty `href` still shows, but isn't a link until you fill it in.
export const socials = [
  { label: 'GitHub', href: 'https://github.com/ChandraPrakashSingh00', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chandraprakashsingh00', icon: FaLinkedinIn },
  { label: 'Instagram', href: 'https://www.instagram.com/chandraprakashsingh00', icon: FaInstagram },
];
