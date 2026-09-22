Quiero implementar la FASE 4 de “Prompt-to-Planet”: pulido final para portfolio.

Contexto:
La app ya debería tener:
- MVP visual 3D
- integración NVIDIA server-side
- acciones de remix/future/hostile/beautiful
- galería local

Objetivo:
Dejar el proyecto presentable para portfolio, con buena UX, README profesional, tests básicos y estabilidad.

Tareas:

1. Auditoría inicial
Antes de modificar:
- inspecciona estructura
- detecta bugs obvios
- detecta componentes demasiado grandes
- detecta duplicación
- detecta errores de tipos
- revisa package scripts

2. Pulido visual
- Mejora landing/hero.
- Haz que el input sea protagonista.
- Añade ejemplos clicables bonitos.
- Mejora panel lateral.
- Mejora galería.
- Añade estados empty, error y loading premium.
- Mantén estética sci-fi/glassmorphism.
- No sacrifiques legibilidad por efectos.

3. Performance 3D
- Evita recrear texturas innecesariamente.
- Usa useMemo donde tenga sentido.
- Evita cálculos pesados por frame.
- Mantén animaciones suaves.
- Asegúrate de que el Canvas no crashea si falta algún campo opcional.

4. Validación y robustez
- Revisa PlanetSpecSchema.
- Añade clamps o defaults seguros donde tenga sentido.
- Asegúrate de que colores inválidos no rompan el renderer.
- Asegúrate de que arrays vacíos no rompan paneles.
- Mejorar mensajes de error de NVIDIA.

5. Tests básicos
Si el proyecto no tiene testing, añade una configuración mínima razonable.
Prioridad de tests:
- PlanetSpecSchema valida un objeto válido.
- PlanetSpecSchema rechaza rangos inválidos.
- extractJsonFromText parsea JSON limpio.
- extractJsonFromText parsea JSON dentro de markdown fence si existe.
- funciones de seed/noise son deterministas.

No hagas una suite enorme. Solo tests útiles para portfolio.

6. README profesional
Crear o mejorar README.md con:
- Nombre: Prompt-to-Planet
- Claim: Turn imagination into living worlds.
- Descripción corta.
- Demo GIF/video placeholder.
- Features.
- Stack.
- Arquitectura.
- Cómo funciona la IA:
  - prompt de usuario
  - NVIDIA NIM genera PlanetSpec JSON
  - Zod valida
  - React Three Fiber renderiza proceduralmente
- Variables de entorno.
- Instalación.
- Scripts.
- Limitaciones del MVP.
- Roadmap.
- Screenshots placeholders.
- Seguridad: API key solo server-side.

7. AGENTS.md
Asegúrate de que AGENTS.md existe y contiene:
- install command
- dev command
- build command
- test command si existe
- estilo de código
- reglas para no exponer API keys
- regla para mantener PlanetSpec validado
- regla para no llamar APIs externas desde cliente

8. Demo prompts
Añade una sección visible o constante con estos prompts:
- An ocean planet with green lightning storms and alien ruins
- A frozen world with purple auroras and an underground civilization
- A volcanic industrial planet with ash rain and mechanical cities
- A bioluminescent jungle planet with fluorescent seas and a fractured artificial moon
- A crystalline desert planet with singing canyons and twin suns

9. Checks finales
Ejecuta, si es posible:
- npm run build
- npm run lint
- npm test

Si algún comando no existe, no lo inventes sin explicar. Puedes añadir test script si implementas testing.

Entrega:
- Implementa el pulido.
- Resume cambios.
- Lista comandos ejecutados y resultados.
- Lista cualquier limitación que quede.
