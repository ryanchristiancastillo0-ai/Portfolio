// ---------------------------------------------------------------------------
// Profile card motion system — every tunable value for
// components/ProfileTiltCard.jsx lives here.
// ---------------------------------------------------------------------------

const EASE_OUT = [0.22, 1, 0.36, 1]; // same curve the rest of the site uses

export const PROFILE_CARD_MOTION = {
  // Pointer interaction (fine pointers only)
  tilt: {
    perspective: 1100, // px
    maxRotate: 4, // degrees on each axis
    hoverScale: 1.015,
  },

  // Layered depth while hovering
  parallax: {
    image: 3, // px the photo shifts toward the pointer
    imageScale: 1.03, // photo zoom on hover (also covers the parallax shift)
  },

  // Cursor spotlight inside the card
  spotlight: {
    radius: 240, // px
    // Peak opacity of the light layer per theme
    opacity: { light: 0.14, dark: 0.16 },
  },

  // Pointer-following border highlight
  border: {
    radius: 200, // px
    opacity: { light: 0.5, dark: 0.6 },
  },

  // Springs
  springs: {
    tilt: { stiffness: 220, damping: 26, mass: 0.8 }, // rotation / scale / parallax
    light: { stiffness: 260, damping: 30, mass: 0.7 }, // spotlight follows a bit tighter
  },

  // Entrance sequence (plays once when the card first enters the viewport)
  entrance: {
    duration: 0.7,
    childDuration: 0.5,
    stagger: 0.08,
    delayChildren: 0.12,
    distance: 16, // px
    scale: 0.985,
    imageScale: 1.04, // photo settles from a slight zoom
    ease: EASE_OUT,
  },
};
