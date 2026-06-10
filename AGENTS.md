# AGENTS.md

## Project Shape
- The only app in this repo is the Nuxt frontend under `frontend/`; run package commands from that directory.
- The Nuxt app entrypoint is `frontend/app/app.vue`.
- Tailwind is enabled via the Vite plugin in `frontend/nuxt.config.ts`, not a separate Tailwind config file.

## Commands
- Install dependencies: `cd frontend && npm install`
- Start dev server: `cd frontend && npm run dev`
- Production build: `cd frontend && npm run build`
- Static generation: `cd frontend && npm run generate`
- Preview build: `cd frontend && npm run preview`

## Verification
- There are no repo-defined lint, test, or typecheck scripts yet; do not invent them.
- Use `npm run build` as the main verification step for Nuxt changes.
- `npm install` runs `nuxt prepare` through `postinstall`; rerun `npm install` or `npx nuxt prepare` if generated Nuxt types/config are missing.

## Generated / Local Files
- Do not edit or commit generated Nuxt outputs: `frontend/.nuxt`, `frontend/.output`, `frontend/.nitro`, `frontend/.data`, or `frontend/dist`.
- Local env files under `frontend/.env*` are ignored except `.env.example`.
