// Light presets for "Floor Thirteen" (night city + three interiors). Same contract as the bridge presets: the key
// light is CAMERA-RELATIVE and frozen per shot (az = degrees from the camera's forward axis, 0 = straight ahead =
// backlight, +90 = screen right, 180 = behind camera; el = elevation). lit/shade/lift are LINEAR multipliers for the
// two-tone world shading (shade.ts). Night is a cartoon night: deep blue shade, a warm key from the street lamps,
// colours still readable on a phone (never crushed black).
type C3 = [number, number, number];
export type LightName = "street" | "lobby" | "cab" | "hall" | "day" | "stair" | "house" | "noon" | "dark" | "train" | "park" | "cloud";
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
export const LIGHTS: Record<LightName, LightPreset> = { train: null as unknown as LightPreset, park: null as unknown as LightPreset, cloud: null as unknown as LightPreset,
  // sun1: a bright London lunchtime, high sun, cool blue shade
  noon: { // vanish1: 7:04 AM in December, blue hour before sunrise: cold blue sky light, the lamps still on
    az: 40, el: 30,
    lit: [0.92, 0.98, 1.22], shade: [0.15, 0.17, 0.32], lift: [0.04, 0.05, 0.12], lambert: 0.32, sideK: 0.85, term: 0.22,
    charTint: [0.9, 0.95, 1.08], charShade: 0.82, charGrad: 0.1, bodyGrad: 0.22, sideTint: [0.76, 0.82, 1.0],
    blob: [0.3, 0.32, 0.45], actorShadow: false,
    fog: "#4e5a84", fogNear: 30, fogFar: 240,
    sunCol: "#b8c6ff", sunI: 1.3, bias: -0.0004, normalBias: 0.015, sat: 0.98,
  },

  // sun1: the sun is gone. Cold starless dark, only the street lamps and the frost glow
  dark: {
    az: 110, el: 38,
    lit: [0.78, 0.8, 1.0], shade: [0.07, 0.09, 0.2], lift: [0.02, 0.03, 0.08], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [0.8, 0.86, 1.0], charShade: 0.8, charGrad: 0.12, bodyGrad: 0.26, sideTint: [0.7, 0.78, 1.0],
    blob: [0.25, 0.27, 0.38], actorShadow: false,
    fog: "#070a16", fogNear: 10, fogFar: 70,
    sunCol: "#b8ccff", sunI: 2.2, bias: -0.0004, normalBias: 0.02, sat: 0.95,
  },
  // sodium street lamps from the side, moon-blue shade
  street: {
    az: 110, el: 38,
    lit: [1.25, 0.95, 0.62], shade: [0.2, 0.24, 0.46], lift: [0.03, 0.05, 0.12], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.86, 0.72], charShade: 0.8, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.72, 0.76, 1.0],
    blob: [0.4, 0.4, 0.6], actorShadow: false,
    fog: "#2c2d5c", fogNear: 30, fogFar: 240,
    sunCol: "#ffc890", sunI: 2.6, bias: -0.0004, normalBias: 0.02, sat: 1.05,
  },
  // hide and seek: an abandoned house at night, cold moonlight + torch spill
  house: {
    az: 130, el: 55,
    lit: [0.92, 1.0, 1.22], shade: [0.1, 0.12, 0.24], lift: [0.02, 0.03, 0.08], lambert: 0.32, sideK: 0.84, term: 0.22,
    charTint: [0.9, 0.95, 1.05], charShade: 0.8, charGrad: 0.12, bodyGrad: 0.26, sideTint: [0.7, 0.78, 1.0],
    blob: [0.3, 0.32, 0.42], actorShadow: false,
    fog: "#080a14", fogNear: 3, fogFar: 14,
    sunCol: "#cfe0ff", sunI: 2.2, bias: -0.0004, normalBias: 0.01, sat: 0.95,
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
    sunCol: "#e6fff2", sunI: 2.4, bias: -0.0004, normalBias: 0.01, sat: 1.06,
  },
  // floor 13: sickly yellow-green ceiling lights, violet shade
  hall: {
    az: 150, el: 66,
    lit: [1.06, 1.08, 0.62], shade: [0.2, 0.17, 0.32], lift: [0.03, 0.02, 0.08], lambert: 0.3, sideK: 0.84, term: 0.2,
    charTint: [0.96, 1.0, 0.76], charShade: 0.8, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.78, 0.7, 0.95],
    blob: [0.36, 0.34, 0.46], actorShadow: false,
    fog: "#1c1626", fogNear: 6, fogFar: 46,
    sunCol: "#f2f0b0", sunI: 2.4, bias: -0.0004, normalBias: 0.01, sat: 1.06,
  },
  // part 2: the lobby in flat, too-bright daylight (washed out, cold shade): wrong, not cosy
  day: {
    az: 70, el: 40,
    lit: [1.62, 1.4, 1.1], shade: [0.36, 0.34, 0.52], lift: [0.06, 0.05, 0.1], lambert: 0.3, sideK: 0.86, term: 0.22,
    charTint: [1.06, 0.98, 0.9], charShade: 0.84, charGrad: 0.08, bodyGrad: 0.18, sideTint: [0.8, 0.82, 1.0],
    blob: [0.5, 0.45, 0.55], actorShadow: false,
    fog: "#f2c99a", fogNear: 25, fogFar: 160,
    sunCol: "#ffd9a6", sunI: 2.6, bias: -0.0004, normalBias: 0.015, sat: 1.08,
  },
};
// train1: cold fluorescent carriage + the old platform; deep fog so the tunnel swallows everything
LIGHTS.park = { ...LIGHTS.day, lit: [1.55, 1.5, 1.4], shade: [0.42, 0.44, 0.58], fog: "#c9def2", fogNear: 80, fogFar: 1400, sunCol: "#fff4e0" } as LightPreset;
LIGHTS.cloud = { ...LIGHTS.day, lit: [1.5, 1.5, 1.55], shade: [0.6, 0.62, 0.72], fog: "#e9eef4", fogNear: 6, fogFar: 42, sunCol: "#ffffff" } as LightPreset;
LIGHTS.train = { ...LIGHTS.hall, lit: [1.0, 1.03, 1.08], shade: [0.16, 0.16, 0.26], lift: [0.03, 0.03, 0.07], charTint: [0.95, 0.98, 1.0], fog: "#0c0b12", fogNear: 8, fogFar: 70, sunCol: "#eef2ff" };
