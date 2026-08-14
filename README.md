# Shield SaaS — Corporate Data Security & IT Operations Platform

A SaaS security platform for companies: asset inventory, activity monitoring,
threat detection, phishing simulation, compliance and backup — unified in one
dashboard. Sold as tiered packages (Starter / Security / Enterprise).

## Repository structure

```
web/       Next.js marketing & pricing site (deployed to Vercel)
modules/   Self-hosted building blocks the platform integrates
           (osquery/Fleet, Wazuh, USBGuard, Zeek, GoPhish, GLPI, ...)
dokuman/   Roadmap and internal planning docs (Turkish)
```

## Status

- **v1 (current):** `web/` — public marketing & pricing site.
- **Next:** authentication + multi-tenant dashboard, live agent data,
  billing. See `dokuman/YOL_HARITASI.md` for the full roadmap.

## Local development (web site)

```bash
cd web
npm install
npm run dev
```

## Deployment

- **Web app:** Vercel (Root Directory = `web`).
- **modules/**: self-hosted per-customer or per-environment (Docker), not
  part of the Vercel deployment.

## Important note

This project is for legitimate corporate IT security use only. Deployment to
a company's devices/network must only happen with a signed agreement and
under the awareness of that company's IT department.
