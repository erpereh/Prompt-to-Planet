"use client";

import type { PlanetSpec } from "@/types/planet";
import type { RenderQualityConfig } from "@/lib/renderer-quality";

interface PointsOfInterestProps {
  readonly points: PlanetSpec["lore"]["pointsOfInterest"];
  readonly accent: string;
  readonly config: RenderQualityConfig;
}

function toCartesian(latitude: number, longitude: number, radius: number): [number, number, number] {
  const phi = (90 - latitude) * (Math.PI / 180);
  const theta = (longitude + 180) * (Math.PI / 180);
  return [
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  ];
}

export function PointsOfInterest({ points, accent, config }: PointsOfInterestProps) {
  return (
    <group>
      {points.map((point) => (
        <mesh
          key={`${point.name}-${point.latitude}-${point.longitude}`}
          position={toCartesian(point.latitude, point.longitude, 1.51)}
        >
          <sphereGeometry args={[0.028, config.poiSegments, config.poiSegments]} />
          <meshBasicMaterial color={accent} />
        </mesh>
      ))}
    </group>
  );
}
