import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { ProjectMockup } from "@/components/ProjectMockup";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="container-page space-y-12 pt-6 sm:pt-10">
      {/* Back link */}
      <Link
        href="/projects"
        className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Projects
      </Link>

      {/* Header */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="glass-pill rounded-full px-3.5 py-1 text-xs font-semibold text-blue-700">
            {project.category}
          </span>
          <span className="font-mono text-xs text-slate-500">
            {project.year}
          </span>
        </div>

        <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary px-5 py-2.5 text-sm"
          >
            Live Preview
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-glass px-5 py-2.5 text-sm"
          >
            Source Code
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Big Mockup */}
      <div className="glass-card rounded-3xl p-3 sm:p-5">
        <ProjectMockup type={project.mockupType} />
      </div>

      {/* Meta & Results */}
      <div className="grid gap-6 md:grid-cols-12">
        <div className="glass-card grid grid-cols-2 gap-4 rounded-3xl p-6 sm:grid-cols-3 md:col-span-7">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Role
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {project.role}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Timeline
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {project.timeline}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Category
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {project.category}
            </p>
          </div>
          <div className="col-span-2 border-t border-slate-200/60 pt-4 sm:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Technology Stack
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="glass-pill rounded-xl px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card flex flex-col justify-between gap-4 rounded-3xl p-6 md:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Key Outcomes
          </p>
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-white/80 p-3 text-center">
                <p className="font-display text-lg font-extrabold text-gradient sm:text-xl">
                  {m.value}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Challenge & Solution */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900">
            The Challenge
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {project.challenge}
          </p>
        </div>
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-slate-900">
            The Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Architecture &amp; Engineering Highlights
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-2xl bg-white/75 p-4 text-sm text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Next / Prev navigation */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href={`/projects/${prevProject.slug}`}
          className="glass-card-hover flex items-center gap-3 rounded-2xl p-5"
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-blue-600" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Previous Project
            </p>
            <p className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
              {prevProject.title}
            </p>
          </div>
        </Link>

        <Link
          href={`/projects/${nextProject.slug}`}
          className="glass-card-hover flex items-center justify-end gap-3 rounded-2xl p-5 text-right"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Next Project
            </p>
            <p className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-blue-600" />
        </Link>
      </div>
    </article>
  );
}
