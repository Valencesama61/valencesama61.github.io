# Portfolio

Nuxt 4 + TypeScript portfolio, bilingual (fr at `/`, en at `/en`), prerendered. No database: projects, experience and skills live in `app/data/`.

## Commands

```bash
pnpm install
pnpm dev         # local dev server
pnpm test        # vitest (pure logic, i18n parity)
pnpm lint
pnpm typecheck
pnpm generate    # static output in .output/public
```

## Deployment

The site is fully static: `pnpm generate` writes `.output/public`. Contact is a `mailto:` link and no environment variable is required.

GitHub Pages deploys it from `main` through `.github/workflows/deploy.yml` (lint, tests, typecheck, build). This folder is the root of its own repository named `<user>.github.io`, so the site lives at the root of the domain. In the repository settings, set Pages, Source to GitHub Actions. If the address changes, update `NUXT_PUBLIC_SITE_URL` in the workflow: the sitemap, canonical links and share image use it.

## Content to maintain

- Interface texts: `i18n/locales/fr.json` and `en.json` (a test checks both have the same keys).
- Experience: `app/data/experience.ts`, both languages in the same entry. Leave `end` out for a current job.
- Projects (max 6 shown): `app/data/projects.ts`, plus `projects.items.<id>` in both locale files. Images are at most 1600px wide and under 150 KB (a test checks the weight).
- Case studies: `app/data/caseStudies.ts`, then `caseStudy: true` on the project. This creates `/projets/<id>` and `/en/projects/<id>` and adds them to the sitemap. Every part of a study is optional, and a project without one has no page.
- Facts come from the CVs or from public documentation. Client product names are not published: a test rejects the known ones.
- Profile, email, social links, CV files (one per language, `public/cv/`): `app/data/profile.ts`.
- Keep `|` and `@` out of locale messages, and use `{` and `}` only for placeholders such as `{name}`: vue-i18n reads them as syntax.

## Terminal

Desktop only (hidden under 720px). Commands are parsed in `app/utils/terminal/`, and page blocks marked `.avoid` get right padding so text stays clear of the window (`app/utils/avoid.ts`).
