import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectMockup } from "./ProjectMockup";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="glass-card-hover group flex h-full flex-col rounded-3xl p-4 sm:p-5"
    >
      <ProjectMockup type={project.mockupType} compact />

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="glass-pill rounded-full px-3 py-1 text-[11px] font-semibold text-blue-700">
            {project.category}
          </span>
          <span className="font-mono text-xs text-slate-400">{project.year}</span>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
          {project.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-slate-100/80 px-2.5 py-1 text-[11px] font-medium text-slate-600"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-200/60 pt-4 text-sm font-semibold text-slate-800">
          <span className="transition-colors group-hover:text-blue-600">
            View Case Study
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-glass-sm transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-blue-600 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
