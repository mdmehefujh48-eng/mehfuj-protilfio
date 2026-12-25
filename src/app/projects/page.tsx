import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse full-stack web applications, SaaS dashboards, storefronts, and light-glass UI systems built by Mehfuj.",
};

export default function ProjectsPage() {
  return (
    <div className="container-page space-y-10 pt-6 sm:pt-10">
      <SectionHeader
        eyebrow="Portfolio"
        title="Projects & Case Studies"
        description="Filter by category or search by technology stack to explore how I design, architect, and ship modern web products."
      />
      <ProjectsBrowser />
    </div>
  );
}
