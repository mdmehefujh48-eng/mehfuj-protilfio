import type { Metadata } from "next";
import { Clock, Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm, CopyEmailButton } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mehfuj for full-stack Next.js projects, UI/UX redesigns, or collaboration inquiries.",
};

export default function ContactPage() {
  return (
    <div className="container-page space-y-10 pt-6 sm:pt-10">
      <SectionHeader
        eyebrow="Contact"
        title="Let's Build Together"
        description="Have a project in mind, need a modern Next.js portfolio or SaaS, or just want to say hello? Drop a message below."
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left info stack */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Email
                  </p>
                  <a
                    href={SITE_CONFIG.socials.email}
                    className="text-sm font-bold text-slate-900 hover:text-blue-600"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
              <CopyEmailButton />
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Response Time
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {SITE_CONFIG.responseTime}
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Social Profiles
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600"
              >
                <Twitter className="h-4 w-4" />
                Twitter
              </a>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
