export const renderQualityOptions = ["low", "medium", "high"] as const;

export type RenderQuality = (typeof renderQualityOptions)[number];

export interface RenderQualityConfig {
  readonly surfaceTextureSize: number;
  readonly cloudTextureSize: number;
  readonly planetSegments: number;
  readonly atmosphereSegments: number;
  readonly cloudSegments: number;
  readonly moonSegments: number;
  readonly ringSegments: number;
  readonly poiSegments: number;
  readonly starCount: number;
  readonly brokenMoonFragments: number;
  readonly maxDpr: number;
  readonly anisotropy: number;
}

export const DEFAULT_RENDER_QUALITY: RenderQuality = "medium";

export const RENDER_QUALITY_CONFIG: Record<RenderQuality, RenderQualityConfig> = {
  low: {
    surfaceTextureSize: 256,
    cloudTextureSize: 256,
    planetSegments: 72,
    atmosphereSegments: 48,
    cloudSegments: 48,
    moonSegments: 24,
    ringSegments: 128,
    poiSegments: 8,
    starCount: 300,
    brokenMoonFragments: 6,
    maxDpr: 1.25,
    anisotropy: 2
  },
  medium: {
    surfaceTextureSize: 512,
    cloudTextureSize: 256,
    planetSegments: 96,
    atmosphereSegments: 64,
    cloudSegments: 64,
    moonSegments: 32,
    ringSegments: 160,
    poiSegments: 10,
    starCount: 550,
    brokenMoonFragments: 10,
    maxDpr: 1.5,
    anisotropy: 4
  },
  high: {
    surfaceTextureSize: 768,
    cloudTextureSize: 512,
    planetSegments: 128,
    atmosphereSegments: 96,
    cloudSegments: 96,
    moonSegments: 40,
    ringSegments: 224,
    poiSegments: 12,
    starCount: 900,
    brokenMoonFragments: 14,
    maxDpr: 1.75,
    anisotropy: 8
  }
};

export function getRenderQualityConfig(quality: RenderQuality): RenderQualityConfig {
  return RENDER_QUALITY_CONFIG[quality];
}
