# Prompt-to-Planet

Procedural 3D planet generator built with Next.js App Router, TypeScript,
Tailwind CSS, React Three Fiber, Drei, Zustand and Zod.

Phase 2 adds NVIDIA NIM generation through a server-side API route. The
renderer still works with local sample planets when NVIDIA is not configured.

## Environment

Create `.env.local` in the project root:

```env
NVIDIA_API_KEY=MI_API_KEY
NVIDIA_MODEL=minimaxai/minimax-m2.7
NVIDIA_BASE_URL=https://integrate.api.nvidia.com/v1

# Optional future documentation only. Not used by the app yet.
# NVIDIA_FALLBACK_MODEL=z-ai/glm4.7
```

Get an NVIDIA API key from the NVIDIA API catalog / NIM integration flow and
store it only in `.env.local`. Do not expose it with `NEXT_PUBLIC_`.

The key is used only by `app/api/generate-planet/route.ts` via server-side code
in `lib/nvidia.ts`. Client components call `/api/generate-planet`; they never
receive or read the API key.

If `NVIDIA_API_KEY` is missing, the API route returns a valid local fallback
planet with `source: "fallback"` and a warning so the demo remains usable.

## Run

```powershell
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000.

## Verify

```powershell
npm.cmd run test
npm.cmd run lint
npm.cmd run build
```

Use `npm.cmd` on Windows because PowerShell execution policy may block
`npm.ps1`.
