"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createCloudTexture } from "@/lib/procedural/texture";
import type { PlanetSpec } from "@/types/planet";

interface CloudLayerProps {
  readonly spec: PlanetSpec;
}

export function CloudLayer({ spec }: CloudLayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => {
    const canvas = createCloudTexture(spec, { size: 768 });
    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    nextTexture.anisotropy = 8;
    nextTexture.needsUpdate = true;
    return nextTexture;
  }, [spec]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= delta * (0.05 + spec.clouds.speed * 0.24);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.455, 96, 96]} />
      <meshStandardMaterial
        map={texture}
        transparent
        opacity={0.38 + spec.clouds.density * 0.3}
        depthWrite={false}
        roughness={0.72}
      />
    </mesh>
  );
}
