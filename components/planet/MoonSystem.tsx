"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createSeededRandom } from "@/lib/procedural/seed";
import type { RenderQualityConfig } from "@/lib/renderer-quality";
import type { PlanetSpec } from "@/types/planet";

interface MoonSystemProps {
  readonly moons: PlanetSpec["moons"];
  readonly seed: string;
  readonly config: RenderQualityConfig;
}

export function MoonSystem({ moons, seed, config }: MoonSystemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fragments = useMemo(() => {
    const random = createSeededRandom(`${seed}:moon-fragments`);
    return moons.map((moon) =>
      Array.from({ length: moon.broken ? config.brokenMoonFragments : 0 }, (_, index) => ({
        id: `${moon.name}-${index}`,
        angle: random() * Math.PI * 2,
        radius: moon.size * (1.75 + random() * 3.2),
        size: moon.size * (0.1 + random() * 0.22),
        y: (random() - 0.5) * moon.size * 1.5
      }))
    );
  }, [config.brokenMoonFragments, moons, seed]);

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
              <sphereGeometry args={[moon.size, config.moonSegments, config.moonSegments]} />
              <meshStandardMaterial
                color={moon.broken ? "#dbe7ff" : "#d6e4ff"}
                roughness={0.78}
                metalness={moon.broken ? 0.18 : 0.05}
                emissive={moon.broken ? "#85f7ff" : "#000000"}
                emissiveIntensity={moon.broken ? 0.12 : 0}
              />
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
                <meshStandardMaterial
                  color="#d6f2ff"
                  roughness={0.62}
                  metalness={0.12}
                  emissive="#72ffe7"
                  emissiveIntensity={0.1}
                />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}
