"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createSeededRandom } from "@/lib/procedural/seed";
import type { PlanetSpec } from "@/types/planet";

interface MoonSystemProps {
  readonly moons: PlanetSpec["moons"];
  readonly seed: string;
}

export function MoonSystem({ moons, seed }: MoonSystemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fragments = useMemo(() => {
    const random = createSeededRandom(`${seed}:moon-fragments`);
    return moons.map((moon) =>
      Array.from({ length: moon.broken ? 9 : 0 }, (_, index) => ({
        id: `${moon.name}-${index}`,
        angle: random() * Math.PI * 2,
        radius: moon.size * (1.4 + random() * 1.8),
        size: moon.size * (0.12 + random() * 0.16),
        y: (random() - 0.5) * moon.size
      }))
    );
  }, [moons, seed]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      {moons.map((moon, moonIndex) => {
        const angle = (moonIndex / moons.length) * Math.PI * 2;
        const position: [number, number, number] = [
          Math.cos(angle) * moon.distance,
          (moonIndex - moons.length / 2) * 0.22,
          Math.sin(angle) * moon.distance
        ];

        return (
          <group key={moon.name} position={position}>
            <mesh>
              <sphereGeometry args={[moon.size, 32, 32]} />
              <meshStandardMaterial color="#d6e4ff" roughness={0.84} metalness={0.05} />
            </mesh>
            {fragments[moonIndex].map((fragment) => (
              <mesh
                key={fragment.id}
                position={[
                  Math.cos(fragment.angle) * fragment.radius,
                  fragment.y,
                  Math.sin(fragment.angle) * fragment.radius
                ]}
              >
                <dodecahedronGeometry args={[fragment.size, 0]} />
                <meshStandardMaterial color="#b9c4d8" roughness={0.76} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}
