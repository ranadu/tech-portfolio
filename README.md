# Tech Portfolio

Personal portfolio site built with Next.js (App Router), TypeScript, and Tailwind CSS.

Projects are data-driven: everything shown on the site comes from `lib/projects.ts`.
To add or edit a project, update that file, no component changes needed.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy

Deploys to Vercel with zero config. Push to a GitHub repo and import it at
vercel.com, or run `vercel` from the CLI.

## Structure

```
app/            App Router entry, layout, and page
components/      Nav, Hero, Work (filterable grid), ProjectCard
lib/projects.ts Single source of truth for project content
```
