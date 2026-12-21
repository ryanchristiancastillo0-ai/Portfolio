import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";

import useDialogA11y from "./useDialogA11y";

const SWIPE_PX = 50;

// Full-size preview. Arrow keys and swipes move between screenshots, Escape or
// the close button leaves. Focus handling comes from useDialogA11y.
function Lightbox({ shots, start, onClose }) {
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const [i, setI] = useState(start);
  useDialogA11y(dialogRef, onClose);

  const go = (d) => setI((c) => (c + d + shots.length) % shots.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shot = shots[i];
  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot preview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[70] flex flex-col bg-black/85 p-4 sm:p-8"
      onClick={onClose}
    >
      <div className="flex justify-end">
        <button type="button" onClick={onClose} aria-label="Close preview" className={btn}>
          <LuX size={20} aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1);
        }}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full rounded-lg object-contain"
        />
        {shots.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              aria-label="Previous screenshot"
              className={`${btn} absolute left-0 top-1/2 -translate-y-1/2`}
            >
              <LuChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              aria-label="Next screenshot"
              className={`${btn} absolute right-0 top-1/2 -translate-y-1/2`}
            >
              <LuChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <p className="m-0 mt-4 text-center text-sm text-white/85" aria-live="polite">
        {shot.caption}
        <span className="ml-2 text-white/50">{i + 1} / {shots.length}</span>
      </p>
    </motion.div>
  );
}

// Consistent 2:1 frames, whole screenshot visible (no cropping), lazy loaded.
export default function ProjectGallery({ shots }) {
  const [open, setOpen] = useState(null);
  const odd = shots.length % 2 === 1 && shots.length > 1;

  return (
    <>
      <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-8 p-0 sm:grid-cols-2">
        {shots.map((s, i) => (
          <li
            key={s.src}
            className={i === shots.length - 1 && odd ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.75rem)]" : undefined}
          >
            <figure className="m-0">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-haspopup="dialog"
                aria-label={`Enlarge screenshot: ${s.caption}`}
                className="group block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[2/1] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </button>
              <figcaption className="mt-2.5 text-sm text-[var(--text-muted)]">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {createPortal(
        <AnimatePresence>
          {open !== null && <Lightbox key="lightbox" shots={shots} start={open} onClose={() => setOpen(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
