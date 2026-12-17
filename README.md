# David Maguire's Website

My personal site: who I am, what I've built, and how to reach me. Live at [david-maguire.com](https://david-maguire.com).

## Tech Stack

- **Next.js 16** (App Router) with **React 19** and **TypeScript**
- **Tailwind CSS 3**
- **Lucide React** for icons

## How it is put together

The pages are server components that are built as static HTML and refreshed hourly. The only client-side code is the nav bar and the "show more" toggles.

```
dave-page/
├── src/
│   ├── app/
│   │   ├── page.tsx               # Home page
│   │   ├── layout.tsx             # Shell, metadata, nav and footer
│   │   ├── projects/[slug]/       # Project case study
│   │   ├── opengraph-image.tsx    # Link preview card
│   │   ├── robots.ts, sitemap.ts
│   │   └── api/resume/            # Redirect kept for old resume links
│   ├── components/                # Nav, project card, job card, small UI pieces
│   ├── data/
│   │   ├── site.ts                # Name, links, nav sections
│   │   ├── experience.ts          # Jobs, skills, education
│   │   └── projects.ts            # Project card and case study text
│   └── lib/atlas-stats.ts         # Live numbers from the Atlas Openings public API
└── public/
    ├── profile.jpg
    └── resume.pdf
```

To change what the site says, edit the files in `src/data/`. The pages only lay that content out.

## Getting Started

Needs Node.js 20.9 or newer.

```bash
git clone https://github.com/dmaguire15/dave-page.git
cd dave-page
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run lint     # ESLint
npm run build    # production build
npm start        # serve the production build
```
