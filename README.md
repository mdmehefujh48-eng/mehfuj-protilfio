# Mehfuj — Full-Stack Developer Portfolio

A multi-page **Next.js 15 (App Router)** portfolio website featuring a **light glassmorphism UI/UX**, responsive mobile-first layouts, interactive UI mockups, and structured case studies.

## Pages Included
- `/` — Home (Hero, code card, stats, featured projects, tech stack, services, testimonials, CTA)
- `/about` — About Me (Bio, career timeline, skills matrix, engineering values)
- `/projects` — Projects (Searchable & category-filterable portfolio grid)
- `/projects/[slug]` — Project Case Study (Challenge, solution, architecture highlights, outcomes, prev/next nav)
- `/services` — Services (Offerings, 4-step process, pricing packages, FAQ accordion)
- `/contact` — Contact (Validated interactive form, copy-email button, social links)

## Getting Started

1. Make sure **Node.js (LTS)** is installed (`node -v`). If not installed, download it from https://nodejs.org or run `winget install OpenJS.NodeJS.LTS`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization
Update your name, email, social links, experience, skills, and project details in one place:
- `src/lib/data.ts`
