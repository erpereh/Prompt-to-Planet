"use client";

import * as THREE from "three";

import { getPlanetVisualGrammar } from "@/lib/procedural/visual-grammar";
import type { RenderQualityConfig } from "@/lib/renderer-quality";
import type { PlanetSpec } from "@/types/planet";

interface AtmosphereProps {
  readonly spec: PlanetSpec;
  readonly config: RenderQualityConfig;
}

export function Atmosphere({ spec, config }: AtmosphereProps) {
  const grammar = getPlanetVisualGrammar(spec);
  const innerOpacity = grammar.atmosphereOpacity;
  const outerOpacity = grammar.atmosphereOpacity * 0.36;

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.58, config.atmosphereSegments, config.atmosphereSegments]} />
        <meshBasicMaterial
          color={spec.palette.atmosphere}
          transparent
          opacity={innerOpacity}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[grammar.atmosphereRadius, config.atmosphereSegments, config.atmosphereSegments]} />
        <meshBasicMaterial
          color={spec.palette.accent}
          transparent
          opacity={outerOpacity}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh scale={[1.04, 1.04, 1.04]} rotation={[0.4, 0, -0.2]}>
        <ringGeometry args={[1.58, grammar.atmosphereRadius + 0.18, config.ringSegments]} />
        <meshBasicMaterial
          color={spec.palette.atmosphere}
          transparent
          opacity={grammar.signature === "aurora_ice" ? 0.11 : 0.045}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
