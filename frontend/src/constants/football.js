export const DEFAULT_ROUTES = [
  "ANGLE",
  "CORNER",
  "CROSS",
  "FLAT",
  "GO",
  "HITCH",
  "IN",
  "OUT",
  "POST",
  "SCREEN",
  "SLANT",
  "WHEEL",
];

export const ROUTE_REFERENCE_STATS = [
  { route: "SCREEN", depth: "Quick", n: 1130, mean: 6.52, median: 6.40, rare: false },
  { route: "FLAT", depth: "Quick", n: 1019, mean: 4.49, median: 4.05, rare: false },
  { route: "ANGLE", depth: "Quick", n: 23, mean: 4.06, median: 3.44, rare: true },
  { route: "WHEEL", depth: "Deep", n: 55, mean: 3.68, median: 3.06, rare: true },
  { route: "CROSS", depth: "Mid", n: 4557, mean: 3.31, median: 2.80, rare: false },
  { route: "HITCH", depth: "Mid", n: 6120, mean: 3.06, median: 2.70, rare: false },
  { route: "OUT", depth: "Mid", n: 3623, mean: 3.02, median: 2.61, rare: false },
  { route: "POST", depth: "Deep", n: 3692, mean: 2.95, median: 2.59, rare: false },
  { route: "IN", depth: "Mid", n: 4101, mean: 2.93, median: 2.62, rare: false },
  { route: "CORNER", depth: "Deep", n: 2926, mean: 2.92, median: 2.51, rare: false },
  { route: "SLANT", depth: "Mid", n: 2641, mean: 2.78, median: 2.17, rare: false },
  { route: "GO", depth: "Deep", n: 7571, mean: 2.55, median: 1.93, rare: false },
];

export const BODY_FIELDS = [
  { key: "combine_height", label: "Height (in)", min: 60, max: 85, step: 0.1, placeholder: "73.0" },
  { key: "combine_weight", label: "Weight (lb)", min: 140, max: 270, step: 1, placeholder: "205" },
  { key: "hand_size", label: "Hand (in)", min: 6, max: 13, step: 0.125, placeholder: "9.5" },
  { key: "arm_length", label: "Arm (in)", min: 25, max: 40, step: 0.125, placeholder: "32.0" },
  { key: "wing_span", label: "Wingspan (in)", min: 60, max: 90, step: 0.125, placeholder: "77.0" },
];

export const DRILL_FIELDS = [
  { key: "forty", label: "40-Yd Dash (s)", min: 4.0, max: 5.5, step: 0.01, placeholder: "4.44" },
  { key: "ten_yd_split", label: "10-Yd Split (s)", min: 1.2, max: 2.5, step: 0.01, placeholder: "1.52" },
  { key: "vertical", label: "Vertical (in)", min: 20, max: 50, step: 0.5, placeholder: "36.5" },
  { key: "broad_jump", label: "Broad Jump (in)", min: 80, max: 150, step: 1, placeholder: "124" },
  { key: "three_cone", label: "3-Cone (s)", min: 6.0, max: 9.0, step: 0.01, placeholder: "6.88" },
  { key: "short_shuttle", label: "Shuttle (s)", min: 3.5, max: 5.5, step: 0.01, placeholder: "4.18" },
  { key: "bench_reps", label: "Bench Reps", min: 0, max: 45, step: 1, placeholder: "14" },
];

export const NGS_FIELDS = [
  { key: "ngs_athleticism_score", label: "NGS Athleticism", min: 0, max: 100, step: 1, placeholder: "82" },
  { key: "ngs_college_production_score", label: "NGS College Prod.", min: 0, max: 100, step: 1, placeholder: "78" },
  { key: "ngs_final_score", label: "NGS Overall", min: 0, max: 100, step: 1, placeholder: "80" },
];

export const ALL_COMBINE_KEYS = [
  ...BODY_FIELDS,
  ...DRILL_FIELDS,
  ...NGS_FIELDS,
].map((f) => f.key);

// Verified sample payloads from backend/api_specifications.md Section 4
export const SAMPLE_PRESETS = {
  complete: {
    label: "Complete + SLANT",
    expected: 2.9335,
    values: {
      combine_height: 73.0,
      combine_weight: 205.0,
      hand_size: 9.5,
      arm_length: 32.0,
      wing_span: 77.0,
      ten_yd_split: 1.52,
      forty: 4.44,
      vertical: 36.5,
      broad_jump: 124.0,
      three_cone: 6.88,
      short_shuttle: 4.18,
      bench_reps: 14.0,
      ngs_athleticism_score: 82.0,
      ngs_college_production_score: 78.0,
      ngs_final_score: 80.0,
      cushion: 5.5,
      route_ran: "SLANT",
    },
  },
  minimal: {
    label: "Context-Only + GO",
    expected: 2.3317,
    values: {
      cushion: 6.0,
      route_ran: "GO",
    },
  },
  partial: {
    label: "Partial + HITCH",
    expected: 3.0785,
    values: {
      combine_height: 71.0,
      combine_weight: 190.0,
      forty: 4.38,
      cushion: 7.5,
      route_ran: "HITCH",
    },
  },
};
