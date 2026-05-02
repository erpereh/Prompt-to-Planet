"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createSeededRandom } from "@/lib/procedural/seed";
import type { RenderQualityConfig } from "@/lib/renderer-quality";
import type { PlanetSpec } from "@/types/planet";

interface RingSystemProps {
  readonly spec: PlanetSpec;
  readonly config: RenderQualityConfig;
}

export function RingSystem({ spec, config }: RingSystemProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const density = spec.rings.density ?? 0.35;
  const bands = useMemo(() => {
    const random = createSeededRandom(`${spec.seed}:rings`);
    return Array.from({ length: 7 }, (_, index) => {
      const inner = 1.86 + index * (0.08 + density * 0.05) + random() * 0.035;
      const width = 0.025 + random() * 0.055 + density * 0.028;

      return {
        id: `${spec.seed}-ring-${index}`,
        inner,
        outer: inner + width,
        opacity: 0.045 + random() * 0.12 + density * 0.08,
        color: random() > 0.45 ? spec.rings.color ?? spec.palette.accent : spec.palette.secondary
      };
    });
  }, [density, spec.palette.accent, spec.palette.secondary, spec.rings.color, spec.seed]);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.018;
    }
  });

  return (
    <group ref={ringRef} rotation={[1.03, 0.22, -0.38]}>
      {bands.map((band, index) => (
        <mesh key={band.id} rotation={[0, 0, index * 0.004]}>
          <ringGeometry args={[band.inner, band.outer, config.ringSegments]} />
          <meshBasicMaterial
            color={band.color}
            transparent
            opacity={band.opacity}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
