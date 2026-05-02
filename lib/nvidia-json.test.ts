import { describe, expect, it } from "vitest";

import { samplePlanets } from "./sample-planets";
import { parsePlanetSpecFromModelText } from "./nvidia-json";

describe("parsePlanetSpecFromModelText", () => {
  const planetJson = JSON.stringify(samplePlanets[0]);

  it("parses pure JSON", () => {
    expect(parsePlanetSpecFromModelText(planetJson)).toEqual(samplePlanets[0]);
  });

  it("parses JSON from markdown fences", () => {
    expect(parsePlanetSpecFromModelText(`\`\`\`json\n${planetJson}\n\`\`\``)).toEqual(
      samplePlanets[0]
    );
  });

  it("extracts JSON when the model adds surrounding text", () => {
    expect(parsePlanetSpecFromModelText(`Here is the planet:\n${planetJson}\nDone.`)).toEqual(
      samplePlanets[0]
    );
  });

  it("throws a useful error for invalid JSON", () => {
    expect(() => parsePlanetSpecFromModelText("{ not valid json }")).toThrow(
      /valid PlanetSpec JSON/
    );
  });
});
