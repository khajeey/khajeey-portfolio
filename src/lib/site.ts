export const site = {
  name: "Khajeey",
  role: "Frontend Developer",
  title: "Frontend Developer · Web & Telegram Solutions",
  tagline:
    "I build modern websites, Telegram bots, and Telegram Mini Apps that help businesses grow.",
  location: "Tashkent, Uzbekistan",
  availability: "Available for freelance & contract work",

  contact: {
    email: "abdurahmonovhojiakbar65@gmail.com",
    telegram: "https://t.me/khajeey",
    telegramHandle: "@khajeey",
    github: "https://github.com/khajeey",
    githubHandle: "github.com/khajeey",
    phone: "+998 90 160 64 65",
    phoneHref: "tel:+998901606465",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Work", href: "#work" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ],

  stats: [
    { value: "20+", label: "Projects shipped" },
    { value: "3+", label: "Years building" },
    { value: "100%", label: "Mobile-first" },
    { value: "∞", label: "Coffee compiled" },
  ],

  about: {
    intro:
      "I'm Khajeey — a frontend developer obsessed with building digital products that feel fast, look premium, and actually move the needle for the businesses behind them.",
    pillars: [
      {
        k: "01",
        title: "Performance first",
        body: "Sub-second loads, smooth 60fps interactions, and bundles trimmed to the byte. Speed is a feature.",
      },
      {
        k: "02",
        title: "Built to scale",
        body: "Clean architecture and typed, reusable components — so the codebase grows without falling apart.",
      },
      {
        k: "03",
        title: "User experience",
        body: "Interfaces that feel obvious. Thoughtful motion, clear hierarchy, and details that earn trust.",
      },
    ],
  },

  services: [
    {
      icon: "globe",
      title: "Website Development",
      blurb: "High-converting sites engineered for speed and clarity.",
      items: [
        "Business websites",
        "Landing pages",
        "SaaS dashboards",
        "Admin panels",
        "Portfolio websites",
        "Responsive, mobile-first design",
      ],
    },
    {
      icon: "bot",
      title: "Telegram Bot Development",
      blurb: "Bots that automate the boring and sell while you sleep.",
      items: [
        "Customer support bots",
        "Automation bots",
        "Payment integration bots",
        "CRM integrations",
        "AI-powered Telegram bots",
      ],
    },
    {
      icon: "app",
      title: "Telegram Mini Apps",
      blurb: "Full apps living natively inside Telegram.",
      items: [
        "Interactive Mini Apps",
        "E-commerce Mini Apps",
        "Booking systems",
        "Gamification systems",
        "Custom business solutions",
      ],
    },
    {
      icon: "code",
      title: "Frontend Development",
      blurb: "Modern, typed, maintainable interfaces from scratch.",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Modern UI/UX implementation",
        "API integrations",
      ],
    },
  ],

  skills: [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "PostgreSQL",
    "Supabase",
    "Tailwind CSS",
    "Node.js",
    "Git",
    "REST APIs",
  ],

  projects: [
    {
      title: "HR Davomat",
      kind: "Attendance & HR dashboard",
      year: "2025",
      summary:
        "A real-time attendance platform for HR teams — live employee status, filterable presence tabs (present / absent / excused), and a clean operational dashboard built on shadcn/ui.",
      tech: ["React", "TypeScript", "shadcn/ui", "Tailwind CSS", "REST APIs"],
      accent: "blue",
      demo: "#",
      repo: "#",
      highlights: ["Live status board", "Status-based tabs", "Responsive UI"],
    },
    {
      title: "Najot Edu LMS",
      kind: "Learning management system",
      year: "2025",
      summary:
        "An education platform with an admin control center and a dedicated student portal — group management, course views, and a my-groups dashboard. Built with React, Vite and MUI.",
      tech: ["React", "Vite", "MUI", "JavaScript", "REST APIs"],
      accent: "violet",
      demo: "#",
      repo: "#",
      highlights: ["Admin + student panels", "Group management", "Course dashboards"],
    },
  ],

  tech: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Tailwind",
    "PostgreSQL",
    "Supabase",
    "Git",
    "REST",
    "Vite",
    "Telegram",
  ],
} as const;

export type Service = (typeof site.services)[number];
export type Project = (typeof site.projects)[number];
