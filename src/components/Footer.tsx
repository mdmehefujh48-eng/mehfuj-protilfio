import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 px-4 pb-8 sm:px-6 lg:px-8">
      <div className="glass-card mx-auto max-w-6xl rounded-3xl p-6 sm:p-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 font-display text-sm font-bold text-white shadow-[0_6px_16px_rgba(37,99,235,0.25)]">
                M
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                {SITE_CONFIG.name}
                <span className="text-blue-600">.</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
              {SITE_CONFIG.availability}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pages
            </h3>
            <ul className="mt-3 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
              Connect
            </h3>
            <a
              href={SITE_CONFIG.socials.email}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition hover:text-blue-600"
            >
              {SITE_CONFIG.email}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-1 text-xs text-slate-500">{SITE_CONFIG.location}</p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.email}
                aria-label="Email"
                className="glass-pill flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:-translate-y-0.5 hover:text-blue-600"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.name}. Crafted with Next.js &amp; light glass UI.
          </p>
          <p>Fast · Accessible · Mobile-first</p>
        </div>
      </div>
    </footer>
  );
}
