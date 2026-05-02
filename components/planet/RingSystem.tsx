"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import type { PlanetSpec } from "@/types/planet";

interface RingSystemProps {
  readonly spec: PlanetSpec;
}

export function RingSystem({ spec }: RingSystemProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const density = spec.rings.density ?? 0.35;

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.018;
    }
  });

  return (
    <group rotation={[0.96, 0.18, -0.32]}>
      <mesh ref={ringRef}>
        <ringGeometry args={[1.78, 2.52 + density * 0.32, 192]} />
        <meshBasicMaterial
          color={spec.rings.color ?? spec.palette.accent}
          transparent
          opacity={0.16 + density * 0.28}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[0, 0, 0.02]}>
        <ringGeometry args={[1.98, 2.12 + density * 0.18, 192]} />
        <meshBasicMaterial
          color={spec.palette.secondary}
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
