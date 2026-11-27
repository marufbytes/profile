export interface SocialLinkItem {
  id: string;
  platform: string;
  url: string;
}

export interface ProfileData {
  id: string;
  name: string;
  headline: string;
  subtitle: string;
  bio: string;
  aboutBio: string;
  researchFocus: string;
  availabilityText: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  cvUrl: string;
  profileImageUrl: string;
  logoUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  socialLinks: SocialLinkItem[];
  languages: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  showAwards: boolean;
  showBlogs: boolean;
  showCertifications: boolean;
  showClubs: boolean;
  showStats: boolean;
}

export interface ProjectData {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: string;
  description: string;
  techStack: string[];
  thumbnailUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  isVisible: boolean;
  sortOrder: number;
}

export interface PublicationData {
  id: string;
  title: string;
  conference: string;
  venue: string;
  date: string;
  status: string;
  type: string;
  summary: string | null;
  pdfUrl: string | null;
  doiUrl: string | null;
  featured: boolean;
  isVisible: boolean;
  sortOrder: number;
}

export interface ExperienceData {
  id: string;
  role: string;
  organization: string;
  dateRange: string;
  location: string;
  description: string;
  isVisible: boolean;
  sortOrder: number;
}

export interface EducationData {
  id: string;
  degree: string;
  institution: string;
  dateRange: string;
  location: string;
  statusOrGpa: string;
  link: string | null;
  logoUrl: string | null;
  isVisible: boolean;
  sortOrder: number;
}

export interface SkillCategoryData {
  id: string;
  name: string;
  skills: string[];
  isVisible: boolean;
  sortOrder: number;
}

export interface CertificationData {
  id: string;
  title: string;
  issuer: string;
  instructor: string | null;
  date: string | null;
  url: string | null;
  isVisible: boolean;
  sortOrder: number;
}

export interface ClubData {
  id: string;
  organization: string;
  role: string;
  dateRange: string | null;
  description: string | null;
  isVisible: boolean;
  sortOrder: number;
}

export interface AwardData {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string | null;
  certificateUrl: string | null;
  featured: boolean;
  isVisible: boolean;
  sortOrder: number;
}

export interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImageUrl: string | null;
  published: boolean;
  featured: boolean;
  publishedAt: string | null;
  sortOrder: number;
}

