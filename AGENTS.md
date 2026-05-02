# Prompt-to-Planet Agent Notes

## Commands

- Install dependencies: `npm.cmd install`
- Start dev server: `npm.cmd run dev`
- Run tests: `npm.cmd run test`
- Run production build: `npm.cmd run build`
- Run lint: `npm.cmd run lint`

Use `npm.cmd`/`npx.cmd` on Windows because PowerShell script execution may block `npm.ps1` and `npx.ps1`.

## Structure

- `app/`: Next.js App Router entrypoints and global CSS.
- `components/generator/`: prompt UI, controls, loading, and info panels.
- `components/planet/`: React Three Fiber scene and procedural planet pieces.
- `components/gallery/`: local sample planet gallery.
- `lib/`: schemas, local presets, and deterministic procedural utilities.
- `store/`: Zustand client state only.
- `types/`: shared TypeScript domain types.

## Restrictions

- Phase 1 uses local hardcoded `PlanetSpec` data only.
- Do not add API routes, external API calls, auth, or database code.
- Do not store Three.js objects in Zustand.
- Avoid `any`; prefer Zod inference and explicit exported types.
- Keep components small and visual behavior deterministic from `seed`.

## Quality Bar

- `PlanetSpec` data must validate with Zod.
- The app must build with `npm.cmd run build`.
- Tests should cover schema ranges and procedural helpers.
- Canvas must remain stable on desktop and mobile, with no blank render.
- UI should keep visible focus states, readable contrast, and reduced-motion handling.
