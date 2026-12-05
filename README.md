# Fajar Raihan — Portfolio

A redesigned personal developer portfolio built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4.

## Design goals

- Accurate, grounded professional positioning.
- Clear hierarchy and readable typography.
- Responsive navigation and layouts.
- Project cards that explain the problem, contribution, and technology.
- Accessible semantic structure, visible focus states, and reduced-motion support.
- No dependency on remote stock images for core content.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Content to verify before publishing

The project descriptions and experience timeline are based on information previously shared by Fajar. Please verify every date, role title, project status, and public/private designation before using this as a live CV or recruitment portfolio.

Some projects are presented as personal, learning, or internal-workflow projects. They intentionally do not claim public demos or public source repositories where no exact URL was provided.

Update contact details and social URLs in `data/portfolio.ts`.

## Structure

```text
app/
  articles/page.tsx
  globals.css
  layout.tsx
  page.tsx
  projects/page.tsx
components/
  site-footer.tsx
  site-header.tsx
data/
  portfolio.ts
```

## Dynamic detail pages

Projects and articles use readable, number-prefixed slugs so each entry has a stable URL:

- Projects: `/projects/01-mecommerce`, `/projects/02-production-workflow-tracker`, `/projects/03-qc-tools`, `/projects/04-techos-winpe`
- Articles: `/articles/01-reusable-active-link-nextjs-app-router`

The slug is stored in `data/portfolio.ts`. Add a new item there with a unique `slug`; the detail route and static route parameters are generated from that data. Unknown slugs return a 404 page. The article detail page currently has a content placeholder because the full article text is not part of the portfolio data yet.