export interface ContactMessageData {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export const DEFAULT_PROFILE: ProfileData = {
  id: "default",
  name: "Maruf Ahammed",
  headline: "Aspiring Software Engineer & Web Developer | Research Enthusiast",
  subtitle: "Aspiring Software Engineer & Web Developer · Research Enthusiast",
  bio: "Final-year Computer Science and Engineering student at American International University-Bangladesh (AIUB), focused on building full-stack web applications, database-driven systems, and conducting applied AI/ML and systems research.",
  aboutBio:
    "I am a final-year Computer Science and Engineering student at American International University-Bangladesh (AIUB), currently in my 10th semester. My engineering work focuses on architecting full-stack web applications, relational database schemas, and scalable backend services using Next.js, TypeScript, NestJS, Prisma/Drizzle ORM, and .NET.",
  researchFocus:
    "My academic research explores applied machine learning, explainable AI (XAI) for power and energy systems, acoustic machine-fault diagnostics under data loss, nuclear safety control systems, and digital financial cybersecurity in emerging economies.",
  availabilityText: "Open to SWE & Research Collaboration",
  location: "Kuril, Dhaka, Bangladesh",
  email: "marufahammed496@gmail.com",
  phone: "+880 1317-647822",
  website: "https://marufahammed.me",
  cvUrl: "/assets/files/Maruf_Ahammed_CV.pdf",
  profileImageUrl: "/assets/images/profile_picture.jpg",
  logoUrl: "/assets/images/logo.png",
  githubUrl: "https://github.com/marufbytes",
  linkedinUrl: "https://www.linkedin.com/in/marufbytes/",
  facebookUrl: "https://www.facebook.com/maruf.864",
  instagramUrl: "https://www.instagram.com/_maruf__404_/",
  socialLinks: [
    {
      id: "soc-github",
      platform: "GitHub",
      url: "https://github.com/marufbytes",
    },
    {
      id: "soc-linkedin",
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/marufbytes/",
    },
    {
      id: "soc-facebook",
      platform: "Facebook",
      url: "https://www.facebook.com/maruf.864",
    },
    {
      id: "soc-instagram",
      platform: "Instagram",
      url: "https://www.instagram.com/_maruf__404_/",
    },
  ],
  languages: [
    "Bangla (Native)",
    "English (Professional Working Proficiency)",
  ],
  seoTitle: "Maruf Ahammed — Software Engineer & Applied AI/ML Researcher",
  seoDescription:
    "Portfolio and academic research profile of Maruf Ahammed — Full-Stack Software Engineer, Next.js/TypeScript Developer, and Applied AI/ML Researcher.",
  showAwards: true,
  showBlogs: true,
  showCertifications: true,
  showClubs: true,
  showStats: true,
};

export const DEFAULT_PROJECTS: ProjectData[] = [
  {
    id: "proj-1",
    title: "Civic-Tracker",
    slug: "civic-issue-reporting-tracking-platform",
    category: "Full-Stack",
    status: "Completed",
    description:
      "Community-driven civic issue tracker for Bangladesh (broken roads, waterlogging, garbage, traffic) featuring an interactive GPS map, category/severity filters, before/after photo evidence, community upvoting, email OTP auth, and an analytics dashboard.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Leaflet",
      "OpenStreetMap",
      "Nodemailer",
    ],
    thumbnailUrl: null,
    liveUrl: "https://lnkd.in/ggGvsMv6",
    githubUrl: "https://lnkd.in/gtQkaFw2",
    featured: true,
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "proj-2",
    title: "MacroTracker BD",
    slug: "macrotracker-bd",
    category: "Full-Stack",
    status: "Completed",
    description:
      "Bangladeshi meal and macro tracker featuring BMI, BMR, TDEE, and water intake calculators, a local food database, barcode scanning, and interactive charts with dark/light mode.",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "REST API",
    ],
    thumbnailUrl: "/assets/images/calorie_calculator.jpg",
    liveUrl: "https://meal-calorie-calculator-lime.vercel.app/",
    githubUrl: "https://github.com/marufbytes/meal_calorie_calculator",
    featured: true,
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "proj-3",
    title: "House Rental Management System",
    slug: "house-rental-management-system",
    category: "Desktop",
    status: "Completed",
    description:
      "Multi-user desktop rental management system for admins, house owners, managers, and tenants with separate male and female accommodation workflows.",
    techStack: ["C#", ".NET Framework", "MySQL"],
    thumbnailUrl: "/assets/images/House_Rental.jpg",
    liveUrl: null,
    githubUrl: "https://github.com/marufbytes/C-Sharp-Project",
    featured: true,
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "proj-4",
    title: "Event Management & Ticketing System",
    slug: "event-management-ticketing-system",
    category: "Full-Stack",
    status: "Completed",
    description:
      "4-member web application for managing concerts, conferences, and festivals; built the attendee module including event browsing and ticket booking requests.",
    techStack: [
      "PHP",
      "JavaScript",
      "AJAX",
      "JSON",
      "MySQLi",
      "Sessions/Cookies",
    ],
    thumbnailUrl: "/assets/images/event-management-ticketing-system.png",
    liveUrl: null,
    githubUrl: "https://github.com/labib999/WebtechProject",
    featured: false,
    isVisible: true,
    sortOrder: 4,
  },
  {
    id: "proj-5",
    title: "Payoo MFS Digital Wallet",
    slug: "payoo-mfs-digital-wallet",
    category: "Frontend",
    status: "Completed",
    description:
      "Interactive digital wallet interface with add money, cashout, send money, pay bill, bonus, and transaction history features using DOM manipulation.",
    techStack: ["HTML", "Tailwind CSS", "DaisyUI", "JavaScript"],
    thumbnailUrl: "/assets/images/payoo_mfs_image.png",
    liveUrl: "https://marufbytes.github.io/Payoo_MFS/",
    githubUrl: "https://github.com/marufbytes/Payoo_MFS",
    featured: false,
    isVisible: true,
    sortOrder: 5,
  },
  {
    id: "proj-6",
    title: "Tea House Interface",
    slug: "tea-house-interface",
    category: "Frontend",
    status: "Completed",
    description:
      "Clean, responsive tea house landing interface built to practice modern layout design with Tailwind CSS.",
    techStack: ["HTML", "Tailwind CSS", "Responsive Design"],
    thumbnailUrl: "/assets/images/tea_house_image.png",
    liveUrl: "https://marufbytes.github.io/Tea-Project/",
    githubUrl: "https://github.com/marufbytes/Tea-Project",
    featured: false,
    isVisible: true,
    sortOrder: 6,
  },
  {
    id: "proj-7",
    title: "TechWave Podcast Landing Page",
    slug: "techwave-podcast-landing-page",
    category: "Frontend",
    status: "Completed",
    description:
      "Responsive landing page for a technology and productivity podcast featuring hero content, stat counters, feature cards, and episode layouts.",
    techStack: ["HTML", "CSS", "Tailwind CSS"],
    thumbnailUrl: "/assets/images/techwave_image.png",
    liveUrl: "https://marufbytes.github.io/B13-A02/",
    githubUrl: "https://github.com/marufbytes/B13-A02/",
    featured: false,
    isVisible: true,
    sortOrder: 7,
  },
];

