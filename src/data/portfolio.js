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
import { FiBookOpen, FiCode } from 'react-icons/fi';
import { LuAtom, LuPuzzle } from 'react-icons/lu';

export const profile = {
  name: 'Chandra Prakash Singh',
  role: 'Software Developer',
  tagline: 'Software Developer & Web Enthusiast',
  location: 'Greater Noida, India',
  locationFull: 'Greater Noida, U.P., India',
  email: 'chandraprakashsingh281@gmail.com',
  phone: '+91 8810503029',
  whatsapp: '+91 8810503029',
  education: 'B.C.A (Computer Application)',
  languages: 'Hindi, English',
  established: 2025,
  // Replace public/resume.pdf with your own resume to update the download.
  resume: '/resume.pdf',
  resumeFileName: 'Chandra-Prakash-Singh-Resume.pdf',
  // About page story, one string per paragraph
  bio: [
    'Hello! I’m Chandra Prakash Singh, a software developer from Greater Noida with a B.C.A in Computer Applications and a strong foundation in web development. I enjoy building scalable, user-friendly applications and I’m always learning new technologies.',
    'My journey started with an internship at DIGI GROUP in 2024, followed by a year as a full stack developer at Tirahuttech and a project with IIT Roorkee. Today I work with clients as a freelance developer.',
    'Along the way I’ve built projects like Shelf UI, an open-source React component library, and Menuo, a digital menu platform for restaurants. My goal is to keep working on meaningful projects and grow as a full stack developer.',
  ],
  quote: 'Technology is best when it brings people together and creates real value.',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
];

export const stats = [
  { value: '3+', label: 'Years Learning' },
  { value: '10+', label: 'Projects Completed' },
  { value: '5+', label: 'Happy Clients' },
  { value: '100%', label: 'Passion' },
];

// `image` is a file in src/assets/projects/ (16:10 screenshot, e.g. 1440×900).
// Fill `liveUrl` / `githubUrl` to show those buttons; leave them empty to hide them.
// `tint` colours the backdrop behind the project preview on its card.
export const projects = [
  {
    slug: 'hsrif',
    title: 'HSRIF',
    category: 'Climate & Health Web App',
    tint: '#ea580c',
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
    tint: '#2563eb',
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
    tint: '#7c3aed',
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
    tint: '#047857',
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
  // {
  //   slug: 'alfacure-lifescience',
  //   title: 'Alfacure Lifescience',
  //   category: 'Pharma Company Website',
  //   tint: '#0d0344',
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

// Add your profile URLs — an icon with an empty `href` still shows, but isn't a link until you fill it in.
export const socials = [
  { label: 'GitHub', href: 'https://github.com/ChandraPrakashSingh00', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chandraprakashsingh00', icon: FaLinkedinIn },
  { label: 'Instagram', href: 'https://www.instagram.com/chandraprakashsingh00', icon: FaInstagram },
];
