import { memo, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Slim self-assessed proficiency bar with the score on the right.
//
// The fill animates with transform: scaleX only, from a left origin. It uses
// the `hidden` / `show` variant labels of the nearest animating ancestor
// (SkillsSection), so it grows when the section enters view and whenever a new
// group mounts, and is memoised so unrelated re-renders never replay it.
// A missing rating renders nothing: no bar and no misleading score.
function RatingBar({ label, rating, max = 10, delay = 0.15 }) {
  const reduce = useReducedMotion();

  const variants = useMemo(
    () => ({
      hidden: { scaleX: 0 },
      show: {
        scaleX: 1,
        transition: { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] },
      },
    }),
    [reduce, delay],
  );

  if (rating == null) return null;
  const pct = Math.min(100, Math.max(0, (rating / max) * 100));

  return (
    <span className="flex items-center gap-3">
      <span
        role="meter"
        aria-label={`${label} proficiency, self-assessed`}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={rating}
        aria-valuetext={`${rating} out of ${max}`}
        className="block h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--border)]"
      >
        <motion.span
          variants={variants}
          style={{ width: `${pct}%`, originX: 0 }}
          className="block h-full rounded-full bg-[var(--accent)]"
        />
      </span>
      <span
        aria-hidden="true"
        className="min-w-[2.25rem] text-right text-xs font-medium tabular-nums text-[var(--text-muted)]"
      >
        {rating}/{max}
      </span>
    </span>
  );
}

export default memo(RatingBar);