export const DEFAULT_PUBLICATIONS: PublicationData[] = [
  {
    id: "pub-1",
    title: "Equal Loss, Unequal Failures: How Transmission Gap Structure Affects Acoustic Machine-Fault Detection",
    conference: "5th International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST 2027)",
    venue: "AIUB, Dhaka, Bangladesh",
    date: "12/2026",
    status: "Accepted",
    type: "Full Paper",
    summary: "Investigates how the structure of missing audio segments impacts acoustic machine-fault detection accuracy, showing that identical data loss rates produce vastly different failure modes depending on gap patterns.",
    pdfUrl: null,
    doiUrl: null,
    featured: true,
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "pub-2",
    title: "Seasonality-Aware Explainable Electricity Demand Forecasting for Power System Operators",
    conference: "14th International Conference on Electrical and Computer Engineering (ICECE 2026)",
    venue: "BUET, Dhaka, Bangladesh",
    date: "10/2026",
    status: "Accepted",
    type: "Full Paper",
    summary: "Uses LightGBM and TreeSHAP to forecast hourly electricity demand and generate plain-language anomaly summaries for power system operators—reducing RMSE by 62.51% over a 1-hour baseline with 98.90% explanation alignment.",
    pdfUrl: null,
    doiUrl: null,
    featured: true,
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "pub-3",
    title: "Advanced Nuclear Energy Control Systems for Enhanced Operational Safety in Bangladesh's Civilian Nuclear Programs",
    conference: "International Conference on Electronics and Informatics 2026 (ICEI 2026)",
    venue: "Atomic Energy Centre, Dhaka, Bangladesh",
    date: "05/2026",
    status: "Presented",
    type: "Abstract",
    summary: null,
    pdfUrl: "/assets/files/Publications/atomic_paper.pdf",
    doiUrl: null,
    featured: true,
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "pub-4",
    title: "Cost-Benefit Analysis of PPP (Public-Private Partnership) Models in Urban Solid Waste Management: Evidence from Bangladesh",
    conference: "8th International Conference on Sustainable Development (ICSD 2026)",
    venue: "United International University (UIU), Dhaka, Bangladesh",
    date: "03/2026",
    status: "Accepted",
    type: "Abstract",
    summary: null,
    pdfUrl: "/assets/files/Publications/uiu_paper.pdf",
    doiUrl: null,
    featured: false,
    isVisible: true,
    sortOrder: 4,
  },
  {
    id: "pub-5",
    title: "Digital Payment Ecosystem in Bangladesh: Opportunities and Cybersecurity Challenges",
    conference: "International Conference on Applied Statistics and Data Science 2025 (ICASDS 2025)",
    venue: "University of Dhaka, Bangladesh",
    date: "01/2026",
    status: "Presented",
    type: "Abstract",
    summary: null,
    pdfUrl: "/assets/files/Publications/Digital_Payment_Ecosystem.pdf",
    doiUrl: null,
    featured: true,
    isVisible: true,
    sortOrder: 5,
  },
  {
    id: "pub-6",
    title: "Productivity & Fatigue: Assessing Eye Strain and Fatigue During Extended Workdays in Various Lighting Conditions",
    conference: "BURS 1st National Youth Research Summit 2025",
    venue: "University of Barishal, Barishal, Bangladesh",
    date: "10/2025",
    status: "Presented",
    type: "Abstract",
    summary: null,
    pdfUrl: "/assets/files/Publications/barishal_university_paper.pdf",
    doiUrl: null,
    featured: false,
    isVisible: true,
    sortOrder: 6,
  },
];

export const DEFAULT_EXPERIENCES: ExperienceData[] = [
  {
    id: "exp-1",
    role: "Campus Ambassador",
    organization: "Skill Jobs",
    dateRange: "Aug 2026 – Present",
    location: "Dhaka, Bangladesh (Remote / On-Campus)",
    description:
      "Representing Skill Jobs on campus, connecting students with career opportunities, skill-building workshops, and employability initiatives.",
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "exp-2",
    role: "Campus Ambassador",
    organization: "UpSkill Bangladesh",
    dateRange: "12/2025 – Present",
    location: "Remote",
    description:
      "Expanded organizational footprint on campus by promoting professional skill development initiatives and organizing targeted seminars.",
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "exp-3",
    role: "Campus Representative",
    organization: "Data Elysium Software Inc.",
    dateRange: "03/2025 – 06/2025",
    location: "Remote",
    description:
      "Promoted awareness and drove student adoption of AI-powered productivity tools (ChatGPT, Gemini, Copilot) in a subscription-based ecosystem.",
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "exp-4",
    role: "Campus Leader",
    organization: "BasiFy",
    dateRange: "08/2024 – 02/2025",
    location: "Remote",
    description:
      "Represented the organization on campus by fostering a community of tech-curious peers and driving awareness of its mission.",
    isVisible: true,
    sortOrder: 4,
  },
];

