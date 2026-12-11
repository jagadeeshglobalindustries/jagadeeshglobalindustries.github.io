# JGIX Website

Official website for **JGIX (Jagadeesh Global Industries)** — practical digital services for businesses.

## About

JGIX is a technology services brand and product-building initiative. Its near-term focus is client work, with
development of JGIX's own digital products alongside those services. The website avoids presenting unverified
client projects, launches, or company credentials.

## Services

- Website development
- Software development
- Python automation
- AI chatbot development
- API development and integration
- Database design and optimization
- Bug fixing and debugging
- Android application development
- WordPress development
- Web3 development
- Technical consulting

## Technology

- Next.js 14 App Router with static export
- React 18 and TypeScript
- Tailwind CSS and Framer Motion
- GitHub Actions deployment to GitHub Pages

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Checks

- `npm run build` — create the static site in `out/`
- `npm run lint` — run the configured Next.js lint checks
- `npx tsc --noEmit` — run the TypeScript check

## Contact enquiry behavior

GitHub Pages is static hosting; this site has no contact-form backend. The enquiry form validates the visitor's
details in the browser and prepares a `mailto:` draft. The visitor must review and send the email using their own
email app. If that is unavailable, they can email **official.jgix@gmail.com** directly. No form-service account,
API key or paid integration is used.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the static export when changes are pushed to
`main`. In repository **Settings → Pages**, select **GitHub Actions** as the source. The Next.js configuration
uses the repository name as a base path for project sites and the root path for `*.github.io` user/organization
sites.

## Project structure

- `app/` — app entry, layout metadata and global styles
- `components/` — homepage sections, navigation and enquiry form
- `lib/siteData.ts` — service, process, product-direction and site content
- `public/` — static assets, sitemap and robots directives
