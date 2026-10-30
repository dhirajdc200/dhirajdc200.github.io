# Dhiraj D C: IT Support Portfolio (v4)

A static portfolio site: plain HTML, CSS and a little JavaScript. There is no build step. The only outside resource is Google Fonts, and the site falls back to system fonts if they don't load.

```
index.html                  main page
homelab.html                home lab case study (fill in the Troubleshooting Log templates)
styles.css                  design
script.js                   config (SHOW_PHONE), certifications list, mobile nav, animations
assets/Dhiraj_DC_Resume.pdf resume used by the download buttons
assets/lab/                 put home lab screenshots here
```

## Open it locally
1. Unzip the folder.
2. Double-click `index.html`. It opens in your browser; no server is needed.

## Common edits
- **Show the phone number:** in `script.js`, change `const SHOW_PHONE = false;` to `true`.
- **Add or remove a certification:** edit the `CERTS` array at the top of `script.js`. To restore an entry, uncomment it.
- **Add home lab screenshots:** save images in `assets/lab/` and follow the HTML comment above the `shots` block in `index.html`.
- **Update the resume:** replace `assets/Dhiraj_DC_Resume.pdf` with a new file of the same name.

## Deploy free with GitHub Pages (URL: https://dhirajdc200.github.io)
1. Sign in to GitHub as **dhirajdc200**.
2. Click **New repository**. Name it exactly `dhirajdc200.github.io` and set it to **Public**, then click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in the *contents* of this folder (`index.html`, `styles.css`, `script.js`, `README.md`, `assets/`), not the folder itself.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, set the branch to `main` and the folder to `/ (root)`, then click **Save**.
6. Wait 1–2 minutes, then open https://dhirajdc200.github.io.
7. Add the link to your resume, your LinkedIn *Featured* section and your job applications.

Using git instead:
```
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/dhirajdc200/dhirajdc200.github.io.git
git push -u origin main
```

## Deploy free with Netlify Drop
1. Go to https://app.netlify.com/drop.
2. Drag this whole folder onto the page. You get a live URL right away.
3. Create a free account to keep the site. You can rename it under **Site settings → Change site name**.
