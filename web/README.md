# Shield SaaS — Web

Marketing & pricing site for the Shield SaaS corporate security platform.
Built with [Next.js](https://nextjs.org) (App Router) and [Tailwind CSS](https://tailwindcss.com).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the site.

## Project structure

```
src/
  app/            # App Router pages, layout, global styles
  components/      # Landing page sections (Header, Hero, Pricing, ...)
  lib/packages.ts  # Package/pricing tier data (single source of truth)
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel, click **Add New → Project → Import Git Repository**.
3. If this app lives in a `web/` subfolder of a larger repo, set **Root
   Directory** to `web` in the project settings.
4. Vercel auto-detects Next.js — no extra build configuration needed.

## Roadmap

This is the v1 marketing site. Planned next steps (see root-level
`dokuman/YOL_HARITASI.md`):

- Auth & multi-tenant dashboard (Supabase)
- Live data from the Starter/Security/Enterprise agents
- Billing/subscription integration
