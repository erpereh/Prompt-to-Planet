"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { memo, Suspense, useEffect } from "react";

import { getRenderQualityConfig, type RenderQuality } from "@/lib/renderer-quality";
import type { PlanetSpec } from "@/types/planet";

import { Atmosphere } from "./Atmosphere";
import { CloudLayer } from "./CloudLayer";
import { MoonSystem } from "./MoonSystem";
import { PlanetMesh } from "./PlanetMesh";
import { PointsOfInterest } from "./PointsOfInterest";
import { RingSystem } from "./RingSystem";
import { StarField } from "./StarField";

interface PlanetSceneProps {
  readonly planet: PlanetSpec;
  readonly quality: RenderQuality;
}

function PlanetSceneComponent({ planet, quality }: PlanetSceneProps) {
  const config = getRenderQualityConfig(quality);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    const moonObjects =
      planet.moons.length +
      planet.moons.filter((moon) => moon.broken).length * config.brokenMoonFragments;
    const approximateObjects =
      1 +
      (planet.clouds.enabled ? 1 : 0) +
      3 +
      (planet.rings.enabled ? 7 : 0) +
      moonObjects +
      planet.lore.pointsOfInterest.length;

    console.info(
      `[renderer] quality=${quality} surface=${config.surfaceTextureSize}px clouds=${config.cloudTextureSize}px planetSegments=${config.planetSegments} stars=${config.starCount} approxObjects=${approximateObjects}`
    );
  }, [config, planet, quality]);

  return (
    <div className="planet-canvas h-full min-h-[420px] w-full overflow-hidden rounded-[28px] border border-cyan-200/15">
      <Canvas
        camera={{ position: [0.08, 0.42, 4.65], fov: 39 }}
        dpr={[1, config.maxDpr]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#02040a"]} />
        <fog attach="fog" args={["#050817", 5, 13]} />
        <ambientLight intensity={0.34} />
        <directionalLight position={[4.8, 3.4, 4.4]} intensity={2.85} color="#f7fbff" />
        <directionalLight position={[-4.8, 0.4, -2.2]} intensity={1.15} color={planet.palette.atmosphere} />
        <pointLight position={[-2.8, 2.4, 2.5]} intensity={0.85} color={planet.palette.accent} />
        <Suspense fallback={null}>
          <StarField seed={planet.seed} config={config} />
          <PlanetMesh key={`${planet.seed}-${quality}-surface`} spec={planet} quality={quality} config={config} />
          <Atmosphere spec={planet} config={config} />
          {planet.clouds.enabled ? (
            <CloudLayer key={`${planet.seed}-${quality}-clouds`} spec={planet} quality={quality} config={config} />
          ) : null}
          {planet.rings.enabled ? <RingSystem spec={planet} config={config} /> : null}
          {planet.moons.length > 0 ? <MoonSystem moons={planet.moons} seed={planet.seed} config={config} /> : null}
          <PointsOfInterest points={planet.lore.pointsOfInterest} accent={planet.palette.accent} config={config} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minDistance={3.2}
          maxDistance={7}
          rotateSpeed={0.62}
          autoRotate
          autoRotateSpeed={0.35}
        />
      </Canvas>
    </div>
  );
}

export const PlanetScene = memo(PlanetSceneComponent);
