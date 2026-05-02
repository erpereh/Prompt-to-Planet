"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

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
}

export function PlanetScene({ planet }: PlanetSceneProps) {
  return (
    <div className="planet-canvas h-full min-h-[420px] w-full overflow-hidden rounded-[28px] border border-cyan-200/15">
      <Canvas
        camera={{ position: [0, 0.45, 5.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#02040a"]} />
        <fog attach="fog" args={["#050817", 5, 13]} />
        <ambientLight intensity={0.52} />
        <directionalLight position={[4, 3, 5]} intensity={2.4} color="#f7fbff" />
        <directionalLight position={[-5, -1, -2]} intensity={0.65} color={planet.palette.accent} />
        <Suspense fallback={null}>
          <StarField seed={planet.seed} />
          <PlanetMesh spec={planet} />
          <Atmosphere color={planet.palette.atmosphere} />
          {planet.clouds.enabled ? <CloudLayer spec={planet} /> : null}
          {planet.rings.enabled ? <RingSystem spec={planet} /> : null}
          {planet.moons.length > 0 ? <MoonSystem moons={planet.moons} seed={planet.seed} /> : null}
          <PointsOfInterest points={planet.lore.pointsOfInterest} accent={planet.palette.accent} />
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
