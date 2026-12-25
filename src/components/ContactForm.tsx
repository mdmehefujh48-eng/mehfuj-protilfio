"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Copy, Check } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

const PROJECT_TYPES = [
  "Full-Stack Web App",
  "Portfolio / Landing Site",
  "UI/UX Redesign",
  "API & Backend Work",
];

const BUDGETS = ["< $500", "$500 – $1,500", "$1,500 – $3,000", "$3,000+"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and project details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-8 text-center sm:p-12">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 shadow-glass-sm">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
          Message received, {name}!
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Thanks for reaching out about <strong className="text-slate-800">{projectType}</strong>.
          I&apos;ll reply to <strong className="text-slate-800">{email}</strong> within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setSubmitted(false);
          }}
          className="btn-glass mt-6"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-card space-y-5 rounded-3xl p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
          >
            Your Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rahim Ahmed"
            className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>
      </div>

      <div>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
          What are we building?
        </span>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((type) => {
            const active = projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white/75 text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
          Estimated Budget
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BUDGETS.map((b) => {
            const active = budget === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBudget(b)}
                className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                  active
                    ? "border border-blue-200 bg-blue-50 text-blue-700 shadow-sm"
                    : "border border-white/80 bg-white/65 text-slate-600 hover:bg-white"
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
        >
          Project Details
        </label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your idea, key features, or target launch timeline..."
          className="glass-input w-full resize-none rounded-2xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-rose-200 bg-rose-50/90 px-4 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full py-3.5 sm:w-auto sm:px-8">
        Send Message
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-white hover:text-blue-600"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          Copy
        </>
      )}
    </button>
  );
}
