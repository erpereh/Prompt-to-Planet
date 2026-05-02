"use client";

import { samplePlanets } from "@/lib/sample-planets";
import { usePlanetStore } from "@/store/planet-store";

interface PlanetGalleryProps {
  readonly selectedSeed: string;
}

export function PlanetGallery({ selectedSeed }: PlanetGalleryProps) {
  const selectPlanet = usePlanetStore((state) => state.selectPlanet);

  return (
    <section className="glass-panel rounded-[28px] p-4">
      <h2 className="font-[var(--font-display)] text-xl font-semibold text-white">
        Planetas de ejemplo
      </h2>
      <div className="mt-3 grid gap-2">
        {samplePlanets.map((planet) => {
          const selected = planet.seed === selectedSeed;

          return (
            <button
              key={planet.seed}
              type="button"
              onClick={() => selectPlanet(planet.seed)}
              className={`min-h-16 rounded-2xl border px-3 py-3 text-left transition ${
                selected
                  ? "border-lime-200/50 bg-lime-200/10"
                  : "border-white/10 bg-white/[0.04] hover:border-cyan-200/35 hover:bg-cyan-200/10"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-9 w-9 rounded-full border border-white/15"
                  style={{
                    background: `linear-gradient(135deg, ${planet.palette.primary}, ${planet.palette.accent})`
                  }}
                />
                <span>
                  <span className="block font-semibold text-white">{planet.name}</span>
                  <span className="text-sm text-slate-400">{planet.type}</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
