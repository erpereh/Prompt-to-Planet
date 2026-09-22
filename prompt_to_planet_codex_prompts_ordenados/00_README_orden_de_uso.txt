PROMPT-TO-PLANET — ORDEN RECOMENDADO DE PROMPTS PARA CODEX

Objetivo:
Construir el proyecto por fases, sin pedirle todo a Codex de golpe. Primero se busca la mejor skill/práctica, luego se crea un MVP visual sin API, luego se conecta NVIDIA, después se añaden interacciones y finalmente se pule.

Orden:

0) 00_codex_find_skills.txt
   Úsalo primero con la skill /find-skills de skills.sh.
   Objetivo: que Codex busque skills útiles y proponga buenas prácticas antes de tocar código.

1) 01_codex_mvp_visual_sin_api.txt
   Úsalo para montar el proyecto base visual con planetas hardcodeados.
   Objetivo: que el renderer 3D se vea espectacular antes de depender de NVIDIA.

2) 02_codex_integrar_nvidia_api_y_prompts.txt
   Úsalo cuando el MVP visual ya funcione.
   Objetivo: conectar NVIDIA NIM desde backend, validar JSON con Zod e insertar los prompts internos.

3) 03_codex_interacciones_gallery_remix.txt
   Úsalo cuando la generación con NVIDIA ya funcione.
   Objetivo: añadir Remix, More hostile, More beautiful, Simulate 1000 years, galería local, POIs y Photo Mode.

4) 04_codex_pulido_portfolio_tests_readme.txt
   Úsalo para dejar el proyecto presentable.
   Objetivo: pulido visual, performance, tests básicos, README, demo prompts, handling de errores y estructura de portfolio.

5) 05_codex_fix_debug_prompt.txt
   Úsalo cuando algo falle.
   Objetivo: pedirle a Codex que diagnostique, ejecute checks y arregle sin reescribir todo.

6) 06_codex_change_request_prompt.txt
   Úsalo para cambios futuros.
   Objetivo: mantener la arquitectura limpia cuando quieras cambiar o añadir algo.

Consejo importante:
No conectes NVIDIA hasta que el planeta hardcodeado se vea bien. Si el renderer no es bonito con datos estáticos, tampoco lo será con IA.
