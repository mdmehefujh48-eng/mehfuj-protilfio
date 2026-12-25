import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Sparkles,
  Zap,
  Quote,
  Terminal,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  SITE_CONFIG,
  STATS,
  TECH_STACK,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";

const serviceIcons = {
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  zap: Zap,
};

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="space-y-24 sm:space-y-28">
      {/* Hero Section */}
      <section className="container-page pt-6 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
              {SITE_CONFIG.availability}
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Hi, I&apos;m {SITE_CONFIG.name}.
              <span className="mt-1 block text-gradient">
                Full-Stack Developer
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              I design and engineer fast, scalable web applications using{" "}
              <span className="font-semibold text-slate-800">Next.js</span>,{" "}
              <span className="font-semibold text-slate-800">TypeScript</span>,
              and{" "}
              <span className="font-semibold text-slate-800">Node.js</span> —
              wrapped in clean, mobile-responsive light-glass interfaces.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/projects" className="btn-primary">
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-glass">
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.socials.email}
                  aria-label="Email"
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
              <span className="hidden h-4 w-px bg-slate-300/70 sm:block" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          {/* Right light-glass developer showcase card */}
          <div className="relative lg:col-span-5">
            <div className="glass-card relative rounded-3xl p-5 sm:p-6">
              {/* Top bar */}
              <div className="flex items-center justify-between border-b border-slate-200/60 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 font-display text-lg font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.28)]">
                    M
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">
                      {SITE_CONFIG.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Next.js · Node.js · PostgreSQL
                    </p>
                  </div>
                </div>
                <span className="glass-pill rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700">
                  ● ONLINE
                </span>
              </div>

              {/* Stylized code block */}
              <div className="mt-4 rounded-2xl border border-slate-200/70 bg-slate-50/85 p-4 font-mono text-xs leading-relaxed text-slate-700">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>developer.ts</span>
                </div>
                <p>
                  <span className="text-blue-600">const</span> mehfuj = {"{"}
                </p>
                <p className="pl-4">
                  role:{" "}
                  <span className="text-emerald-700">
                    &quot;Full-Stack Developer&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  stack: [
                  <span className="text-sky-700">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-sky-700">&quot;TS&quot;</span>,{" "}
                  <span className="text-sky-700">&quot;Node&quot;</span>],
                </p>
                <p className="pl-4">
                  ui:{" "}
                  <span className="text-indigo-600">
                    &quot;Light Glass &amp; Mobile First&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  shipping: <span className="text-blue-600">true</span>,
                </p>
                <p>{"};"}</p>
              </div>

              {/* Mini highlights */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/90 bg-white/75 p-3">
                  <Code2 className="h-4 w-4 text-blue-600" />
                  <p className="mt-2 font-display text-sm font-bold text-slate-900">
                    Clean Code
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Strict TypeScript &amp; scalable architecture
                  </p>
                </div>
                <div className="rounded-2xl border border-white/90 bg-white/75 p-3">
                  <Sparkles className="h-4 w-4 text-sky-600" />
                  <p className="mt-2 font-display text-sm font-bold text-slate-900">
                    Refined UX
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Airy light glass on every screen
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 text-center sm:p-6"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="container-page">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            align="left"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A curated look at recent full-stack applications, SaaS platforms, and modern storefronts crafted with performance and clarity."
          />
          <Link
            href="/projects"
            className="btn-glass shrink-0 px-5 py-2.5 text-xs sm:text-sm"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Tools I Build With"
          description="Modern full-stack technologies chosen for speed, developer clarity, and long-term maintainability."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {TECH_STACK.map((group) => (
            <div key={group.group} className="glass-card rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {group.group}
              </h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {group.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="glass-pill rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Capabilities"
          title="How I Can Help"
          description="From pixel-perfect light UI design to resilient backend APIs, every layer works harmoniously."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon =
              serviceIcons[service.icon as keyof typeof serviceIcons] || Layers;
            return (
              <div
                key={service.id}
                className="glass-card-hover rounded-3xl p-6 sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100 text-blue-600 shadow-glass-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link href="/services" className="btn-glass">
            See Services &amp; Process
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Client Notes"
          title="Trusted by Founders & Teams"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.author}
              className="glass-card flex h-full flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-blue-400" />
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-5 border-t border-slate-200/60 pt-4">
                <p className="font-display text-sm font-bold text-slate-900">
                  {t.author}
                </p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container-page">
        <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-sky-200/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-indigo-200/40 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-blue-700">
              <Sparkles className="h-3.5 w-3.5" />
              Ready to build something great?
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Let&apos;s turn your idea into a fast, refined web product.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Available for full-stack Next.js projects, clean UI redesigns, and
              long-term engineering partnerships.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary px-8">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="btn-glass px-8">
                Learn About Me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
