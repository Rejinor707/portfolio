# Rejin O R — Portfolio

Next.js 16 + Tailwind CSS v4, exported as a static site.

## Edit content
Everything (bio, experience, projects, skills, links) is in `data/site.js`.

- **Photo:** put it in `public/` (e.g. `public/profile.jpg`) and set `photo: "/profile.jpg"`.
- **GitHub:** set `github: "https://github.com/<username>"`.
- **Store links:** set each project's `url` (leave `""` to hide the link icon).
- **Resume:** replace `public/Rejin_OR_Resume.pdf`.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Contact form
Without setup, the form opens the visitor's email app. To receive messages directly:
1. Create a free form at https://formspree.io and copy its ID (the part after `/f/`).
2. Set `NEXT_PUBLIC_FORMSPREE_ID=<id>` in `.env.local` locally, and as an environment variable on your host.

## Deploy
- **Vercel (easiest):** push to GitHub, import the repo at vercel.com, deploy.
- **Anywhere else:** `npm run build` creates a static site in `out/` — upload it to Netlify, GitHub Pages, Cloudflare Pages, etc.
