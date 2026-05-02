import { hashSeed } from "./seed";

function fade(value: number): number {
  return value * value * value * (value * (value * 6 - 15) + 10);
}

function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount;
}

function hashGrid(x: number, y: number, seed: string): number {
  const base = hashSeed(`${seed}:${x}:${y}`);
  return (base % 10_000) / 10_000;
}

export function valueNoise2D(x: number, y: number, seed: string): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = x0 + 1;
  const y1 = y0 + 1;
  const sx = fade(x - x0);
  const sy = fade(y - y0);

  const top = lerp(hashGrid(x0, y0, seed), hashGrid(x1, y0, seed), sx);
  const bottom = lerp(hashGrid(x0, y1, seed), hashGrid(x1, y1, seed), sx);

  return lerp(top, bottom, sy);
}

export function fractalNoise2D(
  x: number,
  y: number,
  seed: string,
  octaves = 4
): number {
  let amplitude = 1;
  let frequency = 1;
  let value = 0;
  let totalAmplitude = 0;

  for (let octave = 0; octave < octaves; octave += 1) {
    value += valueNoise2D(x * frequency, y * frequency, `${seed}:${octave}`) * amplitude;
    totalAmplitude += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }

  return Math.min(1, Math.max(0, value / totalAmplitude));
}
