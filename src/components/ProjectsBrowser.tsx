"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "SaaS",
  "E-Commerce",
  "Frontend",
];

export function ProjectsBrowser() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter & search bar */}
      <div className="glass-card flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_6px_18px_rgba(37,99,235,0.25)]"
                    : "bg-white/70 text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stack or project..."
            className="glass-input w-full rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-12 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            No matching projects found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setQuery("");
            }}
            className="btn-glass mt-5"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
