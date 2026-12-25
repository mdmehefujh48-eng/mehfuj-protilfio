import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Compass,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, EXPERIENCE, SKILLS_MATRIX } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${SITE_CONFIG.name}, a full-stack developer building fast Next.js applications with serene light-glass UI.`,
};

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: "Clarity Over Clutter",
    description:
      "Every pixel, border, and spacing step should help users focus on what matters — never distract them.",
  },
  {
    icon: Code2,
    title: "Full-Stack Ownership",
    description:
      "From responsive React components to indexed database queries, I think through the entire system.",
  },
  {
    icon: HeartHandshake,
    title: "Calm Communication",
    description:
      "Clear updates, realistic timelines, and honest technical trade-offs keep every project moving smoothly.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Intro Hero */}
      <section className="container-page pt-6 sm:pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-blue-700">
              <Compass className="h-3.5 w-3.5" />
              About Me
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              I build calm, reliable software for the{" "}
              <span className="text-gradient">modern web.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              I&apos;m {SITE_CONFIG.name}, a full-stack developer passionate
              about combining solid backend engineering with crisp, airy light-mode
              UI/UX. I specialize in Next.js, React, TypeScript, Node.js, and
              modern databases like PostgreSQL and MongoDB.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether I&apos;m launching a multi-tenant SaaS dashboard, a headless
              e-commerce store, or a custom portfolio, my goal is always the same:
              fast load times, effortless mobile responsiveness, and code that
              teams genuinely enjoy maintaining.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/projects" className="btn-primary">
                See My Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-glass">
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right profile card */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col items-center text-center">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 font-display text-4xl font-extrabold text-white shadow-[0_14px_32px_rgba(37,99,235,0.28)]">
                  M
                  <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white bg-emerald-500" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
                  {SITE_CONFIG.name}
                </h2>
                <p className="text-sm font-medium text-blue-600">
                  {SITE_CONFIG.role}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {SITE_CONFIG.location}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200/60 pt-5 text-center">
                <div className="rounded-2xl bg-white/75 p-3">
                  <p className="font-display text-xl font-bold text-slate-900">
                    4+
                  </p>
                  <p className="text-[11px] text-slate-500">Years Building</p>
                </div>
                <div className="rounded-2xl bg-white/75 p-3">
                  <p className="font-display text-xl font-bold text-slate-900">
                    28+
                  </p>
                  <p className="text-[11px] text-slate-500">Projects Shipped</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Experience"
          title="Career Journey"
          description="Roles where I grew from crafting sharp frontend interfaces to leading full-stack delivery."
        />

        <div className="relative mx-auto mt-10 max-w-3xl space-y-5">
          {EXPERIENCE.map((item) => (
            <div
              key={item.role}
              className="glass-card-hover flex flex-col gap-3 rounded-3xl p-6 sm:flex-row sm:items-start sm:gap-6"
            >
              <div className="flex shrink-0 items-center gap-2 sm:w-40 sm:flex-col sm:items-start">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Briefcase className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {item.period}
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-blue-600">
                  {item.company}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Skills"
          title="Technical Depth"
          description="Balanced mastery across frontend craft, backend reliability, and cloud delivery."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SKILLS_MATRIX.map((group) => (
            <div key={group.category} className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {group.category}
              </h3>
              <div className="mt-5 space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold sm:text-sm">
                      <span className="text-slate-700">{skill.name}</span>
                      <span className="font-mono text-blue-600">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Principles & Education */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Values"
          title="How I Approach Every Build"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="glass-card rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="glass-card mt-6 flex flex-col items-start gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Continuous Learning &amp; Engineering Foundations
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Computer Science background, focused on web architecture, data
                structures, modern UI systems, and cloud-native Next.js apps.
              </p>
            </div>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Let&apos;s Connect
          </Link>
        </div>
      </section>
    </div>
  );
}
