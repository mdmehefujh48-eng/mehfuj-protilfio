import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import { SERVICES, PROCESS_STEPS, PRICING_TIERS } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack Next.js development, light-glass UI/UX design, backend APIs, and performance optimization services by Mehfuj.",
};

const iconMap = {
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  zap: Zap,
};

export default function ServicesPage() {
  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Header + Services Grid */}
      <section className="container-page pt-6 sm:pt-10">
        <SectionHeader
          eyebrow="Services"
          title="End-to-End Web Development"
          description="Tailored engineering and refined light-glass UI/UX for startups, founders, and growing teams."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon =
              iconMap[service.icon as keyof typeof iconMap] || Layers;
            return (
              <div
                key={service.id}
                className="glass-card-hover flex flex-col rounded-3xl p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100 text-blue-600 shadow-glass-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-200/60 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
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
      </section>

      {/* Process */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Process"
          title="Simple, Transparent Workflow"
          description="Four focused phases designed to take your idea smoothly from sketch to live product."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="glass-card rounded-3xl p-6">
              <span className="font-mono text-xs font-bold text-blue-600">
                STEP {item.step}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container-page">
        <SectionHeader
          eyebrow="Packages"
          title="Flexible Engagement Options"
          description="Clear starting points — every project receives a custom quote based on scope and timeline."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 ${
                tier.highlighted
                  ? "glass-card border-blue-300/80 ring-2 ring-blue-500/20 shadow-[0_20px_50px_rgba(37,99,235,0.12)]"
                  : "glass-card"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {tier.name}
                  </h3>
                  {tier.highlighted && (
                    <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-4 font-display text-4xl font-extrabold text-slate-900">
                  {tier.price}
                </p>
                <p className="mt-1 text-xs font-medium text-blue-600">
                  {tier.note}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {tier.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-slate-200/60 pt-5">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className={`mt-8 w-full ${
                  tier.highlighted ? "btn-primary" : "btn-glass"
                }`}
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page">
        <SectionHeader
          eyebrow="FAQ"
          title="Common Questions"
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