export const DEFAULT_EDUCATIONS: EducationData[] = [
  {
    id: "edu-1",
    degree: "BSc in Computer Science and Engineering",
    institution: "American International University-Bangladesh (AIUB)",
    dateRange: "09/2023 – Present",
    location: "Kuril, Dhaka",
    statusOrGpa: "CGPA: 3.88/4.00 · Major in Information Systems · 10th Semester",
    link: "https://www.aiub.edu/",
    logoUrl: "/assets/images/aiub_logo.png",
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "edu-2",
    degree: "Higher Secondary Certificate (HSC, Science)",
    institution: "Milestone College",
    dateRange: "2020 – 2022",
    location: "Uttara, Dhaka",
    statusOrGpa: "GPA: 5.00/5.00 Golden A+",
    link: "https://www.milestonecollege.com/",
    logoUrl: "/assets/images/milestone_logo.jpg",
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "edu-3",
    degree: "Secondary School Certificate (SSC, Science)",
    institution: "Maniknagar Model High School",
    dateRange: "2016 – 2020",
    location: "Maniknagar, Dhaka",
    statusOrGpa: "GPA: 4.72/5.00",
    link: null,
    logoUrl: "/assets/images/mmhs_logo.jpg",
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "edu-4",
    degree: "Junior School Certificate (JSC)",
    institution: "Maniknagar Model High School",
    dateRange: "",
    location: "Maniknagar, Dhaka",
    statusOrGpa: "GPA: 4.86/5.00",
    link: null,
    logoUrl: "/assets/images/mmhs_logo.jpg",
    isVisible: true,
    sortOrder: 4,
  },
  {
    id: "edu-5",
    degree: "Primary School Certificate (PSC)",
    institution: "Titia Government Primary School",
    dateRange: "",
    location: "",
    statusOrGpa: "GPA: 4.83/5.00",
    link: null,
    logoUrl: null,
    isVisible: true,
    sortOrder: 5,
  },
];

export const DEFAULT_SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    id: "skill-1",
    name: "Languages",
    skills: [
      "C",
      "C++",
      "Java",
      "C#",
      "Python",
      "TypeScript",
      "JavaScript (ES6)",
      "PHP",
      "SQL",
    ],
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "skill-2",
    name: "Frontend",
    skills: [
      "Next.js",
      "React",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "DaisyUI",
      "Recharts",
      "Leaflet",
    ],
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "skill-3",
    name: "Backend & Databases",
    skills: [
      "NestJS",
      ".NET Framework",
      "Prisma",
      "Drizzle ORM",
      "PostgreSQL",
      "MySQL",
      "AJAX",
      "JSON",
      "REST APIs",
    ],
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "skill-4",
    name: "Tools & Research",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Visual Studio",
      "DSA",
      "OOP",
      "OOAD",
      "Data Analysis",
      "AI/ML Research",
      "Academic Writing",
    ],
    isVisible: true,
    sortOrder: 4,
  },
];

export const DEFAULT_CERTIFICATIONS: CertificationData[] = [
  {
    id: "cert-1",
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    instructor: "Mirza Asif Mahmud",
    date: "Completed",
    url: null,
    isVisible: true,
    sortOrder: 1,
  },
];

export const DEFAULT_CLUBS: ClubData[] = [
  {
    id: "club-1",
    organization:
      "Engineering Students' Association of Bangladesh (ESAB) AIUB Unit Face",
    role: "Web Developer & Event Organizer",
    dateRange: "Jun 2026 – Present",
    description: null,
    isVisible: true,
    sortOrder: 1,
  },
  {
    id: "club-2",
    organization: "AIUB Performing Arts Club (APAC)",
    role: "Content Writer",
    dateRange: "Oct 2024 – Present",
    description:
      "Engaging deeply with cultural activities, creative expression, and content writing alongside like-minded, culturally driven peers.",
    isVisible: true,
    sortOrder: 2,
  },
  {
    id: "club-3",
    organization: "AIUB Astronomy and Space Science Club",
    role: "General Member",
    dateRange: "Active",
    description: null,
    isVisible: true,
    sortOrder: 3,
  },
  {
    id: "club-4",
    organization: "Duke of Edinburgh's International Award AIUB",
    role: "Direct Gold Award Candidate",
    dateRange: "Active",
    description: null,
    isVisible: true,
    sortOrder: 4,
  },
  {
    id: "club-5",
    organization: "IEEE AIUB Student Branch",
    role: "Former Member",
    dateRange: "Past",
    description: null,
    isVisible: true,
    sortOrder: 5,
  },
];

export const DEFAULT_AWARDS: AwardData[] = [];

export const DEFAULT_BLOG_POSTS: BlogPostData[] = [];
