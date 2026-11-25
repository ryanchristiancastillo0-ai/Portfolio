import { useEffect, useRef } from "react";

// Fallback theme transition for browsers without the View Transitions API.
// A single full-screen layer fades from the old background to the new theme —
// only opacity animates, so it stays cheap and smooth.
export default function ThemeTransition({ oldBg, duration = 420, onDone }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("animationend", onDone, { once: true });
    return () => el.removeEventListener("animationend", onDone);
  }, [onDone]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="theme-transition"
      style={{
        "--wash-old": oldBg,
        "--wash-duration": `${duration}ms`,
      }}
    />
  );
}
