import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const QUERY = "(max-width: 767px), (pointer: coarse)";

function subscribe(cb) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

// One place that decides how much scroll-driven motion a visitor gets.
//   reduce  — prefers-reduced-motion: no parallax, no travel, fades only
//   mobile  — small or touch screens: parallax at half strength, no extra layers
//   amp     — multiplier for every parallax distance (0, 0.5 or 1)
export default function useMotionPrefs() {
  const reduce = Boolean(useReducedMotion());
  const mobile = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { reduce, mobile, amp: reduce ? 0 : mobile ? 0.5 : 1 };
}
