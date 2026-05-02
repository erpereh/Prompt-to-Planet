"use client";

import { Dices, Heart, Radiation, RefreshCcw, Save, WandSparkles } from "lucide-react";

import { renderQualityOptions } from "@/lib/renderer-quality";
import { usePlanetStore } from "@/store/planet-store";

const actions = [
  { label: "Remezclar", icon: RefreshCcw, action: "remixPlanet" },
  { label: "Más hostil", icon: Radiation, action: "makeMoreHostile" },
  { label: "Más bello", icon: Heart, action: "makeMoreBeautiful" },
  { label: "Simular 1000 años", icon: WandSparkles, action: "simulateFuture" },
  { label: "Guardar planeta", icon: Save, action: "savePlanet" },
  { label: "Ejemplo aleatorio", icon: Dices, action: "randomExample" }
] as const;

const qualityLabels = {
  low: "Baja",
  medium: "Media",
  high: "Alta"
} as const;

export function PlanetActions() {
  const remixPlanet = usePlanetStore((state) => state.remixPlanet);
  const makeMoreHostile = usePlanetStore((state) => state.makeMoreHostile);
  const makeMoreBeautiful = usePlanetStore((state) => state.makeMoreBeautiful);
  const simulateFuture = usePlanetStore((state) => state.simulateFuture);
  const savePlanet = usePlanetStore((state) => state.savePlanet);
  const randomExample = usePlanetStore((state) => state.randomExample);
  const renderQuality = usePlanetStore((state) => state.renderQuality);
  const setRenderQuality = usePlanetStore((state) => state.setRenderQuality);

  const handlers = {
    remixPlanet,
    makeMoreHostile,
    makeMoreBeautiful,
    simulateFuture,
    savePlanet,
    randomExample
  };

  return (
    <section className="glass-panel rounded-[28px] p-4">
      <h2 className="font-[var(--font-display)] text-xl font-semibold text-white">
        Evolución planetaria
      </h2>
      <div className="mt-3 flex rounded-2xl border border-white/10 bg-black/20 p-1">
        {renderQualityOptions.map((quality) => (
          <button
            key={quality}
            type="button"
            onClick={() => setRenderQuality(quality)}
            className={`min-h-10 flex-1 rounded-xl px-2 text-sm font-semibold transition ${
              renderQuality === quality
                ? "bg-cyan-200/18 text-cyan-100"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            {qualityLabels[quality]}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {actions.map(({ label, icon: Icon, action }) => (
          <button
            key={label}
            type="button"
            onClick={handlers[action]}
            className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-2 text-sm font-semibold text-slate-100 transition hover:border-cyan-200/35 hover:bg-cyan-200/10"
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
