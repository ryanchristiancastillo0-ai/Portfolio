import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  LuArrowRight,
  LuChevronLeft,
  LuChevronRight,
  LuImageOff,
} from "react-icons/lu";

import TechBadges from "./TechBadges";
import useMotionPrefs from "./useMotionPrefs";
import { getProjectImages } from "../constant/projectUtils";

const AUTOPLAY_MS = 4000;

// `duplicate` marks the visual copy used for the seamless loop: it stays
// clickable for mouse users but is hidden from the tab order and screen readers.
export default function ProjectCard({ project, onOpen, duplicate = false, className = "" }) {
  const cardRef = useRef(null);
  const { amp } = useMotionPrefs();
  // Screenshot drifts against the page scroll inside its frame; the extra scale
  // keeps the frame filled at both extremes. Motion values only: no re-renders.
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const shotY = useTransform(smooth, [0, 1], [`${7 * amp}%`, `${-7 * amp}%`]);
  const shotScale = amp ? 1.16 : 1;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Sources that failed to load (404, typo'd path, etc.) — hidden from the slider.
  const [failed, setFailed] = useState(() => new Set());
  const isLarge = project.span === "large";
  const tabIndex = duplicate ? -1 : undefined;

  // `img` is an array — 1 image renders static, 2+ becomes a slider.
  // Empty strings and broken images are dropped; if none remain we render a
  // placeholder instead of the browser's broken-image + alt text.
  const images = getProjectImages(project).filter((src) => !failed.has(src));
  const hasImages = images.length > 0;
  const isSlider = images.length > 1;

  const markFailed = (src) =>
    setFailed((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));

  // Keep the active slide valid if an image drops out of the list.
  useEffect(() => {
    if (index >= images.length && images.length > 0) setIndex(0);
  }, [index, images.length]);

  const slideTo = (i) => setIndex(((i % images.length) + images.length) % images.length);

  // Infinite auto-advance to the left; pauses on hover/focus and for reduced
  // motion users.
  useEffect(() => {
    if (!isSlider || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setIndex((current) => (current + 1) % images.length),
      AUTOPLAY_MS
    );
    return () => clearInterval(id);
  }, [isSlider, paused, images.length]);

  return (
    <motion.article
      ref={cardRef}
      aria-hidden={duplicate || undefined}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={`group relative block shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_16px_36px_-18px_var(--shadow)] has-[.card-open:focus-visible]:outline has-[.card-open:focus-visible]:outline-2 has-[.card-open:focus-visible]:outline-[var(--accent)] ${
        isLarge ? "w-[380px] md:w-[440px]" : "w-[300px] md:w-[340px]"
      } ${className}`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--bg-subtle)]">
        {!hasImages && (
          <div
            role="img"
            aria-label={`${project.title} — preview coming soon`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,var(--accent-soft),transparent_60%)] text-[var(--text-faint)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              <LuImageOff size={22} aria-hidden="true" />
            </div>
            <span className="text-xs font-medium tracking-wide">
              Preview coming soon
            </span>
          </div>
        )}

        <motion.div style={{ y: shotY, scale: shotScale }} className="absolute inset-0">
        {images.map((src, i) => {
          const isActive = i === index;
          return (
            <div
              key={`${src}-${i}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-500 ease-out motion-reduce:transition-none ${
                isActive ? "z-[1] opacity-100" : "z-0 opacity-0"
              }`}
              style={{ transform: `translateX(${(i - index) * 100}%)` }}
            >
              <img
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transition-none"
                alt={isActive ? project.alt : ""}
                src={src}
                loading="lazy"
                onError={() => markFailed(src)}
              />
            </div>
          );
        })}
        </motion.div>

        {isSlider && (
          <>
            <span className="absolute right-3 top-3 z-20 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
              {index + 1} / {images.length}
            </span>

            <button
              type="button"
              tabIndex={tabIndex}
              aria-label="Previous image"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                slideTo(index - 1);
              }}
              className="absolute left-3 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <LuChevronLeft size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              tabIndex={tabIndex}
              aria-label="Next image"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                slideTo(index + 1);
              }}
              className="absolute right-3 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <LuChevronRight size={16} aria-hidden="true" />
            </button>

            <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  tabIndex={tabIndex}
                  aria-label={`Go to image ${i + 1}`}
                  aria-current={i === index}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-5 bg-white"
                      : "w-1.5 bg-white/60 hover:bg-white/90"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="mb-1 text-xs font-medium text-[var(--text-faint)]">
            {project.tag}
          </p>
          <h3 className="m-0 text-lg font-semibold text-[var(--text)]">
            {/* The ::after overlay stretches this button across the whole card,
                so a click anywhere opens the details popup. Slider controls sit
                above it (z-20) and keep working on their own. */}
            <button
              type="button"
              tabIndex={tabIndex}
              onClick={() => onOpen?.(project)}
              aria-haspopup="dialog"
              className="card-open m-0 cursor-pointer border-0 bg-transparent p-0 text-left font-[inherit] text-inherit outline-none after:absolute after:inset-0 after:z-10 after:content-['']"
            >
              {project.title}
              <span className="sr-only"> — view project details</span>
            </button>
          </h3>
        </div>

        <TechBadges tech={project.tech} />

        <span
          className="mt-1 flex items-center gap-1 text-sm font-medium text-[var(--accent)]"
          aria-hidden="true"
        >
          View details
          <LuArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </span>
      </div>
    </motion.article>
  );
}