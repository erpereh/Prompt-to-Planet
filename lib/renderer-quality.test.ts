import { describe, expect, it } from "vitest";

import {
  DEFAULT_RENDER_QUALITY,
  RENDER_QUALITY_CONFIG,
  renderQualityOptions
} from "./renderer-quality";

describe("renderer quality config", () => {
  it("defaults to medium quality", () => {
    expect(DEFAULT_RENDER_QUALITY).toBe("medium");
  });

  it("keeps texture sizes within expected caps", () => {
    expect(RENDER_QUALITY_CONFIG.low.surfaceTextureSize).toBeLessThanOrEqual(256);
    expect(RENDER_QUALITY_CONFIG.low.cloudTextureSize).toBeLessThanOrEqual(256);
    expect(RENDER_QUALITY_CONFIG.medium.surfaceTextureSize).toBeLessThanOrEqual(512);
    expect(RENDER_QUALITY_CONFIG.medium.cloudTextureSize).toBeLessThanOrEqual(256);
    expect(RENDER_QUALITY_CONFIG.high.surfaceTextureSize).toBeLessThanOrEqual(1024);
    expect(RENDER_QUALITY_CONFIG.high.cloudTextureSize).toBeLessThanOrEqual(512);
  });

  it("increases scene detail predictably from low to high", () => {
    expect(renderQualityOptions).toEqual(["low", "medium", "high"]);
    expect(RENDER_QUALITY_CONFIG.low.planetSegments).toBeLessThan(
      RENDER_QUALITY_CONFIG.medium.planetSegments
    );
    expect(RENDER_QUALITY_CONFIG.medium.planetSegments).toBeLessThan(
      RENDER_QUALITY_CONFIG.high.planetSegments
    );
    expect(RENDER_QUALITY_CONFIG.low.starCount).toBeLessThan(
      RENDER_QUALITY_CONFIG.medium.starCount
    );
    expect(RENDER_QUALITY_CONFIG.medium.starCount).toBeLessThan(
      RENDER_QUALITY_CONFIG.high.starCount
    );
  });
});
