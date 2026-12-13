// Light presets for "Floor Thirteen" (night city + three interiors). Same contract as the bridge presets: the key
// light is CAMERA-RELATIVE and frozen per shot (az = degrees from the camera's forward axis, 0 = straight ahead =
// backlight, +90 = screen right, 180 = behind camera; el = elevation). lit/shade/lift are LINEAR multipliers for the
// two-tone world shading (shade.ts). Night is a cartoon night: deep blue shade, a warm key from the street lamps,
// colours still readable on a phone (never crushed black).
type C3 = [number, number, number];
export type LightName = "street" | "lobby" | "cab" | "hall" | "day" | "stair";
export type LightPreset = {
  az: number; el: number;
  lit: C3; shade: C3; lift: C3; lambert: number; sideK: number; term: number;
  charTint: C3; charShade: number; charGrad: number; bodyGrad: number; sideTint: C3;
  blob: C3; actorShadow: boolean;
  fog: string; fogNear: number; fogFar: number;
  sunCol: string; sunI: number;
  bias: number; normalBias: number;
  sat: number;
};
export const LIGHTS: Record<LightName, LightPreset> = {
  // sodium street lamps from the side, moon-blue shade
  street: {
    az: 110, el: 38,
    lit: [1.25, 0.95, 0.62], shade: [0.2, 0.24, 0.46], lift: [0.03, 0.05, 0.12], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.86, 0.72], charShade: 0.8, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.72, 0.76, 1.0],
    blob: [0.4, 0.4, 0.6], actorShadow: false,
    fog: "#2c2d5c", fogNear: 30, fogFar: 240,
    sunCol: "#ffc890", sunI: 2.6, bias: -0.0004, normalBias: 0.02, sat: 1.05,
  },
  // quiet lobby: warm ceiling light from above-front
  lobby: {
    az: 160, el: 62,
    lit: [1.3, 1.16, 0.92], shade: [0.34, 0.33, 0.5], lift: [0.04, 0.04, 0.1], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.94, 0.86], charShade: 0.84, charGrad: 0.08, bodyGrad: 0.2, sideTint: [0.85, 0.85, 1.0],
    blob: [0.5, 0.48, 0.6], actorShadow: false,
    fog: "#3a3550", fogNear: 20, fogFar: 120,
    sunCol: "#fff0d8", sunI: 2.4, bias: -0.0004, normalBias: 0.015, sat: 1.0,
  },
  // elevator cab: flat cold fluorescent from straight above (flickers in story.ts)
  cab: {
    az: 170, el: 72,
    lit: [1.18, 1.22, 1.16], shade: [0.3, 0.34, 0.46], lift: [0.03, 0.05, 0.08], lambert: 0.3, sideK: 0.86, term: 0.25,
    charTint: [0.94, 1.0, 0.96], charShade: 0.86, charGrad: 0.08, bodyGrad: 0.2, sideTint: [0.82, 0.88, 1.0],
    blob: [0.5, 0.52, 0.6], actorShadow: false,
    fog: "#20262e", fogNear: 20, fogFar: 120,
    sunCol: "#eef6ff", sunI: 2.4, bias: -0.0004, normalBias: 0.01, sat: 0.95,
  },
  // part 7: the stairwell, cold fluorescent concrete, deep blue-green shade
  stair: {
    az: 160, el: 70,
    lit: [1.0, 1.12, 1.06], shade: [0.14, 0.2, 0.26], lift: [0.02, 0.04, 0.06], lambert: 0.32, sideK: 0.84, term: 0.22,
    charTint: [0.92, 1.0, 0.98], charShade: 0.82, charGrad: 0.1, bodyGrad: 0.22, sideTint: [0.74, 0.86, 0.95],
    blob: [0.36, 0.42, 0.46], actorShadow: false,
    fog: "#0c1416", fogNear: 5, fogFar: 30,
    sunCol: "#e6fff2", sunI: 2.4, bias: -0.0004, normalBias: 0.01, sat: 0.9,
  },
  // floor 13: sickly yellow-green ceiling lights, violet shade
  hall: {
    az: 150, el: 66,
    lit: [1.06, 1.08, 0.62], shade: [0.2, 0.17, 0.32], lift: [0.03, 0.02, 0.08], lambert: 0.3, sideK: 0.84, term: 0.2,
    charTint: [0.96, 1.0, 0.76], charShade: 0.8, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.78, 0.7, 0.95],
    blob: [0.36, 0.34, 0.46], actorShadow: false,
    fog: "#1c1626", fogNear: 6, fogFar: 46,
    sunCol: "#f2f0b0", sunI: 2.4, bias: -0.0004, normalBias: 0.01, sat: 0.92,
  },
  // part 2: the lobby in flat, too-bright daylight (washed out, cold shade): wrong, not cosy
  day: {
    az: 70, el: 40,
    lit: [1.5, 1.48, 1.42], shade: [0.46, 0.5, 0.62], lift: [0.07, 0.08, 0.11], lambert: 0.3, sideK: 0.86, term: 0.22,
    charTint: [1.02, 1.0, 0.98], charShade: 0.86, charGrad: 0.08, bodyGrad: 0.18, sideTint: [0.88, 0.92, 1.0],
    blob: [0.55, 0.57, 0.66], actorShadow: false,
    fog: "#d6dee8", fogNear: 25, fogFar: 160,
    sunCol: "#f4f8ff", sunI: 2.6, bias: -0.0004, normalBias: 0.015, sat: 0.82,
  },
};
