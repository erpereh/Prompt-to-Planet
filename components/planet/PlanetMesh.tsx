"use client";

import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { createPlanetEmissiveTexture, createPlanetTexture } from "@/lib/procedural/texture";
import { getPlanetVisualGrammar } from "@/lib/procedural/visual-grammar";
import type { RenderQuality, RenderQualityConfig } from "@/lib/renderer-quality";
import type { PlanetSpec } from "@/types/planet";

interface PlanetMeshProps {
  readonly spec: PlanetSpec;
  readonly quality: RenderQuality;
  readonly config: RenderQualityConfig;
}

interface PlanetTextures {
  readonly surface: THREE.CanvasTexture;
  readonly emissive: THREE.CanvasTexture;
  readonly detailed: boolean;
}

function createCanvasTexture(canvas: HTMLCanvasElement, anisotropy: number): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

function scheduleIdleTask(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const idleCallback = window.requestIdleCallback;

  if (idleCallback) {
    const id = idleCallback(callback, { timeout: 900 });
    return () => window.cancelIdleCallback?.(id);
  }

  const id = window.setTimeout(callback, 80);
  return () => window.clearTimeout(id);
}

function logTextureTiming(kind: string, quality: RenderQuality, size: number, start: number): void {
  if (process.env.NODE_ENV !== "development") {
    return;
  }

  console.info(
    `[renderer] ${kind} texture ${size}px (${quality}) generated in ${Math.round(performance.now() - start)}ms`
  );
}

function createPlanetTextures(
  spec: PlanetSpec,
  quality: RenderQuality,
  config: RenderQualityConfig,
  size: number,
  detailed: boolean
): PlanetTextures {
  const surfaceStart = performance.now();
  const surface = createCanvasTexture(
    createPlanetTexture(spec, { size }),
    detailed ? config.anisotropy : 1
  );
  logTextureTiming("surface", quality, size, surfaceStart);

  const emissiveStart = performance.now();
  const emissive = createCanvasTexture(
    createPlanetEmissiveTexture(spec, { size }),
    detailed ? config.anisotropy : 1
  );
  logTextureTiming("emissive", quality, size, emissiveStart);

  return { surface, emissive, detailed };
}

export function PlanetMesh({ spec, quality, config }: PlanetMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const grammar = useMemo(() => getPlanetVisualGrammar(spec), [spec]);
  const initialTextures = useMemo(
    () => createPlanetTextures(spec, quality, config, 128, false),
    [config, quality, spec]
  );
  const [textures, setTextures] = useState<PlanetTextures>(initialTextures);

  useEffect(() => {
    return () => {
      initialTextures.surface.dispose();
      initialTextures.emissive.dispose();
    };
  }, [initialTextures]);

  useEffect(() => {
    let nextTextures: PlanetTextures | null = null;
    const cancel = scheduleIdleTask(() => {
      nextTextures = createPlanetTextures(
        spec,
        quality,
        config,
        config.surfaceTextureSize,
        true
      );
      setTextures((current) => {
        current.surface.dispose();
        current.emissive.dispose();
        return nextTextures as PlanetTextures;
      });
    });

    return () => {
      cancel();
      nextTextures?.surface.dispose();
      nextTextures?.emissive.dispose();
    };
  }, [config, quality, spec]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (0.08 + spec.clouds.speed * 0.08);
      meshRef.current.rotation.x = Math.sin(meshRef.current.rotation.y * 0.35) * 0.035;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, config.planetSegments, config.planetSegments]} />
      <meshStandardMaterial
        map={textures.surface}
        bumpMap={textures.surface}
        bumpScale={grammar.bumpScale}
        roughness={grammar.roughness}
        metalness={grammar.metalness}
        emissive={spec.palette.accent}
        emissiveMap={textures.emissive}
        emissiveIntensity={textures.detailed ? grammar.emissiveIntensity : grammar.emissiveIntensity * 0.65}
      />
      {!textures.detailed ? (
        <Html position={[0, -1.95, 0]} center>
          <div className="rounded-full border border-cyan-200/20 bg-black/55 px-3 py-1 text-xs font-semibold text-cyan-100 backdrop-blur-md">
            Refinando superficie...
          </div>
        </Html>
      ) : null}
    </mesh>
  );
}
