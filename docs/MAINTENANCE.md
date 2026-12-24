# Maintenance guide

Almost every change happens in `src/content`. Run `npm run dev` while you edit and the browser updates as you save. Commands are for Windows PowerShell.

## First-time setup

1. Install [Node.js](https://nodejs.org) (the LTS version), [Git](https://git-scm.com) and [VS Code](https://code.visualstudio.com).
2. Get the project and open it:

```powershell
git clone https://github.com/dhirajdc200/dhirajdc200.github.io.git
cd dhirajdc200.github.io
npm install
code .
npm run dev
```

If PowerShell says running scripts is disabled, use `npm.cmd` in place of `npm`.

## After any change

```powershell
npm run typecheck
npm run build
npm test
```

Then publish as described in [DEPLOYMENT.md](DEPLOYMENT.md).

## Title, introduction, availability, contact details

Edit `src/content/profile.ts`.

- **Email:** change the `email` line. It feeds every email link, the copy button and the resume. Setting it to `null as string | null` removes your email everywhere. Run `npm run build`, `npm run resume` and `npm run build` again afterwards.
- **Availability:** edit `availability.text`, or set `show: false`.

In the introduction and page titles, words between `*asterisks*` appear in italics. The other homepage text is in `src/pages/home.tsx`. Text for the About page is in `src/pages/about.tsx`.

## Replace your photograph

1. Save it as `assets-original/headshot.jpg`. Square, at least 640 pixels wide.
2. Run `npm run images`.

If the picture is no longer a navy suit and tie, update the `alt` text in `src/pages/home.tsx`.

## Update your resume

The resume page and PDF are built from the same content files as the site. After changing them:

```powershell
npm run build
npm run resume
npm run build
```

To use your own PDF instead, save it over `public/resume/Dhiraj-DC-Resume.pdf` and don't run `npm run resume`. Check it for your phone number first: the file is public.

## Add a certification

Copy a block in `src/content/certifications.ts`:

```ts
{
  name: "CompTIA A+",
  issuer: "CompTIA",
  status: "Completed", // or "In progress" or "Planned"
  date: "March 2027",
  url: "https://...", // verification link, or "/certificates/a-plus.pdf"
  published: true,
},
```

Certificate files go in `public/certificates`. Cover any ID numbers you don't want public.

## Add a project

1. Copy `src/content/projects/_template.ts` and rename it, for example `group-policy.ts`.
2. Fill it in. Delete optional fields you don't need, since empty sections never show.
3. Add it to `src/content/projects/index.ts`: one `import` line and one entry in the list.
4. When every fact is checked, set `published: true`. Add `featured: true` to show it on the homepage.
5. Run `npm run images` to make its social sharing card.

**Finish a draft:** the Biweekly Pay Tracker is ready in `biweekly-pay-tracker.ts`. Add its links and screenshots, then set `published: true`.

### Add screenshots

1. Save the original in `assets-original`, for example `ad-users.png`. **Check for passwords, real names and product keys first.**
2. Run `npm run images`. It prints the width and height you need.
3. Add it to the project:

```ts
screenshots: [
  { name: "ad-users", alt: "User accounts in Active Directory", caption: "Lab users", width: 1920, height: 1080 },
],
```

### Add a video

```ts
videos: [{ title: "Lab walkthrough", src: "https://www.youtube-nocookie.com/embed/VIDEO_ID" }],
```

### Edit a diagram

Diagrams are SVG text files in `public/diagrams`. Edit them in VS Code, [Inkscape](https://inkscape.org) or Figma.

## Write a journal article

1. Copy `src/content/journal/_template.md` to a new name, such as `server-core-setup.md`. The name becomes the address.
2. Write it in Markdown.
3. Set `published: true`.

The Journal page and its menu link appear once the first article is published.

## Add drone photos, renders and videos

Add images as above, then list them in `gallery` in `src/content/beyond.ts`. Videos go in `videos`.

## Change colours and fonts

Colours for both themes are at the top of `src/styles/theme.css`. `npm test` reports any text that becomes too hard to read. To start visitors in the dark theme, set `defaultTheme: "dark"` in `src/content/site.ts`. Shared styles such as buttons, the opening screen, are in `src/styles/app.css`.

For a new font, run `npm install @fontsource-variable/font-name`, change the `@fontsource-variable` lines in `src/root.tsx`, and change the name in `theme.css`.

## Change the motion

- **Opening curtain:** it plays once per visit. To remove it, delete the `curtain` line in `src/pages/home.tsx`.
- **Glide, cursor and reveals:** `src/utils/motion.ts`. A higher `lerp` makes scrolling follow the wheel more closely.
- **Pinned introduction and sideways journey:** `.statement` and `.ride` in `src/styles/app.css`. A smaller `height` makes each one shorter.
- **Home lab model:** the messages are at the top of `src/components/LabSimulator.tsx`.
- **Skill notes on the homepage:** `highlightedSkills` in `src/content/skills.ts`.

Visitors who ask their device for less motion see a still version of every page.

## Keep it up to date

Every few months:

```powershell
npm update
npm run build
npm test
```

## If something breaks

- **The page is blank or shows an error:** the terminal running `npm run dev` names the file and line. It is usually a missing comma or quote.
- **Return to the last saved version of a file:** `git restore src/content/profile.ts`
- **Strange errors after an update:** delete the `node_modules` folder and run `npm ci`.
