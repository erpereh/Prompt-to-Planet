import type { z } from "zod";

import type { PlanetSpecSchema } from "@/lib/planet-schema";

export type PlanetType =
  | "oceanic"
  | "volcanic"
  | "ice"
  | "desert"
  | "jungle"
  | "gas"
  | "toxic"
  | "mechanical"
  | "crystal";

export type OceanType = "water" | "lava" | "toxic" | "glowing_ocean" | "ice";

export type PlanetSpec = z.infer<typeof PlanetSpecSchema>;

export interface PlanetRenderConfig {
  readonly seed: string;
  readonly radius: number;
  readonly surfaceTextureSize: number;
  readonly cloudTextureSize: number;
}
