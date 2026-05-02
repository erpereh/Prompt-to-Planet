const DEFAULT_MODEL = "minimaxai/minimax-m2.7";
const DEFAULT_BASE_URL = "https://integrate.api.nvidia.com/v1";
const DEFAULT_MINIMAX_TIMEOUT_MS = 90_000;
const DEFAULT_GENERAL_TIMEOUT_MS = 60_000;
const DEFAULT_MAX_TOKENS = 2500;
const DEFAULT_TEMPERATURE = 0.3;

type EnvLike = Partial<Record<string, string | undefined>>;

export interface NvidiaRuntimeConfig {
  readonly apiKey?: string;
  readonly baseUrl: string;
  readonly model: string;
  readonly timeoutMs: number;
  readonly maxTokens: number;
  readonly temperature: number;
  readonly warnings: readonly string[];
}

function parsePositiveInteger(
  value: string | undefined,
  fallback: number,
  name: string,
  warnings: string[]
): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    warnings.push(`${name} inválido; usando ${fallback}.`);
    return fallback;
  }

  return Math.round(parsed);
}

function parseTemperature(
  value: string | undefined,
  fallback: number,
  warnings: string[]
): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0 || parsed > 2) {
    warnings.push(`NVIDIA_TEMPERATURE inválido; usando ${fallback}.`);
    return fallback;
  }

  return parsed;
}

export function resolveNvidiaRuntimeConfig(env: EnvLike = process.env): NvidiaRuntimeConfig {
  const warnings: string[] = [];
  const model = env.NVIDIA_MODEL ?? DEFAULT_MODEL;
  const timeoutFallback =
    model === DEFAULT_MODEL ? DEFAULT_MINIMAX_TIMEOUT_MS : DEFAULT_GENERAL_TIMEOUT_MS;

  return {
    apiKey: env.NVIDIA_API_KEY,
    baseUrl: env.NVIDIA_BASE_URL ?? DEFAULT_BASE_URL,
    model,
    timeoutMs: parsePositiveInteger(
      env.NVIDIA_TIMEOUT_MS,
      timeoutFallback,
      "NVIDIA_TIMEOUT_MS",
      warnings
    ),
    maxTokens: parsePositiveInteger(
      env.NVIDIA_MAX_TOKENS,
      DEFAULT_MAX_TOKENS,
      "NVIDIA_MAX_TOKENS",
      warnings
    ),
    temperature: parseTemperature(env.NVIDIA_TEMPERATURE, DEFAULT_TEMPERATURE, warnings),
    warnings
  };
}

export function getClientGenerateTimeoutMs(backendTimeoutMs = DEFAULT_MINIMAX_TIMEOUT_MS): number {
  return backendTimeoutMs + 5_000;
}

const COMPACT_SCHEMA = `{"name":"string","seed":"string","type":"oceanic|volcanic|ice|desert|jungle|gas|toxic|mechanical|crystal","mood":"string","palette":{"primary":"hex","secondary":"hex","accent":"hex","atmosphere":"hex","ocean":"hex optional","clouds":"hex optional"},"terrain":{"landRatio":0-1,"mountainIntensity":0-1,"craterDensity":0-1,"noiseScale":0.5-8},"ocean":{"enabled":boolean,"type":"water|lava|toxic|glowing_ocean|ice","coverage":0-1},"clouds":{"enabled":boolean,"density":0-1,"speed":0-1},"rings":{"enabled":boolean,"color":"hex optional","density":0-1 optional},"moons":[{"name":"string","size":0.05-0.5,"distance":2-6,"broken":boolean optional}],"features":["string"],"habitability":0-100,"dangerLevel":0-100,"lore":{"shortDescription":"string","history":"string","species":["string"],"pointsOfInterest":[{"name":"string","type":"string","description":"string","latitude":-90 to 90,"longitude":-180 to 180}]}}`;

export const PLANET_GENERATION_SYSTEM_PROMPT = `You are a JSON-only worldbuilding engine for a 3D procedural planet renderer. Return compact JSON only, not prettified. No markdown, comments, explanations, or extra text. Match this PlanetSpec shape exactly: ${COMPACT_SCHEMA}
Rules: valid hex colors; numeric ranges must be respected; type/ocean.type must use the listed enum values; cinematic coherent palette; visually useful terrain/ocean/cloud/ring/moon values; memorable short name; deterministic-looking seed. Max 3 moons. Max 5 features. Max 3 species. Max 4 pointsOfInterest. lore.shortDescription brief. lore.history brief. If vague, make creative assumptions.`;

export const SIMULATE_1000_YEARS_PROMPT = `Create the same PlanetSpec 1000 years later. Return compact JSON only. Preserve identity; append "-future-1000" to seed. Update visuals, features, dangerLevel, habitability, species, pointsOfInterest, moons or rings only when justified. lore.history must briefly explain the 1000 years.`;

export const MORE_HOSTILE_PROMPT = `Transform this PlanetSpec into a more hostile cinematic version. Return compact JSON only. Preserve identity/name style, increase dangerLevel, usually lower habitability, make palette/weather/terrain/lore/POIs more threatening.`;

export const MORE_BEAUTIFUL_PROMPT = `Transform this PlanetSpec into a more beautiful awe-inspiring cinematic version. Return compact JSON only. Preserve identity/name style, improve palette harmony, add spectacular visual features. Beauty can remain dangerous.`;

export const REMIX_PROMPT = `Remix this PlanetSpec according to the user's direction. Return compact JSON only. Preserve core identity if possible; update visuals, lore, features, dangerLevel and habitability as appropriate; append a short remix suffix to seed.`;
