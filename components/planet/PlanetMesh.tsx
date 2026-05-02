"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createPlanetTexture } from "@/lib/procedural/texture";
import type { PlanetSpec } from "@/types/planet";

interface PlanetMeshProps {
  readonly spec: PlanetSpec;
}

export function PlanetMesh({ spec }: PlanetMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => {
    const canvas = createPlanetTexture(spec, { size: 768 });
    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    nextTexture.anisotropy = 8;
    nextTexture.needsUpdate = true;
    return nextTexture;
  }, [spec]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (0.08 + spec.clouds.speed * 0.08);
      meshRef.current.rotation.x = Math.sin(meshRef.current.rotation.y * 0.35) * 0.035;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <sphereGeometry args={[1.42, 128, 128]} />
      <meshStandardMaterial
        map={texture}
        bumpMap={texture}
        bumpScale={0.045 + spec.terrain.mountainIntensity * 0.075}
        roughness={0.58}
        metalness={spec.type === "mechanical" ? 0.38 : 0.08}
        emissive={spec.palette.accent}
        emissiveIntensity={spec.ocean.type === "glowing_ocean" ? 0.18 : 0.06}
      />
    </mesh>
  );
}
