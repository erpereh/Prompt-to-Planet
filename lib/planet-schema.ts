import { z } from "zod";

const hexColorSchema = z
  .string()
  .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, "Expected a hex color string");

export const PlanetTypeSchema = z.enum([
  "oceanic",
  "volcanic",
  "ice",
  "desert",
  "jungle",
  "gas",
  "toxic",
  "mechanical",
  "crystal"
]);

export const OceanTypeSchema = z.enum([
  "water",
  "lava",
  "toxic",
  "glowing_ocean",
  "ice"
]);

export const PointOfInterestSchema = z.object({
  name: z.string().min(1),
  type: z.string().min(1),
  description: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180)
});

export const PlanetSpecSchema = z.object({
  name: z.string().min(1),
  seed: z.string().min(1),
  type: PlanetTypeSchema,
  mood: z.string().min(1),
  palette: z.object({
    primary: hexColorSchema,
    secondary: hexColorSchema,
    accent: hexColorSchema,
    atmosphere: hexColorSchema,
    ocean: hexColorSchema.optional(),
    clouds: hexColorSchema.optional()
  }),
  terrain: z.object({
    landRatio: z.number().min(0).max(1),
    mountainIntensity: z.number().min(0).max(1),
    craterDensity: z.number().min(0).max(1),
    noiseScale: z.number().min(0.5).max(8)
  }),
  ocean: z.object({
    enabled: z.boolean(),
    type: OceanTypeSchema,
    coverage: z.number().min(0).max(1)
  }),
  clouds: z.object({
    enabled: z.boolean(),
    density: z.number().min(0).max(1),
    speed: z.number().min(0).max(1)
  }),
  rings: z.object({
    enabled: z.boolean(),
    color: hexColorSchema.optional(),
    density: z.number().min(0).max(1).optional()
  }),
  moons: z.array(
    z.object({
      name: z.string().min(1),
      size: z.number().min(0.05).max(0.5),
      distance: z.number().min(2).max(6),
      broken: z.boolean().optional()
    })
  ),
  features: z.array(z.string().min(1)),
  habitability: z.number().min(0).max(100),
  dangerLevel: z.number().min(0).max(100),
  lore: z.object({
    shortDescription: z.string().min(1),
    history: z.string().min(1),
    species: z.array(z.string().min(1)),
    pointsOfInterest: z.array(PointOfInterestSchema)
  })
});
