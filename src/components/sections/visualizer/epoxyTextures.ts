export type FinishId = "solid" | "flake" | "metallic" | "quartz";

export type Point = { x: number; y: number };
export type FloorQuad = [Point, Point, Point, Point];

export type ColorSwatch = {
  name: string;
  hex: string;
};

export type SampleSpace = {
  id: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
  quad: FloorQuad;
};

export type VisionPreset = {
  label: string;
  prompt: string;
  finish: FinishId;
  baseColor: string;
  accentColor: string;
  blendColor: string;
  intensity: number;
  gloss: number;
  coverage: number;
};

export type FinishOption = {
  id: FinishId;
  name: string;
  tagline: string;
};

export const FINISH_OPTIONS: FinishOption[] = [
  { id: "metallic", name: "Metallic Marble", tagline: "Flowing liquid-metal depth & swirls" },
  { id: "flake", name: "Flake Blend", tagline: "Durable multi-tone vinyl chips" },
  { id: "solid", name: "Solid Coat", tagline: "Sleek uniform high-build color" },
  { id: "quartz", name: "Quartz Grain", tagline: "Fine textured mineral aggregate" },
];

export const BASE_SWATCHES: ColorSwatch[] = [
  { name: "Charcoal Slate", hex: "#2f3540" },
  { name: "Midnight Obsidian", hex: "#17181d" },
  { name: "Graphite Grey", hex: "#5a6069" },
  { name: "Glacier White", hex: "#e9ecf0" },
  { name: "Warm Sand", hex: "#cbb89d" },
  { name: "Steel Blue", hex: "#2c4966" },
  { name: "Emerald Forest", hex: "#1f473a" },
  { name: "Terracotta Clay", hex: "#8e4a3b" },
  { name: "Walnut Bronze", hex: "#523a2c" },
  { name: "Plum Quartz", hex: "#4a3357" },
];

export const ACCENT_SWATCHES: ColorSwatch[] = [
  { name: "Liquid Silver", hex: "#c7cdd6" },
  { name: "Pure Pearl", hex: "#f5f7fa" },
  { name: "Champagne Gold", hex: "#d6b779" },
  { name: "Copper Ember", hex: "#b86b43" },
  { name: "Deep Carbon", hex: "#14161a" },
  { name: "Cobalt Glow", hex: "#4f83b8" },
  { name: "Ice Slate", hex: "#94a6b8" },
  { name: "Lilac Mist", hex: "#dfbeee" },
];

