"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { createPlanetEmissiveTexture, createPlanetTexture } from "@/lib/procedural/texture";
import { getPlanetVisualGrammar } from "@/lib/procedural/visual-grammar";
import type { PlanetSpec } from "@/types/planet";

interface PlanetMeshProps {
  readonly spec: PlanetSpec;
}

export function PlanetMesh({ spec }: PlanetMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const grammar = useMemo(() => getPlanetVisualGrammar(spec), [spec]);
  const texture = useMemo(() => {
    const canvas = createPlanetTexture(spec, { size: 768 });
    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    nextTexture.anisotropy = 8;
    nextTexture.needsUpdate = true;
    return nextTexture;
  }, [spec]);
  const emissiveTexture = useMemo(() => {
    const canvas = createPlanetEmissiveTexture(spec, { size: 768 });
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
      <sphereGeometry args={[1.5, 160, 160]} />
      <meshStandardMaterial
        map={texture}
        bumpMap={texture}
        bumpScale={grammar.bumpScale}
        roughness={grammar.roughness}
        metalness={grammar.metalness}
        emissive={spec.palette.accent}
        emissiveMap={emissiveTexture}
        emissiveIntensity={grammar.emissiveIntensity}
      />
    </mesh>
  );
}
