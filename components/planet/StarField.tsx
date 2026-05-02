"use client";

import { useMemo } from "react";
import * as THREE from "three";

import { createSeededRandom } from "@/lib/procedural/seed";
import type { RenderQualityConfig } from "@/lib/renderer-quality";

interface StarFieldProps {
  readonly seed: string;
  readonly config: RenderQualityConfig;
}

export function StarField({ seed, config }: StarFieldProps) {
  const positions = useMemo(() => {
    const random = createSeededRandom(`${seed}:stars`);
    const vertices: number[] = [];

    for (let index = 0; index < config.starCount; index += 1) {
      const radius = 9 + random() * 15;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      vertices.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    }

    return new Float32Array(vertices);
  }, [config.starCount, seed]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#dffaff"
        size={0.026}
        sizeAttenuation
        transparent
        opacity={0.78}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
