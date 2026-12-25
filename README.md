# BMAI-PAGE

Course website of the ETH Zurich module "Building Machine Learning and AI Applications" (BMAI), spring semester 2027:

https://eth-bmai-fs27.github.io/BMAI-PAGE/

Four weekends with their Friday and Saturday agendas, materials and coding exercises, and a calendar with an `.ics`
export.

## Commands

```bash
npm ci
```

```bash
npm run dev
```

`npm run build` checks the types and builds the site into `dist/`; `npm run preview` serves that build.

## Where things are

| File | Content |
|---|---|
| `src/data/weekends.ts` | the four weekends: agendas, links, materials, exercises. The helpers for links are at its top |
| `src/data/course.ts` | what changes with the semester: its name, the GitHub organisation, the buttons of the home page |
| `src/data/officeHours.ts` | the address of the booking sheet for office hours; while it is empty, the site shows no office hours |
| `public/` | the files the site serves itself: copies |
| `scripts/copy-materials.sh` | makes these copies and those in the public exercise repositories; `live` compares what is online with the originals. `copy <name>` and `live <name>` take only the lines with that name |

A link set to `SOON` shows as "Soon" until its material exists. The calendar and its export follow from the dates in
`weekends.ts`.

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it on GitHub Pages. The site
lives under `/BMAI-PAGE/`: `base: './'` in `vite.config.ts` and the hash routing in `src/main.tsx` belong to that.

## The next semester

1. Copy the committed files without `public/` except `public/favicon.svg`.
2. Edit `src/data/course.ts`, `src/data/weekends.ts`, the title and the description in `index.html`, the table and the
   organisation in `scripts/copy-materials.sh`, and this file.
3. Create the repository in the organisation and turn on its Pages before the first push:
   `gh api -X POST repos/<organisation>/BMAI-PAGE/pages -f build_type=workflow`.
