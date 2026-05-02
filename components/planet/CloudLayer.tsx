"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { createCloudTexture } from "@/lib/procedural/texture";
import { getPlanetVisualGrammar } from "@/lib/procedural/visual-grammar";
import type { RenderQuality, RenderQualityConfig } from "@/lib/renderer-quality";
import type { PlanetSpec } from "@/types/planet";

interface CloudLayerProps {
  readonly spec: PlanetSpec;
  readonly quality: RenderQuality;
  readonly config: RenderQualityConfig;
}

function createCloudCanvasTexture(
  spec: PlanetSpec,
  size: number,
  anisotropy: number,
  quality: RenderQuality
): THREE.CanvasTexture {
  const start = performance.now();
  const texture = new THREE.CanvasTexture(createCloudTexture(spec, { size }));
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;

  if (process.env.NODE_ENV === "development") {
    console.info(
      `[renderer] clouds texture ${size}px (${quality}) generated in ${Math.round(performance.now() - start)}ms`
    );
  }

  return texture;
}

export function CloudLayer({ spec, quality, config }: CloudLayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const grammar = useMemo(() => getPlanetVisualGrammar(spec), [spec]);
  const initialTexture = useMemo(
    () => createCloudCanvasTexture(spec, 128, 1, quality),
    [quality, spec]
  );
  const [texture, setTexture] = useState(initialTexture);

  useEffect(() => {
    return () => initialTexture.dispose();
  }, [initialTexture]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const nextTexture = createCloudCanvasTexture(
        spec,
        config.cloudTextureSize,
        config.anisotropy,
        quality
      );
      setTexture((current) => {
        current.dispose();
        return nextTexture;
      });
    }, 120);

    return () => window.clearTimeout(id);
  }, [config, quality, spec]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= delta * (0.05 + spec.clouds.speed * 0.24);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.535, config.cloudSegments, config.cloudSegments]} />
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
