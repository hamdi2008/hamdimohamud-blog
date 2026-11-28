# hamdimohamud.com

Hamdi Mohamud's personal blog. Astro, hosted free on Vercel, domain at Namecheap.

- **Write:** go to https://hamdimohamud.com/admin/ → "Sign In with Token" (GitHub fine-grained token, this repo only, Contents: read & write). Publishing saves to GitHub and Vercel redeploys in about a minute.
- **Posts:** `src/content/posts/*.md` (URL = file name, e.g. `/choosing-to-winter/`). Images: `public/images/`.
- **Comments:** Giscus (settings in `src/site.ts`). Comments from the old WordPress blog: `src/data/old-comments.json`.
- **Old WordPress links:** redirects in `vercel.json`. The original WordPress data is in `migration/`.
- **Run locally:** `npm install`, then `npm run dev`.
