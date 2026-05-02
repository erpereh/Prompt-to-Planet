"use client";

import dynamic from "next/dynamic";

import { findPlanetBySeed } from "@/lib/planet-presets";
import { usePlanetStore } from "@/store/planet-store";

import { GenerationLoader } from "./GenerationLoader";
import { PlanetActions } from "./PlanetActions";
import { PlanetInfoPanel } from "./PlanetInfoPanel";
import { PromptBox } from "./PromptBox";
import { PlanetGallery } from "../gallery/PlanetGallery";

const PlanetScene = dynamic(
  () => import("@/components/planet/PlanetScene").then((mod) => mod.PlanetScene),
  {
    ssr: false,
    loading: () => (
      <div className="glass-panel flex h-full min-h-[420px] items-center justify-center rounded-[28px] text-cyan-100">
        Initializing WebGL renderer
      </div>
    )
  }
);

export function PromptToPlanetApp() {
  const selectedPlanetSeed = usePlanetStore((state) => state.selectedPlanetSeed);
  const isGenerating = usePlanetStore((state) => state.isGenerating);
  const mockStatus = usePlanetStore((state) => state.mockStatus);
  const planet = findPlanetBySeed(selectedPlanetSeed);

  return (
    <main className="relative min-h-dvh overflow-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="space-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex max-w-[1720px] flex-col gap-4">
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-cyan-200/80">
              Local PlanetSpec Renderer
            </p>
            <h1 className="font-[var(--font-display)] text-4xl font-bold tracking-normal text-white sm:text-6xl">
              Prompt-to-Planet
            </h1>
          </div>
          <div className="glass-panel rounded-2xl px-4 py-3 text-sm text-slate-200">
            <span className="text-cyan-200">Phase 1:</span> local procedural MVP
          </div>
        </header>

        <section className="grid min-h-[calc(100dvh-150px)] grid-cols-1 gap-4 xl:grid-cols-[minmax(320px,420px)_minmax(520px,1fr)_minmax(320px,430px)]">
          <div className="flex flex-col gap-4">
            <PromptBox />
            <PlanetGallery selectedSeed={planet.seed} />
          </div>

          <div className="relative min-h-[470px]">
            <PlanetScene planet={planet} />
            <GenerationLoader active={isGenerating} status={mockStatus} />
          </div>

          <div className="flex flex-col gap-4">
            <PlanetInfoPanel planet={planet} status={mockStatus} />
            <PlanetActions />
          </div>
        </section>
      </div>
    </main>
  );
}
