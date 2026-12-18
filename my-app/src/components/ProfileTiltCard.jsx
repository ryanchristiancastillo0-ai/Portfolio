import { useCallback, useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { BRAND } from "../constant/brand";
import { useTheme } from "../provider/ThemeContext";
import { PROFILE_CARD_MOTION as M } from "../constant/profileCardMotion";

// ---------------------------------------------------------------------------
// ProfileTiltCard — hero portrait card.
//
// Layer responsibilities (so transforms never fight each other):
//   wrapper  — entrance reveal + stable (untilted) pointer measurement
//   surface  — spring tilt + hover lift
//   clip     — the visible card: border, background, rounded clip
//   image    — reveal "settle", then hover parallax/zoom
//   overlays — spotlight + border light, pointer-events: none
//
// Pointer input only writes motion values, so moving the mouse never
// re-renders React. Tilt is limited to mouse/pen; touch gets the entrance only.
// ---------------------------------------------------------------------------

const { tilt: T, parallax: P, spotlight: S, border: B, springs, entrance: E } = M;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const isFinePointer = (e) => e.pointerType === "mouse" || e.pointerType === "pen";

function buildVariants(reduced) {
  if (reduced) {
    // Content stays immediately readable: a short fade, no movement/scale.
    return {
      card: { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } },
    };
  }
  return {
    card: {
      hidden: { opacity: 0, y: E.distance, scale: E.scale },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: E.duration,
          ease: E.ease,
          delayChildren: E.delayChildren,
          staggerChildren: E.stagger,
        },
      },
    },
    image: {
      hidden: { opacity: 0, scale: E.imageScale },
      visible: { opacity: 1, scale: 1, transition: { duration: E.duration, ease: E.ease } },
    },
  };
}

export default function ProfileTiltCard() {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const variants = buildVariants(reduced);

  const wrapRef = useRef(null);
  const rectRef = useRef(null);

  // Raw targets written by pointer events
  const px = useMotionValue(0); // -1..1, tilt + parallax (returns to 0 on leave)
  const py = useMotionValue(0);
  const lx = useMotionValue(50); // %, light position (stays put on leave so it fades in place)
  const ly = useMotionValue(50);
  const hoverRaw = useMotionValue(0); // 0..1

  // Smoothed values
  const sx = useSpring(px, springs.tilt);
  const sy = useSpring(py, springs.tilt);
  const hover = useSpring(hoverRaw, springs.tilt);
  const slx = useSpring(lx, springs.light);
  const sly = useSpring(ly, springs.light);

  // Same direction as the original card: the side under the cursor dips away.
  const rotateY = useTransform(sx, (v) => v * T.maxRotate);
  const rotateX = useTransform(sy, (v) => -v * T.maxRotate);
  const scale = useTransform(hover, (h) => 1 + (T.hoverScale - 1) * h);

  // Photo zoom and shift share the hover spring, so the zoom always covers
  // the shift and the card edge never shows.
  const imgX = useTransform(sx, (v) => v * P.image);
  const imgY = useTransform(sy, (v) => v * P.image);
  const imgScale = useTransform(hover, (h) => 1 + (P.imageScale - 1) * h);

  const spotBg = useMotionTemplate`radial-gradient(${S.radius}px circle at ${slx}% ${sly}%, var(--card-spot), transparent 70%)`;
  const borderBg = useMotionTemplate`radial-gradient(${B.radius}px circle at ${slx}% ${sly}%, var(--accent), transparent 70%)`;

  const invalidateRect = useCallback(() => {
    rectRef.current = null;
  }, []);

  useEffect(
    () => () => window.removeEventListener("scroll", invalidateRect),
    [invalidateRect]
  );

  const track = (e) => {
    if (!rectRef.current) rectRef.current = wrapRef.current.getBoundingClientRect();
    const r = rectRef.current;
    const nx = clamp01((e.clientX - r.left) / r.width);
    const ny = clamp01((e.clientY - r.top) / r.height);
    px.set(nx * 2 - 1);
    py.set(ny * 2 - 1);
    lx.set(nx * 100);
    ly.set(ny * 100);
  };

  const handleEnter = (e) => {
    if (reduced || !isFinePointer(e)) return;
    rectRef.current = null;
    // The hero parallax moves the card while scrolling — re-measure after.
    window.addEventListener("scroll", invalidateRect, { passive: true });
    hoverRaw.set(1);
    track(e);
  };

  const handleMove = (e) => {
    if (reduced || !isFinePointer(e)) return;
    if (hoverRaw.get() === 0) hoverRaw.set(1);
    track(e);
  };

  const handleLeave = () => {
    window.removeEventListener("scroll", invalidateRect);
    rectRef.current = null;
    hoverRaw.set(0);
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={wrapRef}
      variants={variants.card}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative w-full max-w-[380px]"
      style={{
        "--card-spot": "color-mix(in srgb, var(--accent) 30%, #ffffff)",
      }}
    >
      <motion.div
        className="relative aspect-square w-full"
        style={{ rotateX, rotateY, scale, transformPerspective: T.perspective }}
      >
        {/* Hover elevation — a second, deeper shadow faded in with opacity
            instead of animating box-shadow itself. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full shadow-[0_32px_64px_-24px_var(--shadow)]"
          style={{ opacity: hover }}
        />

        <div className="relative h-full w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_20px_50px_-15px_var(--shadow)]">
          <motion.div className="h-full w-full" variants={variants.image}>
            <motion.img
              className="h-full w-full object-cover object-[50%_22%]"
              style={{ x: imgX, y: imgY, scale: imgScale }}
              alt={`Portrait of ${BRAND}, a full-stack engineer, in a clean studio setting.`}
              src="/img/profile/profile.png"
            />
          </motion.div>

          {/* Spotlight — theme sets the ceiling, hover fades it in/out */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ opacity: S.opacity[theme] ?? S.opacity.light }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ opacity: hover, background: spotBg }}
            />
          </div>

        </div>

        {/* Edge lighting sits outside the clip so it lands exactly on the
            card's 1px border: a slightly stronger hairline on hover, plus a
            localized accent highlight that follows the pointer. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{ opacity: hover, boxShadow: "inset 0 0 0 1px var(--border-strong)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ opacity: B.opacity[theme] ?? B.opacity.light }}
        >
          <motion.div
            className="card-border-light absolute inset-0 rounded-full"
            style={{ opacity: hover, background: borderBg }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
