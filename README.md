# Prompt-to-Planet

Generador procedural de planetas 3D construido con Next.js App Router,
TypeScript, Tailwind CSS, React Three Fiber, Drei, Zustand y Zod.

La Fase 2 anade generacion con NVIDIA NIM mediante una API route server-side.
El renderer sigue funcionando con planetas locales si NVIDIA no esta configurado
o si el modelo devuelve una respuesta invalida.

## Entorno

Crea `.env.local` en la raiz del proyecto:

```env
NVIDIA_API_KEY=MIKEY
NVIDIA_BASE_URL=https://integrate.api.nvidia.com/v1
NVIDIA_MODEL=minimaxai/minimax-m2.7
NVIDIA_TIMEOUT_MS=60000
NVIDIA_MAX_TOKENS=2500
NVIDIA_TEMPERATURE=0.3

# Opcional para alinear el timeout del cliente con el backend + 5000 ms.
# NEXT_PUBLIC_GENERATE_TIMEOUT_MS=65000

# Documentacion futura opcional. La app todavia no lo usa.
# NVIDIA_FALLBACK_MODEL=z-ai/glm4.7
```

Consigue la API key desde el catalogo de NVIDIA / flujo de integracion NIM y
guardala solo en `.env.local`. No la expongas nunca con `NEXT_PUBLIC_`.

La key se usa solo en backend desde `app/api/generate-planet/route.ts` y
`lib/nvidia.ts`. Los componentes cliente llaman a `/api/generate-planet`; nunca
leen ni reciben la API key.

MiniMax M2.7 puede tardar cerca de 90 segundos. Si ves timeouts con
`NVIDIA_TIMEOUT_MS=60000`, usa:

```env
NVIDIA_TIMEOUT_MS=90000
NEXT_PUBLIC_GENERATE_TIMEOUT_MS=95000
```

Si `NVIDIA_API_KEY` falta, la API route devuelve un planeta local valido con
`source: "fallback"` y un warning para que la demo siga usable.

## Ejecutar

```powershell
npm.cmd install
npm.cmd run dev
```

Abre http://localhost:3000.

## Verificar

```powershell
npm.cmd run test
npm.cmd run lint
npm.cmd run build
```

Usa `npm.cmd` en Windows porque la politica de ejecucion de PowerShell puede
bloquear `npm.ps1`.
