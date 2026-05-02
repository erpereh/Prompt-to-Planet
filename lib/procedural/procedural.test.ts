import { describe, expect, it } from "vitest";

import { mixHexColors, normalizeHexColor } from "./colors";
import { fractalNoise2D } from "./noise";
import { createSeededRandom, hashSeed } from "./seed";

describe("procedural helpers", () => {
  it("hashes seeds deterministically", () => {
    expect(hashSeed("same-seed")).toBe(hashSeed("same-seed"));
    expect(hashSeed("same-seed")).not.toBe(hashSeed("other-seed"));
  });

  it("creates repeatable random sequences from the same seed", () => {
    const first = createSeededRandom("planet");
    const second = createSeededRandom("planet");

    expect([first(), first(), first()]).toEqual([second(), second(), second()]);
  });

  it("generates bounded fractal noise", () => {
    const value = fractalNoise2D(0.33, 0.67, "noise-seed", 4);
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThanOrEqual(1);
  });

  it("normalizes and mixes hex colors", () => {
    expect(normalizeHexColor("#abc")).toBe("#aabbcc");
    expect(mixHexColors("#000000", "#ffffff", 0.5)).toBe("#808080");
  });
});
