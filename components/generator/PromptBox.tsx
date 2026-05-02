"use client";

import { Sparkles } from "lucide-react";

import { examplePrompts } from "@/lib/planet-presets";
import { usePlanetStore } from "@/store/planet-store";

export function PromptBox() {
  const prompt = usePlanetStore((state) => state.prompt);
  const setPrompt = usePlanetStore((state) => state.setPrompt);
  const generatePlanet = usePlanetStore((state) => state.generatePlanet);
  const selectPlanet = usePlanetStore((state) => state.selectPlanet);
  const isGenerating = usePlanetStore((state) => state.isGenerating);

  return (
    <section className="glass-panel rounded-[28px] p-4">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-200/25 bg-cyan-300/10 text-cyan-100">
          <Sparkles size={20} aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-[var(--font-display)] text-xl font-semibold text-white">
            Generar con NVIDIA
          </h2>
          <p className="text-sm text-slate-300">NIM en servidor con fallback local.</p>
        </div>
      </div>

      <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
        Describe tu planeta...
      </label>
      <textarea
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Ejemplo: planeta volcánico industrial con lluvia de ceniza"
        className="min-h-32 w-full resize-none rounded-2xl border border-cyan-200/15 bg-black/35 px-4 py-3 text-base text-white placeholder:text-slate-500"
      />

      <button
        type="button"
        onClick={() => {
          void generatePlanet();
        }}
        disabled={isGenerating}
        className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-lime-200/25 bg-lime-300/15 px-4 py-3 font-bold text-lime-100 transition hover:bg-lime-300/25 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Sparkles size={18} aria-hidden="true" />
        Generar planeta
      </button>

      <div className="mt-4 grid gap-2">
        {examplePrompts.map((example) => (
          <button
            key={example.seed}
            type="button"
            onClick={() => {
              setPrompt(example.prompt);
              selectPlanet(example.seed);
            }}
            className="min-h-11 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-sm text-slate-200 transition hover:border-cyan-200/35 hover:bg-cyan-200/10"
          >
            <span className="block font-semibold text-cyan-100">{example.label}</span>
            <span className="text-slate-400">{example.prompt}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
