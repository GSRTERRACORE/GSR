# GSR TerraCore Infra – corporate website
Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide. Fully static export, deployed with GitHub Actions to GitHub Pages.
See **GUIDE.txt** (setup & deploy) and **SOURCE-EXTRACTION.md** (what came from the client profile, and open questions).
Quick start: `npm install && npm run dev` · Build: `npm run build` (outputs `out/`).
Env (all optional): `NEXT_PUBLIC_BASE_PATH`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORM_ENDPOINT` (set automatically by the workflow).

---
## Deploying to GitHub Pages (final)
1. Create a GitHub repo (e.g. `gsr-terracore-infra`) and push this folder's contents to `main`
   (`git remote add origin <url> && git push -u origin main`).
2. Repo → Settings → Pages → Source = **GitHub Actions**. The included workflow builds and deploys automatically.
3. Optional: set repo variable `FORM_ENDPOINT` (Formspree URL) so the contact form sends directly and redirects to `/thank-you/`; set `CUSTOM_DOMAIN` for a custom domain.

Local: `npm install && npm run dev` · Static build: `npm run build` (output in `out/`).
`source-assets/` keeps the client's original profile images, PDF and extra supplied files (not part of the build).


## Windows CMD build for the current GitHub Pages URL

See `BUILD-WINDOWS-CMD.txt`. The current project URL is
`https://gsrterracore.github.io/GSR/`, so local production builds should use
`NEXT_PUBLIC_BASE_PATH=/GSR`. The Next.js config defaults to `/GSR` if the
environment variable is not supplied. The deployment workflow derives the
correct base path from the repository name.