export const SAMPLE_SPACES: SampleSpace[] = [
  {
    id: "garage",
    label: "Home Garage",
    imageSrc: "https://img.b2bpic.net/free-photo/empty-garage-with-parking-lots-with-concrete-ceiling-flooring-pillars-marked-with-numbers_342744-1241.jpg?_wi=1",
    imageAlt: "empty standard residential house garage interior with bare concrete floor",
    quad: [
      { x: 0, y: 0.6 },
      { x: 1, y: 0.6 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ],
  },
  {
    id: "underground",
    label: "Commercial Floor",
    imageSrc: "https://img.b2bpic.net/free-photo/structure-indoor-automobile-basement-large_1127-2362.jpg?_wi=1",
    imageAlt: "Large indoor commercial parking structure floor ready for epoxy coating preview",
    quad: [
      { x: 0, y: 0.56 },
      { x: 1, y: 0.56 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ],
  },
  {
    id: "lot",
    label: "Open Bay",
    imageSrc: "https://img.b2bpic.net/free-photo/spaces-parking-lot_1127-35.jpg?_wi=1",
    imageAlt: "Open concrete floor bay ready for epoxy coating preview",
    quad: [
      { x: 0, y: 0.48 },
      { x: 1, y: 0.48 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ],
  },
];

export const FLOOR_SHAPE_PRESETS: { id: string; label: string; quad: FloorQuad }[] = [
  {
    id: "horizon",
    label: "Lower Floor",
    quad: [
      { x: 0, y: 0.6 },
      { x: 1, y: 0.6 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ],
  },
  {
    id: "deep",
    label: "Room View",
    quad: [
      { x: 0.14, y: 0.56 },
      { x: 0.86, y: 0.56 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ],
  },
  {
    id: "wide",
    label: "Wide Angle",
    quad: [
      { x: 0, y: 0.46 },
      { x: 1, y: 0.46 },
      { x: 1, y: 1 },
      { x: 0, y: 1 },
    ],
  },
];

export const VISION_PRESETS: VisionPreset[] = [
  {
    label: "Charcoal metallic garage",
    prompt: "Dark charcoal metallic marble with silver swirls and high gloss mirror finish",
    finish: "metallic",
    baseColor: "#2f3540",
    accentColor: "#c7cdd6",
    blendColor: "#14161a",
    intensity: 82,
    gloss: 85,
    coverage: 62,
  },
  {
    label: "Classic flake shop",
    prompt: "Graphite grey floor with heavy white, black, and silver vinyl flake blend and satin sheen",
    finish: "flake",
    baseColor: "#5a6069",
    accentColor: "#f5f7fa",
    blendColor: "#17181d",
    intensity: 84,
    gloss: 55,
    coverage: 78,
  },
  {
    label: "Warm quartz patio",
    prompt: "Warm sand quartz grain floor with cream and bronze speckles, subtle matte texture",
    finish: "quartz",
    baseColor: "#cbb89d",
    accentColor: "#f5f7fa",
    blendColor: "#523a2c",
    intensity: 76,
    gloss: 30,
    coverage: 70,
  },
  {
    label: "Obsidian showroom",
    prompt: "Midnight black solid high-gloss epoxy showroom floor with a sleek mirror finish",
    finish: "solid",
    baseColor: "#17181d",
    accentColor: "#4f83b8",
    blendColor: "#c7cdd6",
    intensity: 80,
    gloss: 95,
    coverage: 40,
  },
];

export type Rgb = { r: number; g: number; b: number };
export type Hsv = { h: number; s: number; v: number };
export type Hsl = { h: number; s: number; l: number };

function clampNum(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function normalizeHex(input: string, fallback = "#2f3540"): string {
  const cleaned = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const r = cleaned[0];
    const g = cleaned[1];
    const b = cleaned[2];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  return fallback.toLowerCase();
}

export function isValidHex(input: string): boolean {
  const cleaned = input.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(cleaned);
}

export function hexToRgb(hex: string): Rgb {
  const norm = normalizeHex(hex);
  return {
    r: parseInt(norm.slice(1, 3), 16),
    g: parseInt(norm.slice(3, 5), 16),
    b: parseInt(norm.slice(5, 7), 16),
  };
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const to = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}

export function rgbToHsv({ r, g, b }: Rgb): Hsv {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;

  let h = 0;
  if (d !== 0) {
    if (max === rn) {
      h = ((gn - bn) / d) % 6;
    } else if (max === gn) {
      h = (bn - rn) / d + 2;
    } else {
      h = (rn - gn) / d + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : (d / max) * 100;
  const v = max * 100;
  return { h, s, v };
}

export function hsvToRgb({ h, s, v }: Hsv): Rgb {
  const hn = ((h % 360) + 360) % 360;
  const sn = clampNum(s, 0, 100) / 100;
  const vn = clampNum(v, 0, 100) / 100;

  const c = vn * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = vn - c;

  let rn = 0;
  let gn = 0;
  let bn = 0;

  if (hn < 60) {
    rn = c; gn = x; bn = 0;
  } else if (hn < 120) {
    rn = x; gn = c; bn = 0;
  } else if (hn < 180) {
    rn = 0; gn = c; bn = x;
  } else if (hn < 240) {
    rn = 0; gn = x; bn = c;
  } else if (hn < 300) {
    rn = x; gn = 0; bn = c;
  } else {
    rn = c; gn = 0; bn = x;
  }

  return {
    r: Math.round((rn + m) * 255),
    g: Math.round((gn + m) * 255),
    b: Math.round((bn + m) * 255),
  };
}

export function hexToHsv(hex: string): Hsv {
  return rgbToHsv(hexToRgb(hex));
}

export function hsvToHex(hsv: Hsv): string {
  return rgbToHex(hsvToRgb(hsv));
}

export function rgbToHsl({ r, g, b }: Rgb): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === rn) {
      h = ((gn - bn) / d) % 6;
    } else if (max === gn) {
      h = (bn - rn) / d + 2;
    } else {
      h = (rn - gn) / d + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: Hsl): Rgb {
  const hn = ((h % 360) + 360) % 360;
  const sn = clampNum(s, 0, 100) / 100;
  const ln = clampNum(l, 0, 100) / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let rn = 0;
  let gn = 0;
  let bn = 0;

  if (hn < 60) {
    rn = c; gn = x; bn = 0;
  } else if (hn < 120) {
    rn = x; gn = c; bn = 0;
  } else if (hn < 180) {
    rn = 0; gn = c; bn = x;
  } else if (hn < 240) {
    rn = 0; gn = x; bn = c;
  } else if (hn < 300) {
    rn = x; gn = 0; bn = c;
  } else {
    rn = c; gn = 0; bn = x;
  }

  return {
    r: Math.round((rn + m) * 255),
    g: Math.round((gn + m) * 255),
    b: Math.round((bn + m) * 255),
  };
}

export function hexToHsl(hex: string): Hsl {
  return rgbToHsl(hexToRgb(hex));
}

export function hslToHex(hsl: Hsl): string {
  return rgbToHex(hslToRgb(hsl));
}

export function shadeHex(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  if (amount >= 0) {
    return rgbToHex({
      r: r + (255 - r) * amount,
      g: g + (255 - g) * amount,
      b: b + (255 - b) * amount,
    });
  }
  const f = 1 + amount;
  return rgbToHex({ r: r * f, g: g * f, b: b * f });
}

export function hexLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function findColorName(hex: string): string {
  const norm = normalizeHex(hex);
  const all = [...BASE_SWATCHES, ...ACCENT_SWATCHES];
  const exact = all.find((s) => s.hex.toLowerCase() === norm);
  return exact ? `${exact.name} (${norm.toUpperCase()})` : norm.toUpperCase();
}

const COLOR_KEYWORDS: { terms: string[]; hex: string }[] = [
  { terms: ["obsidian", "jet black", "midnight", "black", "onyx", "ebony"], hex: "#17181d" },
  { terms: ["charcoal", "anthracite", "gunmetal", "dark grey", "dark gray"], hex: "#2f3540" },
  { terms: ["graphite", "steel grey", "slate grey", "slate gray", "grey", "gray", "ash", "smoke"], hex: "#5a6069" },
  { terms: ["slate", "blue grey", "blue gray"], hex: "#3d4d5c" },
  { terms: ["silver", "chrome", "metallic silver", "pewter", "platinum", "aluminum"], hex: "#c7cdd6" },
  { terms: ["glacier", "bright white", "pure white", "white", "ivory", "snow", "pearl"], hex: "#e9ecf0" },
  { terms: ["cream", "off white", "alabaster", "linen"], hex: "#e8dfd1" },
  { terms: ["sand", "beige", "tan", "khaki", "stone", "taupe", "warm beige"], hex: "#cbb89d" },
  { terms: ["walnut", "espresso", "chocolate", "dark brown", "brown", "umber"], hex: "#523a2c" },
  { terms: ["terracotta", "rust", "clay", "brick"], hex: "#8e4a3b" },
  { terms: ["copper", "penny"], hex: "#b86b43" },
  { terms: ["bronze"], hex: "#8f6c47" },
  { terms: ["gold", "champagne", "brass", "honey", "amber"], hex: "#d6b779" },
  { terms: ["navy", "midnight blue", "deep blue", "royal blue"], hex: "#1e3252" },
  { terms: ["steel blue", "cobalt", "ocean", "blue", "sapphire"], hex: "#2c4966" },
  { terms: ["light blue", "sky", "ice", "powder blue"], hex: "#8fb3d4" },
  { terms: ["teal", "turquoise", "aqua", "cyan"], hex: "#2c6d73" },
  { terms: ["emerald", "forest", "dark green", "hunter green", "green"], hex: "#1f473a" },
  { terms: ["sage", "olive", "moss", "mint"], hex: "#6f806a" },
  { terms: ["burgundy", "maroon", "wine", "crimson", "oxblood"], hex: "#6b2630" },
  { terms: ["red", "scarlet", "ruby", "cherry", "firebrick"], hex: "#b83232" },
  { terms: ["coral", "salmon", "peach", "sunset"], hex: "#e07a5f" },
  { terms: ["orange", "tangerine", "burnt orange", "rust orange", "apricot"], hex: "#d96b27" },
  { terms: ["yellow", "lemon", "sunshine", "canary", "mustard"], hex: "#e0b83a" },
  { terms: ["lime", "chartreuse", "neon green", "acid green"], hex: "#8bc34a" },
  { terms: ["pink", "blush", "rose", "pastel pink", "bubblegum"], hex: "#e07a9a" },
  { terms: ["magenta", "fuchsia", "hot pink", "berry"], hex: "#c93b8b" },
  { terms: ["indigo", "deep violet", "twilight"], hex: "#3f3b8c" },
  { terms: ["plum", "eggplant", "dark purple", "purple", "violet"], hex: "#4a3357" },
  { terms: ["lavender", "lilac", "orchid", "periwinkle"], hex: "#d9b8ea" },
];

export type ParsedVision = Partial<{
  finish: FinishId;
  baseColor: string;
  accentColor: string;
  blendColor: string;
  gloss: number;
  coverage: number;
  intensity: number;
  matchedTerms: string[];
}>;

export function parseFloorVision(rawText: string): ParsedVision {
  const text = rawText.toLowerCase();
  const result: ParsedVision = {};
  const matchedColors: { index: number; hex: string; term: string }[] = [];
  const usedRanges: [number, number][] = [];

  // Parse explicit hex codes (#fff or #rrggbb)
  const hexRegex = /#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/gi;
  let hexMatch: RegExpExecArray | null;
  while ((hexMatch = hexRegex.exec(text)) !== null) {
    const start = hexMatch.index;
    const end = start + hexMatch[0].length;
    const norm = normalizeHex(hexMatch[0]);
    usedRanges.push([start, end]);
    if (!matchedColors.some((c) => c.hex === norm)) {
      matchedColors.push({ index: start, hex: norm, term: norm.toUpperCase() });
    }
  }

  // Parse explicit rgb(r, g, b) values
  const rgbRegex = /rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)/gi;
  let rgbMatch: RegExpExecArray | null;
  while ((rgbMatch = rgbRegex.exec(text)) !== null) {
    const start = rgbMatch.index;
    const end = start + rgbMatch[0].length;
    const norm = rgbToHex({
      r: Number(rgbMatch[1]),
      g: Number(rgbMatch[2]),
      b: Number(rgbMatch[3]),
    });
    usedRanges.push([start, end]);
    if (!matchedColors.some((c) => c.hex === norm)) {
      matchedColors.push({ index: start, hex: norm, term: norm.toUpperCase() });
    }
  }

  // Parse explicit hsl(h, s%, l%) values
  const hslRegex = /hsl\(\s*(\d{1,3})\s*,\s*(\d{1,3})%?\s*,\s*(\d{1,3})%?\s*\)/gi;
  let hslMatch: RegExpExecArray | null;
  while ((hslMatch = hslRegex.exec(text)) !== null) {
    const start = hslMatch.index;
    const end = start + hslMatch[0].length;
    const norm = hslToHex({
      h: Number(hslMatch[1]),
      s: Number(hslMatch[2]),
      l: Number(hslMatch[3]),
    });
    usedRanges.push([start, end]);
    if (!matchedColors.some((c) => c.hex === norm)) {
      matchedColors.push({ index: start, hex: norm, term: norm.toUpperCase() });
    }
  }

  const sortedColors = COLOR_KEYWORDS.flatMap((entry) =>
    entry.terms.map((term) => ({ term, hex: entry.hex }))
  ).sort((a, b) => b.term.length - a.term.length);

  for (const { term, hex } of sortedColors) {
    const escaped = term.split("").map((ch) => (".*+?^${}()|[]\\".includes(ch) ? "\\" + ch : ch)).join("");
    const regex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i");
    const match = regex.exec(text);
    if (!match) continue;
    const termStart = text.toLowerCase().indexOf(term.toLowerCase(), match.index);
    const start = termStart >= 0 ? termStart : match.index;
    const end = start + term.length;
    const overlaps = usedRanges.some(([rs, re]) => start < re && end > rs);
    if (overlaps) continue;
    usedRanges.push([start, end]);
    if (!matchedColors.some((c) => c.hex === hex)) {
      matchedColors.push({ index: start, hex, term });
    }
  }

  matchedColors.sort((a, b) => a.index - b.index);

  if (matchedColors[0]) result.baseColor = matchedColors[0].hex;
  if (matchedColors[1]) {
    result.accentColor = matchedColors[1].hex;
  } else if (matchedColors[0]) {
    result.accentColor = hexLuminance(matchedColors[0].hex) > 0.55 ? "#3a404a" : "#d9dee6";
  }
  if (matchedColors[2]) result.blendColor = matchedColors[2].hex;

  const matchedTerms = matchedColors.map((c) => c.term);

  if (/\b(metallic|marble|marbled|swirl|swirls|liquid|vein|veins|galaxy|epoxy art|river)\b/.test(text)) {
    result.finish = "metallic";
    matchedTerms.push("metallic marble");
  } else if (/\b(flake|flakes|chip|chips|confetti|terrazzo|broadcast|speckled garage)\b/.test(text)) {
    result.finish = "flake";
    matchedTerms.push("flake blend");
  } else if (/\b(quartz|grain|sandstone|granite|aggregate|mineral|speckle|speckles|grip|anti-slip|non-slip)\b/.test(text)) {
    result.finish = "quartz";
    matchedTerms.push("quartz grain");
  } else if (/\b(solid|plain|smooth|single color|uniform|minimal|seamless|clean)\b/.test(text)) {
    result.finish = "solid";
    matchedTerms.push("solid coat");
  }

  if (/\b(mirror|high[- ]?gloss|ultra[- ]?gloss|wet look|super shiny|glossy|shiny|reflective)\b/.test(text)) {
    result.gloss = 90;
    matchedTerms.push("high gloss");
  } else if (/\b(matte|flat|low sheen|no shine|subtle sheen)\b/.test(text)) {
    result.gloss = 18;
    matchedTerms.push("matte");
  } else if (/\b(satin|semi[- ]?gloss|soft sheen|egg ?shell)\b/.test(text)) {
    result.gloss = 52;
    matchedTerms.push("satin");
  }

  if (/\b(heavy|full broadcast|dense|packed|bold|dramatic|strong)\b/.test(text)) {
    result.coverage = 84;
    result.intensity = 88;
  } else if (/\b(light|subtle|soft|hint|minimal|delicate|sparse)\b/.test(text)) {
    result.coverage = 35;
    result.intensity = 68;
  } else if (/\b(medium|balanced|moderate)\b/.test(text)) {
    result.coverage = 60;
    result.intensity = 78;
  }

  result.matchedTerms = matchedTerms;
  return result;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  };
}

export type TextureParams = {
  finish: FinishId;
  baseColor: string;
  accentColor: string;
  blendColor: string;
  coverage: number;
  seed?: number;
};

export function renderEpoxyTexture(canvas: HTMLCanvasElement, params: TextureParams): void {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const base = hexToRgb(params.baseColor);
  const accent = hexToRgb(params.accentColor);
  const blend = hexToRgb(params.blendColor);
  const coverageRatio = Math.max(0.1, Math.min(1, params.coverage / 100));
  const rng = mulberry32(params.seed ?? 4207);

  ctx.clearRect(0, 0, width, height);

  // Subtle depth gradient across the floor (lighter toward upper edge)
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, shadeHex(params.baseColor, 0.14));
  bg.addColorStop(0.55, normalizeHex(params.baseColor));
  bg.addColorStop(1, shadeHex(params.baseColor, -0.18));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  if (params.finish === "solid") {
    // Gentle poured-resin micro variation
    const spots = 28;
    for (let i = 0; i < spots; i++) {
      const cx = rng() * width;
      const cy = rng() * height;
      const rx = 40 + rng() * 140;
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
      const isLight = rng() > 0.5;
      const alpha = 0.04 + coverageRatio * 0.05;
      grad.addColorStop(0, isLight ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }
    return;
  }

  if (params.finish === "metallic") {
    // Smooth domain-warped pixel-level liquid metallic marble
    const step = 3;
    const sw = Math.ceil(width / step);
    const sh = Math.ceil(height / step);
    const imgData = ctx.createImageData(sw, sh);
    const data = imgData.data;

    const p1 = rng() * Math.PI * 2;
    const p2 = rng() * Math.PI * 2;
    const p3 = rng() * Math.PI * 2;
    const veinStrength = 0.35 + coverageRatio * 0.65;

    for (let y = 0; y < sh; y++) {
      // Compress vertically toward top edge for subtle floor perspective
      const ny = y / sh;
      const perspY = Math.pow(ny, 0.72) * 3.8;
      const depthShade = 1.12 - ny * 0.24;

      for (let x = 0; x < sw; x++) {
        const nx = (x / sw - 0.5) * 2;
        const px = nx * (1.8 + ny * 2.1);

        // Layered flow warp
        const wx = px + 0.85 * Math.sin(perspY * 1.45 + p1) + 0.45 * Math.cos(px * 1.1 - perspY * 0.8 + p2);
        const wy = perspY + 0.75 * Math.cos(px * 1.35 + p2) + 0.35 * Math.sin(perspY * 1.7 + wx * 0.9 + p3);

        const swirlA = Math.sin(wx * 2.1 + wy * 1.5 + 1.2 * Math.sin(wx * 0.9 - wy * 1.2));
        const swirlB = Math.cos(wy * 2.6 - wx * 1.3 + 0.9 * Math.cos(wy * 1.4 + wx * 1.1));
        const pool = (swirlA * 0.55 + swirlB * 0.45) * 0.5 + 0.5;

        // Sharp metallic vein ridge
        const ridge = 1 - Math.abs(Math.sin(wx * 2.4 + wy * 2.1 + swirlA * 1.6));
        const vein = Math.pow(Math.max(0, ridge), 3.4) * veinStrength;
        const secondary = Math.pow(Math.max(0, 1 - pool), 2.2) * (0.28 + coverageRatio * 0.35);

        let col = mixRgb(base, blend, secondary);
        col = mixRgb(col, accent, Math.min(1, pool * 0.32 * veinStrength + vein * 0.92));

        // Pearl specular shimmer on crests
        const shimmer = Math.pow(Math.max(0, vein), 2.2) * 38;
        const idx = (y * sw + x) * 4;
        data[idx] = Math.max(0, Math.min(255, col.r * depthShade + shimmer));
        data[idx + 1] = Math.max(0, Math.min(255, col.g * depthShade + shimmer));
        data[idx + 2] = Math.max(0, Math.min(255, col.b * depthShade + shimmer));
        data[idx + 3] = 255;
      }
    }

    const offscreen = document.createElement("canvas");
    offscreen.width = sw;
    offscreen.height = sh;
    const octx = offscreen.getContext("2d");
    if (octx) {
      octx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(offscreen, 0, 0, width, height);
    }
    return;
  }

  if (params.finish === "flake") {
    const palette = [
      normalizeHex(params.accentColor),
      normalizeHex(params.blendColor),
      shadeHex(params.baseColor, -0.32),
      shadeHex(params.baseColor, 0.28),
      shadeHex(params.accentColor, -0.18),
    ];
    const count = Math.round(900 + coverageRatio * 5200);
    for (let i = 0; i < count; i++) {
      const x = rng() * width;
      const ny = rng();
      const y = ny * height;
      // Chips grow larger closer to the bottom foreground for natural perspective
      const scale = 0.45 + ny * 0.95;
      const r = (1.8 + rng() * 4.4) * scale;
      const color = palette[Math.floor(rng() * palette.length)];
      const sides = 4 + Math.floor(rng() * 3);
      const rot = rng() * Math.PI * 2;

      ctx.fillStyle = color;
      ctx.beginPath();
      for (let s = 0; s < sides; s++) {
        const a = rot + (s / sides) * Math.PI * 2 + (rng() - 0.5) * 0.5;
        const dist = r * (0.55 + rng() * 0.65);
        const px = x + Math.cos(a) * dist;
        const py = y + Math.sin(a) * dist * (0.48 + ny * 0.34);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    return;
  }

  // Quartz Grain: fine mineral aggregate with crisp glints
  const qPalette = [
    normalizeHex(params.accentColor),
    normalizeHex(params.blendColor),
    shadeHex(params.baseColor, 0.22),
    shadeHex(params.baseColor, -0.25),
    shadeHex(params.accentColor, 0.2),
  ];
  const grainCount = Math.round(4500 + coverageRatio * 14000);
  for (let i = 0; i < grainCount; i++) {
    const x = rng() * width;
    const ny = rng();
    const y = ny * height;
    const size = (0.7 + rng() * 1.6) * (0.65 + ny * 0.55);
    ctx.fillStyle = qPalette[Math.floor(rng() * qPalette.length)];
    ctx.globalAlpha = 0.45 + rng() * 0.5;
    ctx.fillRect(x, y, size, size * 0.72);
  }
  ctx.globalAlpha = 1;
}

export function polygonClipPath(quad: FloorQuad): string {
  const pts = quad.map((p) => `${(p.x * 100).toFixed(2)}% ${(p.y * 100).toFixed(2)}%`).join(", ");
  return `polygon(${pts})`;
}

export function formatFloorDesignSummary(params: {
  finish: FinishId;
  baseColor: string;
  accentColor: string;
  blendColor: string;
  gloss: number;
  coverage: number;
  visionText: string;
  spaceLabel: string;
}): string {
  const finishName = FINISH_OPTIONS.find((f) => f.id === params.finish)?.name ?? params.finish;
  const sheen = params.gloss >= 70 ? "High Gloss" : params.gloss >= 38 ? "Satin" : "Matte";
  const lines = [
    "Floor Visualizer Preferences:",
    `- Space: ${params.spaceLabel}`,
    `- Finish: ${finishName} (${sheen})`,
    `- Base Color: ${findColorName(params.baseColor)}`,
  ];
  if (params.finish !== "solid") {
    lines.push(`- Accent Color: ${findColorName(params.accentColor)}`);
  }
  if (params.finish === "flake" || params.finish === "quartz" || params.finish === "metallic") {
    lines.push(`- Blend Color: ${findColorName(params.blendColor)}`);
    lines.push(`- Pattern Coverage: ${params.coverage}%`);
  }
  if (params.visionText.trim()) {
    lines.push(`- Vision Notes: "${params.visionText.trim()}"`);
  }
  return lines.join(String.fromCharCode(10));
}
