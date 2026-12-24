# Deployment

## GitHub Pages (recommended, free)

The site is set up for `https://dhirajdc200.github.io`, which already hosts your previous portfolio. Publishing there replaces it. The old version stays in the Git history.

1. Set your name and email for this project. This applies to this project only. GitHub's private address keeps your email out of the history; find yours under GitHub, **Settings, Emails**.

```powershell
git init -b main
git config user.name "Dhiraj DC"
git config user.email "YOUR-PRIVATE-ADDRESS@users.noreply.github.com"
```

2. Connect the existing repository, keeping its history:

```powershell
git remote add origin https://github.com/dhirajdc200/dhirajdc200.github.io.git
git fetch origin
git reset --soft origin/main
git add -A
git status
```

Check the list. `_archive`, `node_modules` and `build` should not be in it.

3. On GitHub, open the repository's **Settings, Pages** and set **Source** to **GitHub Actions**.
4. Publish:

```powershell
git commit -m "New portfolio"
git push -u origin main
```

The **Actions** tab shows progress. From then on, every push to `main` checks, builds and publishes the site. A failed check stops the publish and leaves the live site as it was.

## Custom domain

1. Buy a domain from any registrar.
2. In **Settings, Pages**, enter it under **Custom domain** and follow the DNS instructions shown.
3. Change `url` in `src/content/site.ts`, and the address in `public/homelab.html`. Rebuild and remake the resume.
4. Turn on **Enforce HTTPS** once GitHub offers it.

## Any other host

Build with `npm run build` and upload everything in `build/client`. On Netlify, Cloudflare Pages or Vercel, use:

- Build command: `npm run build`
- Output folder: `build/client`

Change `url` in `src/content/site.ts` to the new address. The site must sit at the root of a domain. To run it in a subfolder, set `basename` in `react-router.config.ts` and `base` in `vite.config.ts`, and prefix the image paths that start with `/`.

## Contact form options

The site has no form, because a static site can't send email by itself. If you want one later:

| Option | Good | Consider |
| --- | --- | --- |
| Email link (built in) | Nothing to set up or break | Your address is public |
| Form service such as Formspree or Web3Forms | Quick to add | Messages pass through another company, and free plans have limits |
| Host's own forms, such as Netlify Forms | Simple if you host there | Ties you to that host |

Start with the email link. A form is worth adding only if you find people aren't writing.

## Back up and restore

GitHub is your main backup. For a separate copy, run `npm run zip` and store the file somewhere else.

To restore from a ZIP, extract it, then run `npm ci` and `npm run dev`. To undo a bad publish, run `git revert HEAD`, then `git push`.

## Moving on from the AI tool that built this

There is nothing to move. The project uses only open source packages, and no part of it contacts an AI service. Anyone with Node.js and an editor can maintain it.
