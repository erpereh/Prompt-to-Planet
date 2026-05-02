"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createCloudTexture } from "@/lib/procedural/texture";
import { getPlanetVisualGrammar } from "@/lib/procedural/visual-grammar";
import type { PlanetSpec } from "@/types/planet";

interface CloudLayerProps {
  readonly spec: PlanetSpec;
}

export function CloudLayer({ spec }: CloudLayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const grammar = useMemo(() => getPlanetVisualGrammar(spec), [spec]);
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
      <sphereGeometry args={[1.535, 128, 128]} />
      <meshStandardMaterial
        map={texture}
        transparent
        opacity={grammar.cloudOpacity}
        depthWrite={false}
        roughness={0.72}
        emissive={spec.palette.clouds ?? spec.palette.atmosphere}
        emissiveIntensity={grammar.signature === "lava_forge" ? 0.08 : 0.04}
      />
    </mesh>
  );
}
