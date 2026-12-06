# Shifat Hossain — Portfolio

A fast, static portfolio site for Shifat Hossain, Frontend Developer.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**.
No backend, no database, no API routes, no environment variables. All content
lives in one file: [`lib/data.ts`](lib/data.ts).

Live site: https://shifathossain.vercel.app

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this folder to a GitHub repo (e.g. `portfolio`).
2. Go to https://vercel.com/new and import the repo.
3. Leave every setting at its default (Framework: Next.js, Build Command:
   `next build`, Output Directory: default) and click **Deploy**.

No environment variables are needed.

## Edit content

Everything on the site comes from `lib/data.ts` — name, bio, skills,
projects, experience, education, IELTS, languages and links. Edit that one
file and rebuild; nothing else needs to change.

The three projects after GradLeap LMS are marked as sample projects in a
comment in `lib/data.ts`. Swap them with real work when it's ready.

## Notes

- No phone number or home address is published on the site — city and
  country only.
- No external images: the design uses CSS gradients, a grid texture and
  inline SVG only, so the site stays fast.
