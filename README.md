# MedStack Guide — portfolio Next.js sample

Opinionated **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4** starter shaped like a small health-tech marketing site: a landing route group, a sample multi-step funnel, and analytics hooks ready for PostHog.

This repo is meant to accompany job applications where you ship from session data, keep types strict, and iterate in small PRs.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The sample funnel lives at `/onboarding`.

## Folder map

| Path | Role |
|------|------|
| `src/app/layout.tsx` | Root layout, fonts, default metadata (`metadataBase` from config). |
| `src/app/(marketing)/` | Route group: shared marketing header/footer; URL stays `/`. |
| `src/app/onboarding/` | Funnel entry: nested layout + server `page.tsx` wrapping a client wizard. |
| `src/components/` | UI primitives, layout chrome, sections, and the onboarding wizard. |
| `src/lib/config/site.ts` | Product name, nav, and URLs — single place to edit copy. |
| `src/lib/analytics.ts` | Typed event names + `trackEvent` stub (swap in PostHog `capture`). |
| `src/types/` | Shared domain types (e.g. medication enum for the wizard). |

## Environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_APP_URL` for correct absolute URLs in production metadata.

## Scripts

- `npm run dev` — Turbopack dev server  
- `npm run build` — Production build  
- `npm run lint` — ESLint (Next core-web-vitals + TypeScript)

## What to say in an interview

- **Funnels:** Wizard state is explicit; step ids align with analytics payloads.  
- **Analytics:** Event names live in one module so taxonomy stays consistent across components.  
- **Structure:** Route groups separate marketing chrome from conversion flows without changing URLs.

## License

Private portfolio use — adjust as needed.
