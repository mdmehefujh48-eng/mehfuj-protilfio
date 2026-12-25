export type ProjectCategory = "Full-Stack" | "SaaS" | "E-Commerce" | "Frontend";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  timeline: string;
  description: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  metrics: ProjectMetric[];
  mockupType:
    | "analytics"
    | "commerce"
    | "workspace"
    | "fintech"
    | "booking"
    | "cms";
  accent: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export const SITE_CONFIG = {
  name: "Mehfuj",
  fullName: "Mehfuj",
  role: "Full-Stack Developer",
  tagline: "Crafting fast, scalable web applications with serene light-glass UI.",
  location: "Remote · Available Worldwide",
  email: "hello@mehfuj.dev",
  availability: "Available for freelance & full-time roles",
  responseTime: "Replies within 24 hours",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    email: "mailto:hello@mehfuj.dev",
  },
};

export const STATS = [
  { label: "Years Experience", value: "4+" },
  { label: "Shipped Projects", value: "28+" },
  { label: "Client Satisfaction", value: "99%" },
  { label: "Avg. Lighthouse Score", value: "98" },
];

export const TECH_STACK = [
  {
    group: "Frontend & UI",
    description: "Pixel-accurate, accessible, mobile-first interfaces",
    items: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
    ],
  },
  {
    group: "Backend & APIs",
    description: "Resilient server architecture and clean data contracts",
    items: [
      "Node.js",
      "Express",
      "REST & GraphQL",
      "Server Actions",
      "Auth.js / JWT",
      "WebSockets",
    ],
  },
  {
    group: "Database & Cloud",
    description: "Fast queries, automated deployments, and monitoring",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Prisma ORM",
      "Redis",
      "Vercel",
      "Docker",
    ],
  },
  {
    group: "Workflow & Quality",
    description: "Maintainable codebases built for real teams",
    items: [
      "Git & GitHub",
      "CI/CD Pipelines",
      "Playwright",
      "Vitest",
      "Figma to Code",
      "SEO & Core Web Vitals",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "pulseboard-saas",
    title: "PulseBoard Analytics",
    subtitle: "Real-time SaaS revenue & product telemetry platform",
    category: "SaaS",
    year: "2026",
    role: "Lead Full-Stack Developer",
    timeline: "8 Weeks",
    description:
      "A multi-tenant analytics dashboard enabling SaaS teams to monitor MRR, churn, feature adoption, and API latency in a crisp light-glass interface.",
    challenge:
      "Founders were juggling spreadsheets, Stripe exports, and slow legacy dashboards that lagged on mobile and lacked team permissions.",
    solution:
      "Architected a Next.js App Router application backed by PostgreSQL, Prisma, and Redis caching with role-based access, instant date-range filtering, and responsive charts.",
    highlights: [
      "Sub-200ms cached API responses for 12-month cohort reports",
      "Multi-tenant workspace switching with RBAC permissions",
      "Automated Stripe webhook ingestion and CSV/PDF reporting",
      "Mobile-first frosted glass cards with accessible contrast",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Tailwind"],
    metrics: [
      { label: "Query Speed", value: "3.4x faster" },
      { label: "Active Teams", value: "140+" },
      { label: "Lighthouse", value: "99 / 100" },
    ],
    mockupType: "analytics",
    accent: "from-blue-500 to-sky-400",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "auracart-storefront",
    title: "AuraCart Storefront",
    subtitle: "Headless e-commerce experience with instant checkout",
    category: "E-Commerce",
    year: "2026",
    role: "Full-Stack Developer",
    timeline: "6 Weeks",
    description:
      "A serene, lightning-fast headless storefront with smart product filtering, persistent slide-over cart, Stripe payments, and an inventory admin panel.",
    challenge:
      "The client's previous store suffered from 4-second load times on mobile and a clunky multi-step checkout that caused high cart abandonment.",
    solution:
      "Rebuilt the storefront using Next.js Server Components, optimistic cart updates, edge-cached product pages, and a streamlined one-page Stripe checkout flow.",
    highlights: [
      "Instant client-side filtering across color, size, and price",
      "Optimistic cart drawer synced across tabs and devices",
      "Admin dashboard for stock updates, coupons, and order status",
      "Structured SEO schema boosting organic product discovery",
    ],
    stack: ["Next.js", "React", "Stripe", "MongoDB", "Tailwind CSS"],
    metrics: [
      { label: "Conversion Lift", value: "+38%" },
      { label: "Mobile LCP", value: "1.1s" },
      { label: "Cart Drop-off", value: "-27%" },
    ],
    mockupType: "commerce",
    accent: "from-indigo-500 to-blue-400",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "flowdesk-workspace",
    title: "FlowDesk Workspace",
    subtitle: "Collaborative sprint planner & knowledge hub for dev teams",
    category: "Full-Stack",
    year: "2025",
    role: "Full-Stack Engineer",
    timeline: "10 Weeks",
    description:
      "An all-in-one project management app uniting kanban boards, rich markdown docs, inline comments, and real-time presence indicators.",
    challenge:
      "Small engineering teams needed a calmer, faster alternative to bloated enterprise tools without sacrificing real-time collaboration.",
    solution:
      "Built a keyboard-friendly Next.js + Node.js platform using WebSockets for live board sync, PostgreSQL full-text search, and crisp frosted surfaces.",
    highlights: [
      "Live cursor & status sync across connected team members",
      "Command palette (`Ctrl+K`) for rapid task navigation",
      "Granular activity timeline with `@mention` notifications",
      "Clean light UI designed to reduce visual fatigue during long sprints",
    ],
    stack: ["Next.js", "Node.js", "Socket.io", "PostgreSQL", "TypeScript"],
    metrics: [
      { label: "Daily Sync Events", value: "12K+" },
      { label: "Avg. Task Load", value: "85ms" },
      { label: "Team Retention", value: "94%" },
    ],
    mockupType: "workspace",
    accent: "from-emerald-500 to-teal-400",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    slug: "clearledger-fintech",
    title: "ClearLedger Finance",
    subtitle: "Smart budgeting, cash-flow tracking & invoicing suite",
    category: "SaaS",
    year: "2025",
    role: "Full-Stack Developer",
    timeline: "7 Weeks",
    description:
      "A calm personal and freelance finance tracker offering automated expense categorization, recurring invoices, and clear monthly cash-flow snapshots.",
    challenge:
      "Freelancers struggled to track client payments, tax reserves, and monthly burn across multiple accounts.",
    solution:
      "Delivered a secure full-stack dashboard with encrypted API tokens, instant PDF invoice generation, and clean mobile-ready spending visualizations.",
    highlights: [
      "Automated recurring invoice reminders and status tracking",
      "Smart budget caps with soft visual threshold alerts",
      "Exportable tax-ready summaries in CSV and PDF formats",
      "End-to-end validation with Zod and strict server authorization",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod"],
    metrics: [
      { label: "Invoices Sent", value: "4,200+" },
      { label: "Uptime", value: "99.98%" },
      { label: "Setup Time", value: "< 3 min" },
    ],
    mockupType: "fintech",
    accent: "from-sky-500 to-cyan-400",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    slug: "havenstay-booking",
    title: "HavenStay Bookings",
    subtitle: "Modern reservation portal with live availability calendar",
    category: "Full-Stack",
    year: "2025",
    role: "Full-Stack Developer",
    timeline: "5 Weeks",
    description:
      "A boutique stay booking platform featuring interactive date-range selection, dynamic pricing rules, host dashboards, and automated email confirmations.",
    challenge:
      "Double bookings and slow manual confirmation emails created friction for both guests and property hosts.",
    solution:
      "Implemented transactional database locks during checkout, an intuitive mobile calendar UI, and instant Resend email notifications.",
    highlights: [
      "Conflict-free reservation engine with transactional safety",
      "Dynamic seasonal pricing and instant fee breakdowns",
      "Host portal to manage rooms, photos, and guest messages",
      "Touch-optimized mobile browsing and booking drawer",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    metrics: [
      { label: "Double Bookings", value: "0" },
      { label: "Mobile Traffic", value: "74%" },
      { label: "Booking Time", value: "45 sec" },
    ],
    mockupType: "booking",
    accent: "from-violet-500 to-indigo-400",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    slug: "lumina-design-system",
    title: "Lumina UI System",
    subtitle: "Accessible light-glass component library & docs portal",
    category: "Frontend",
    year: "2024",
    role: "UI Engineer",
    timeline: "4 Weeks",
    description:
      "A reusable Next.js & Tailwind component library featuring 40+ accessible primitives, live interactive docs, responsive layouts, and copy-ready snippets.",
    challenge:
      "Multiple product teams were duplicating modals, inputs, and cards with inconsistent spacing and accessibility gaps.",
    solution:
      "Crafted a documented design system with strict TypeScript props, keyboard navigation, and refined translucent light-mode tokens.",
    highlights: [
      "40+ responsive, keyboard-accessible UI components",
      "Live prop playgrounds with instant code copy",
      "WCAG AA contrast-verified light glass tokens",
      "Zero runtime bloat and tree-shakeable exports",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "MDX", "Storybook"],
    metrics: [
      { label: "Components", value: "42" },
      { label: "Bundle Size", value: "14 KB" },
      { label: "Dev Speed", value: "2.5x" },
    ],
    mockupType: "cms",
    accent: "from-blue-600 to-cyan-500",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const SERVICES = [
  {
    id: "fullstack",
    title: "Full-Stack Web Applications",
    summary:
      "End-to-end Next.js & Node.js applications engineered from database schema to polished deployment.",
    deliverables: [
      "Next.js App Router & TypeScript architecture",
      "Secure auth, roles & database modeling",
      "Scalable REST / Server Action APIs",
      "CI/CD deployment on Vercel or Docker",
    ],
    icon: "layers",
  },
  {
    id: "uiux",
    title: "UI/UX & Light-Glass Frontend",
    summary:
      "Clean, airy, mobile-responsive interfaces that feel effortless to navigate on every screen size.",
    deliverables: [
      "Responsive Figma-to-code implementation",
      "Custom design systems & component libraries",
      "Micro-interactions & smooth transitions",
      "Accessibility & visual polish audits",
    ],
    icon: "sparkles",
  },
  {
    id: "api",
    title: "Backend, APIs & Integrations",
    summary:
      "Reliable server-side systems connecting payments, third-party services, and real-time data.",
    deliverables: [
      "PostgreSQL / MongoDB schema optimization",
      "Stripe, email & webhook integrations",
      "Redis caching & rate-limiting",
      "API documentation & error monitoring",
    ],
    icon: "database",
  },
  {
    id: "perf",
    title: "Performance & SEO Optimization",
    summary:
      "Turning sluggish web apps into lightning-fast experiences that rank higher and convert better.",
    deliverables: [
      "Core Web Vitals & Lighthouse tuning",
      "Bundle splitting & image optimization",
      "Technical SEO metadata & sitemaps",
      "Ongoing maintenance & feature sprints",
    ],
    icon: "zap",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "We clarify goals, target users, core features, and timelines so every build starts with crisp direction.",
  },
  {
    step: "02",
    title: "Architecture & UI Design",
    description:
      "I map out the database schema, routes, and clean light-glass UI layouts optimized for mobile first.",
  },
  {
    step: "03",
    title: "Full-Stack Build",
    description:
      "Rapid iterative development with TypeScript, live preview links, and clean maintainable code throughout.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Thorough QA, performance checks, production deployment, and smooth handover with post-launch care.",
  },
];

export const PRICING_TIERS = [
  {
    name: "Landing & Portfolio",
    price: "$490",
    note: "Starting price · 1–2 weeks",
    description:
      "Ideal for founders, creators, or businesses needing a striking responsive web presence.",
    features: [
      "Up to 4 custom responsive pages",
      "Refined light-glass UI/UX design",
      "Contact form & SEO essentials",
      "Fast Vercel deployment",
    ],
    highlighted: false,
  },
  {
    name: "Full-Stack Web App",
    price: "$1,450",
    note: "Most popular · 3–6 weeks",
    description:
      "Complete SaaS, storefront, or custom platform with backend, database, and admin tools.",
    features: [
      "Next.js + TypeScript + Database",
      "Authentication & role permissions",
      "Payments, APIs & admin dashboard",
      "Performance QA & 30-day support",
    ],
    highlighted: true,
  },
  {
    name: "Dedicated Retainer",
    price: "Custom",
    note: "Monthly sprint partnership",
    description:
      "Ongoing feature development, UI upgrades, and scaling support alongside your team.",
    features: [
      "Priority weekly deliverables",
      "Direct Slack / async communication",
      "Code reviews & performance tuning",
      "Flexible scope as you grow",
    ],
    highlighted: false,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Mehfuj transformed our messy prototype into a calm, ultra-fast Next.js SaaS. Our customers immediately noticed how smooth the new light UI feels on mobile.",
    author: "Arif Rahman",
    role: "Founder, PulseBoard",
  },
  {
    quote:
      "Clean code, sharp eye for spacing and typography, and rock-solid backend delivery. He shipped our headless storefront ahead of schedule.",
    author: "Nadia Karim",
    role: "Product Lead, AuraCart",
  },
  {
    quote:
      "Rare to find a full-stack engineer who cares just as much about API speed and database structure as pixel-level UI craft.",
    author: "Daniel Brooks",
    role: "CTO, FlowDesk",
  },
];

export const EXPERIENCE = [
  {
    period: "2024 — Present",
    role: "Senior Full-Stack Developer (Freelance)",
    company: "Independent Studio",
    description:
      "Partnering with startups and founders globally to design, architect, and launch Next.js SaaS apps, storefronts, and custom internal tools.",
  },
  {
    period: "2022 — 2024",
    role: "Full-Stack Software Engineer",
    company: "Northstar Digital Labs",
    description:
      "Built multi-tenant web platforms with React, Next.js, Node.js, and PostgreSQL. Led the migration to TypeScript and a unified light UI design system.",
  },
  {
    period: "2021 — 2022",
    role: "Frontend & UI Developer",
    company: "BrightPixel Studio",
    description:
      "Delivered responsive marketing sites, interactive dashboards, and accessible component libraries with strong Lighthouse and Core Web Vitals scores.",
  },
];

export const SKILLS_MATRIX = [
  {
    category: "Frontend Engineering",
    skills: [
      { name: "Next.js & React", level: 96 },
      { name: "TypeScript / JavaScript", level: 94 },
      { name: "Tailwind CSS & Glass UI", level: 97 },
      { name: "Responsive & Accessibility", level: 95 },
    ],
  },
  {
    category: "Backend & Infrastructure",
    skills: [
      { name: "Node.js & REST APIs", level: 92 },
      { name: "PostgreSQL / Prisma", level: 90 },
      { name: "MongoDB & Redis", level: 86 },
      { name: "Auth, Payments & Cloud", level: 88 },
    ],
  },
];

export const FAQS = [
  {
    q: "How do we start a project together?",
    a: "Send a quick message through the Contact page with your idea, timeline, and goals. I’ll reply within 24 hours with clarifying questions, a clear plan, and a transparent quote.",
  },
  {
    q: "Will my website be fully mobile responsive?",
    a: "Yes — every layout is crafted mobile-first and tested across phones, tablets, laptops, and wide desktop screens with crisp touch targets and fast load times.",
  },
  {
    q: "Do you handle both frontend UI and backend/database?",
    a: "Absolutely. As a full-stack developer, I handle everything from light-glass UI/UX implementation to Node.js APIs, PostgreSQL/MongoDB databases, authentication, and deployment.",
  },
  {
    q: "Can you redesign or improve my existing Next.js site?",
    a: "Yes! I frequently modernize legacy UIs into clean light-mode designs, fix responsiveness issues, boost Lighthouse speed, and add new full-stack features.",
  },
];
