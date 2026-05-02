import { describe, expect, it } from "vitest";

import { samplePlanets } from "../sample-planets";

import {
  getPlanetVisualGrammar,
  getTypeVisualSignature,
  sampleVisualMasks
} from "./visual-grammar";

describe("planet visual grammar", () => {
  it("assigns distinct visual signatures to core sample planet types", () => {
    const signatures = samplePlanets.map((planet) =>
      getTypeVisualSignature(planet.type)
    );

    expect(new Set(signatures).size).toBe(samplePlanets.length);
    expect(signatures).toEqual([
      "storm_ocean",
      "aurora_ice",
      "lava_forge",
      "bio_jungle"
    ]);
  });

  it("derives deterministic masks from seed and coordinates", () => {
    const planet = samplePlanets[2];
    const first = sampleVisualMasks(planet, 0.37, 0.61);
    const second = sampleVisualMasks(planet, 0.37, 0.61);

    expect(first).toEqual(second);
  });

  it("keeps derived visual values bounded and typed", () => {
    const grammar = getPlanetVisualGrammar(samplePlanets[0]);
    const masks = sampleVisualMasks(samplePlanets[0], 0.21, 0.74);

    expect(grammar.bumpScale).toBeGreaterThanOrEqual(0);
    expect(grammar.bumpScale).toBeLessThanOrEqual(0.18);
    expect(grammar.emissiveIntensity).toBeGreaterThanOrEqual(0);
    expect(grammar.emissiveIntensity).toBeLessThanOrEqual(0.9);
    expect(masks.oceanMask).toBeGreaterThanOrEqual(0);
    expect(masks.oceanMask).toBeLessThanOrEqual(1);
    expect(masks.featureMask).toBeGreaterThanOrEqual(0);
    expect(masks.featureMask).toBeLessThanOrEqual(1);
  });
});
