# Shifat Hossain — Portfolio

My personal portfolio site — dark, fast, and a little playful. There's an
ambient snake game roaming the page behind the content; try to spot it.

🔗 **Live:** https://shifathossain.vercel.app

Built with **Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion**.
Static only — no backend, no database, no API routes, no environment variables.

## Highlights

- Animated intro splash and section reveals (Framer Motion), respecting
  `prefers-reduced-motion`
- Ambient snake game adapted from
  [nandinigoyaldev/Portfolio](https://github.com/nandinigoyaldev/Portfolio),
  chasing code fragments across the page
- Projects, experience, skills and IELTS score sections, all driven by one
  data file: [`lib/data.ts`](lib/data.ts)
- Downloadable CV (PDF) and Open Graph preview image
- Fully responsive, phone to desktop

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

Deployed on Vercel with default Next.js settings. No environment variables needed.

---

Built by [Shifat Hossain](https://github.com/Shifourt) ·
[Portfolio](https://shifathossain.vercel.app) ·
[LinkedIn](https://www.linkedin.com/in/shifathere/)
