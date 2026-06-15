# Khajeey — Portfolio

A dark, premium, 3D personal portfolio. Next.js 16 · React 19 · TypeScript · Tailwind v4 · react-three-fiber · Framer Motion.

## Run it

```bash
npm install        # first time only
npm run dev        # start dev server
```

Then open the URL printed in the terminal (default http://localhost:3000).

> Port 3000 is often already used on this machine. To force a free port:
>
> ```bash
> npm run dev -- -p 3187
> ```

## Build for production

```bash
npm run build
npm run start
```

> This laptop has limited RAM, so `next.config.ts` skips the separate TypeScript
> type-check during build to avoid out-of-memory errors. Type errors still show
> live in your editor and in `npm run dev`.

## Where to edit things

| What | File |
| --- | --- |
| **Name, tagline, contact links, services, skills, projects** | `src/lib/site.ts` |
| Colors, fonts, glass/glow utilities | `src/app/globals.css` |
| Page order / sections | `src/app/page.tsx` |
| Hero 3D orb | `src/components/three/HeroScene.tsx` |
| Tech sphere 3D | `src/components/three/TechSphere.tsx` |
| Individual sections | `src/components/*.tsx` |

### 👉 Update your real links

Open `src/lib/site.ts` and replace the placeholders in the `contact` block:

```ts
contact: {
  email: "hello@khajeey.dev",            // ← your email
  telegram: "https://t.me/khajeey",      // ← your Telegram
  github: "https://github.com/khajeey",  // ← your GitHub
  linkedin: "https://www.linkedin.com/in/khajeey", // ← your LinkedIn
}
```

Project **Live demo** / **GitHub** buttons currently point to `#` — set the real
URLs in the `projects` array in the same file.

## Deploy

Push to GitHub and import the repo on [vercel.com](https://vercel.com) — zero config.
Vercel builds in the cloud (full type-checking, no RAM limits).
