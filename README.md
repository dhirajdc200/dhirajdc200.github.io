# Dhiraj DC, portfolio

A personal portfolio built with React, TypeScript, Vite and Tailwind CSS. It builds to plain HTML files, so it runs on any web host, with no server, database, paid service or API key.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```powershell
npm install
npm run dev
```

Open http://localhost:5173. Drafts are visible here, marked "Draft, not public".

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site that updates as you edit, drafts included |
| `npm run build` | Builds the public site into `build/client` |
| `npm run preview` | Shows the built site at http://localhost:4173, as a host would serve it |
| `npm run typecheck` | Finds missing or misspelled fields in the content files |
| `npm test` | Checks the built site in Chrome or Edge |
| `npm run images` | Makes web images, icons and social cards from `assets-original` |
| `npm run resume` | Makes the resume PDF from the resume page (build first) |
| `npm run zip` | Packs the full source into `release/portfolio-source.zip` |

## Where things are

```text
src/content/       Everything you write: profile, skills, experience, projects, journal
src/pages/         One file per page
src/components/    Reusable pieces
src/layouts/       Header and footer
src/styles/        theme.css has all colours and fonts
src/utils/         Drafts filter, search metadata, dates, cursor and scroll effects
src/types/         The shape of each content file
public/            Files served as they are: images, diagrams, resume
assets-original/   Full-size originals
scripts/           Image, resume, test, preview and zip tools
docs/              Guides
```

## Guides

- [Maintenance](docs/MAINTENANCE.md): how to change anything
- [Deployment](docs/DEPLOYMENT.md): GitHub Pages, custom domains, other hosts, backups
- [Assets and licences](docs/ASSETS.md)
- [Test report](docs/TEST-REPORT.md)

## Technical choices

**React Router with prerendering.** A plain Vite and React site sends an empty page that JavaScript fills in, which is weaker for search engines and gives every shared link the same preview. React Router is open source, uses Vite, and writes a finished HTML file for each page.

**CSS instead of an animation library.** The few animations here don't justify the extra download.

**Markdown for the journal.** Articles are plain files you could move to any other system.

**No contact form.** A form on a static site needs an outside service to deliver messages. The options are in the [deployment guide](docs/DEPLOYMENT.md#contact-form-options).
