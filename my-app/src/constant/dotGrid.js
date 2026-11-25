// ---------------------------------------------------------------------------
// Hero dot-grid background — every tunable value lives here. The renderer in
// components/DotGridBackground.jsx reads this object and nothing else, so the
// look can be adjusted without touching the animation code.
// ---------------------------------------------------------------------------

export const DOT_GRID_CONFIG = {
  // Grid density (px between dot centres, CSS pixels)
  spacing: 28,
  mobileSpacing: 36,
  mobileBreakpoint: 768,

  // Dot appearance
  dotRadius: 1.1,
  // Multiplies the --text-faint token. Dark mode needs a touch more because
  // the token sits closer to the background there.
  baseOpacity: { light: 0.5, dark: 0.6 },

  // Theme tokens the colours are derived from (read from CSS custom properties)
  colors: { base: "--text-faint", accent: "--accent" },

  // Slow ambient "breathing" — modulates brightness and size, never position
  ambient: {
    speed: 0.22, // radians per second of the interference field
    amplitude: 0.5, // 0 = flat grid, 1 = dots fade fully at the troughs
    scale: 0.0042, // spatial frequency; lower = broader, calmer waves
  },

  // Cursor interaction (desktop / fine pointers only)
  interaction: {
    radius: 170, // px of influence around the cursor
    maxDisplacement: 6, // px dots are nudged away from the cursor
    accentOpacity: { light: 0.75, dark: 0.85 }, // peak --accent alpha
    glow: 0.9, // extra dot radius at full illumination (0.9 = +90%)
    followEase: 9, // how quickly the light follows the cursor
    settleEase: 6, // how quickly dots light up / return to rest
    fadeEase: 4, // how quickly the effect fades in/out when the cursor enters/leaves
  },

  // Composition — keeps the hero copy readable
  falloff: {
    fadeStart: 0.45, // fraction of canvas height where the bottom fade begins
    contentHalfWidth: 600, // half of the 1200px content column
    contentDim: 0.45, // how much dots are dimmed behind the content column
  },

  // Rendering budget
  quality: {
    maxDpr: 1.75,
    mobileMaxDpr: 1.5,
    mobileFps: 30,
    maxDots: 5000,
    // Average draw cost (ms) above which the grid is coarsened, up to
    // maxDegradeSteps times.
    slowFrameMs: 6,
    maxDegradeSteps: 2,
  },
};
