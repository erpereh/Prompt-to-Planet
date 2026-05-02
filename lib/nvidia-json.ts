import { PlanetSpecSchema } from "./planet-schema";
import type { PlanetSpec } from "@/types/planet";

function stripMarkdownFences(text: string): string {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

function extractBalancedJsonObject(text: string): string {
  const cleaned = stripMarkdownFences(text);
  const start = cleaned.indexOf("{");

  if (start === -1) {
    throw new Error("Model response did not contain valid PlanetSpec JSON.");
  }

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < cleaned.length; index += 1) {
    const char = cleaned[index];

    if (escaped) {
      escaped = false;
      continue;
    }

    if (char === "\\") {
      escaped = true;
      continue;
    }

    if (char === "\"") {
      inString = !inString;
      continue;
    }

    if (inString) {
      continue;
    }

    if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        return cleaned.slice(start, index + 1);
      }
    }
  }

  throw new Error("Model response did not contain valid PlanetSpec JSON.");
}

export function parsePlanetSpecFromModelText(text: string): PlanetSpec {
  try {
    const jsonText = extractBalancedJsonObject(text);
    const parsed: unknown = JSON.parse(jsonText);
    return PlanetSpecSchema.parse(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown parsing error";
    throw new Error(`Model response was not valid PlanetSpec JSON: ${message}`);
  }
}
