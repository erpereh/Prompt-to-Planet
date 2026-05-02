import { describe, expect, it } from "vitest";

import {
  PLANET_GENERATION_SYSTEM_PROMPT,
  getClientGenerateTimeoutMs,
  resolveNvidiaRuntimeConfig
} from "./nvidia-config";

describe("resolveNvidiaRuntimeConfig", () => {
  it("uses explicit NVIDIA_TIMEOUT_MS when valid", () => {
    const config = resolveNvidiaRuntimeConfig({
      NVIDIA_API_KEY: "key",
      NVIDIA_MODEL: "minimaxai/minimax-m2.7",
      NVIDIA_TIMEOUT_MS: "60000",
      NVIDIA_MAX_TOKENS: "2500",
      NVIDIA_TEMPERATURE: "0.3"
    });

    expect(config.timeoutMs).toBe(60_000);
    expect(config.maxTokens).toBe(2500);
    expect(config.temperature).toBe(0.3);
  });

  it("defaults MiniMax M2.7 to 90000ms without explicit timeout", () => {
    const config = resolveNvidiaRuntimeConfig({
      NVIDIA_API_KEY: "key",
      NVIDIA_MODEL: "minimaxai/minimax-m2.7"
    });

    expect(config.timeoutMs).toBe(90_000);
  });

  it("uses safe fallbacks for invalid numeric env values", () => {
    const config = resolveNvidiaRuntimeConfig({
      NVIDIA_API_KEY: "key",
      NVIDIA_MODEL: "other-model",
      NVIDIA_TIMEOUT_MS: "nope",
      NVIDIA_MAX_TOKENS: "nan",
      NVIDIA_TEMPERATURE: "hot"
    });

    expect(config.timeoutMs).toBe(60_000);
    expect(config.maxTokens).toBe(2500);
    expect(config.temperature).toBe(0.3);
  });

  it("aligns client timeout to backend timeout plus 5000ms", () => {
    expect(getClientGenerateTimeoutMs(90_000)).toBe(95_000);
  });
});

describe("compact NVIDIA prompt", () => {
  it("keeps compact-output constraints", () => {
    expect(PLANET_GENERATION_SYSTEM_PROMPT).toContain("Return compact JSON only");
    expect(PLANET_GENERATION_SYSTEM_PROMPT).toContain("Max 5 features");
    expect(PLANET_GENERATION_SYSTEM_PROMPT).toContain("Max 3 species");
    expect(PLANET_GENERATION_SYSTEM_PROMPT).toContain("Max 4 pointsOfInterest");
  });
});
