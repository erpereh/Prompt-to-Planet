"use client";

import { usePlanetStore } from "@/store/planet-store";
import type { PlanetSpec } from "@/types/planet";

interface PlanetInfoPanelProps {
  readonly planet: PlanetSpec;
  readonly status: string;
}

function StatBar({
  label,
  value,
  tone
}: {
  readonly label: string;
  readonly value: number;
  readonly tone: "safe" | "danger";
}) {
  const color = tone === "safe" ? "bg-lime-300" : "bg-orange-400";

  return (
    <div>
      <div className="mb-1 flex justify-between text-sm text-slate-300">
        <span>{label}</span>
        <span>{value}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function PlanetInfoPanel({ planet, status }: PlanetInfoPanelProps) {
  return (
    <aside className="glass-panel max-h-[calc(100dvh-210px)] overflow-y-auto rounded-[28px] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-200/80">
        {planet.type}
      </p>
      <h2 className="mt-1 font-[var(--font-display)] text-3xl font-bold text-white">
        {planet.name}
      </h2>
      <p className="mt-2 text-lg text-slate-200">{planet.mood}</p>
      <p className="mt-3 rounded-2xl border border-cyan-200/15 bg-cyan-200/5 px-3 py-2 text-sm text-cyan-100">
        {status}
      </p>
      <StoreMessages />

      <div className="mt-5 grid gap-4">
        <StatBar label="Habitabilidad" value={planet.habitability} tone="safe" />
        <StatBar label="Nivel de peligro" value={planet.dangerLevel} tone="danger" />
      </div>

      <div className="mt-5">
        <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-400">
          Rasgos
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {planet.features.map((feature) => (
            <span
              key={feature}
              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-sm text-slate-200"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-4 text-slate-300">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-400">
            Historia
          </h3>
          <p className="mt-2 text-slate-100">{planet.lore.shortDescription}</p>
          <p className="mt-2 leading-relaxed">{planet.lore.history}</p>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-400">
            Especies
          </h3>
          <ul className="mt-2 grid gap-1">
            {planet.lore.species.map((species) => (
              <li key={species} className="text-slate-200">
                {species}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-400">
            Puntos de interés
          </h3>
          <div className="mt-2 grid gap-3">
            {planet.lore.pointsOfInterest.map((point) => (
              <article key={point.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-semibold text-white">{point.name}</h4>
                  <span className="text-xs uppercase tracking-[0.18em] text-cyan-200">
                    {point.type}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{point.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}

function StoreMessages() {
  const warningMessage = usePlanetStore((state) => state.warningMessage);
  const errorMessage = usePlanetStore((state) => state.errorMessage);

  if (!warningMessage && !errorMessage) {
    return null;
  }

  return (
    <div className="mt-3 grid gap-2 text-sm">
      {warningMessage ? (
        <p className="rounded-2xl border border-amber-200/20 bg-amber-200/10 px-3 py-2 text-amber-100">
          {warningMessage}
        </p>
      ) : null}
      {errorMessage ? (
        <p className="rounded-2xl border border-red-300/20 bg-red-400/10 px-3 py-2 text-red-100">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
