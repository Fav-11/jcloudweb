# Handoff — J-Cloud Website (jcloudweb)

## What this project is
Public website for J-Cloud, personal cloud storage. Lets users access and manage files on their own Windows computer through a Flutter Android app.

Built with Astro + `@astrojs/cloudflare`, deployed to Cloudflare Workers at `https://jcloudweb.jtechcloud.workers.dev`.

## Tech stack
- Astro (static/server output, Cloudflare adapter)
- JavaScript, HTML5, CSS (Tailwind via `@tailwindcss/vite`)
- Lucide icons (`@lucide/astro`)
- Wrangler for Cloudflare Workers deploy
- Node.js >= 22.23.4

## Key scripts (`package.json`)
| Script | What it does |
|--------|--------------|
| `npm run dev` | Start dev server at http://localhost:4321 |
| `npm run build` | `astro check && astro build` (output to `dist/client`) |
| `npm run check` | Type check only (`astro check`) |
| `npm run preview` | Preview the production build locally |
| `npm run deploy:cloudflare` | Build then `wrangler deploy` |

## Config files
- `wrangler.jsonc` — Cloudflare Workers config. Assets served from `./dist/client`. Account id `bffc99955884e8ee4fbf2e898603d4d4`.
- `astro.config.mjs` — Astro + Cloudflare adapter config.
- `src/config/site.js` — Site URL, nav, theme. `siteUrl` is `https://jcloudweb.jtechcloud.workers.dev`.
- `src/config/downloads.js` — Download config (version, date, URLs, SHA-256). Edited last.
- `src/config/legal.js` — Legal operator details. Contains placeholder values; needs Nigerian legal review before publication.

## Last edit (already done)
File: `src/config/downloads.js`
Commit: `98a3e4b` "chore: update download config to release 1.4.4"
Pushed to `origin main` (in sync).

Changes:
- `releaseUrl` → `.../releases/tag/1.4.4`
- `directInstallerUrl` → `.../releases/download/1.4.4/JCloudServer-Setup.exe`
- `displayVersion` → `1.4.4`
- `releaseDate` → `19 December 2026`
- `sha256` → `e22a2a953fba344b4f9e5700b4b22347941551664c8a1d66652e044021ce8323`

The download page (`src/pages/download.astro`) reads all values from `downloads.js`, so no page change was needed.

## Verification state (already done)
- `npm run build` succeeded; `dist/client` generated (36 files).
- `wrangler deploy` succeeded; Version ID `ffd6f51c-8ccf-42d8-a4a8-1c2ddb6a52ce`.
- Live page `https://jcloudweb.jtechcloud.workers.dev/download` shows version 1.4.4, release date 19 December 2026, and the correct SHA-256.

## Known gaps (not part of last edit)
1. **No automated tests.** There is no `test/` folder and no `*.test.*` file. The only verification is `npm run build` / `npm run check`.
2. **`README.md` is outdated.** It references release `v1.0.0` and installer `J-Cloud-Setup.exe`. Actual release is `1.4.4` / `JCloudServer-Setup.exe`.
3. **`src/config/legal.js` placeholders.** `operatorName`, `cacRegistrationNumber`, `registeredAddress`, `securityEmail`, `complaintsEmail`, `effectiveDate` are placeholders. Needs qualified Nigerian legal review before production publication.
4. **Build can hang.** `npm run build` sometimes hangs on `astro check` with no output. If it hangs, stop it and retry, or run `astro build` alone. Output goes to `dist/client`.

## Notes for next engineer
- Do not print Cloudflare tokens. `CLOUDFLARE_API_TOKEN` must never appear in output.
- Temporary files go in system temp (`/tmp`), delete after use.
- Keep changes brief; use simple English (ASD-STE100).
- `USER_MANUAL.md` is untracked and not part of the project.
- Do not modify the Flutter app, Python laptop server, online FastAPI backend, or relay. This website is informational only.
