import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuChevronLeft,
  LuChevronRight,
  LuGithub,
  LuImageOff,
} from "react-icons/lu";

import { SKILL_ICONS } from "../constant/skill-Icon";

const AUTOPLAY_MS = 4000;

export default function ProjectCard({ project, className = "" }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Sources that failed to load (404, typo'd path, etc.) — hidden from the slider.
  const [failed, setFailed] = useState(() => new Set());
  const isLarge = project.span === "large";
  // The button is always visible; it stays inactive until a GitHub URL is set.
  const hasSource =
    typeof project.source === "string" && project.source.trim() !== "";

  // `img` is an array — 1 image renders static, 2+ becomes a slider.
  // Empty strings and broken images are dropped; if none remain we render a
  // placeholder instead of the browser's broken-image + alt text.
  const images = (Array.isArray(project.img) ? project.img : [project.img])
    .filter((src) => typeof src === "string" && src.trim() !== "")
    .filter((src) => !failed.has(src));
  const hasImages = images.length > 0;
  const isSlider = images.length > 1;

  const markFailed = (src) =>
    setFailed((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));

  // Keep the active slide valid if an image drops out of the list.
  useEffect(() => {
    if (index >= images.length && images.length > 0) setIndex(0);
  }, [index, images.length]);

  const slideTo = (i) => setIndex(((i % images.length) + images.length) % images.length);

  // The whole card is a link to the live project, so the source button has to
  // stop the click from bubbling and open GitHub in a new tab instead.
  const openSource = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!hasSource) return;
    window.open(project.source, "_blank", "noopener,noreferrer");
  };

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
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.title} (opens in a new tab)`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={`group relative block shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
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

        {isSlider && (
          <>
            <span className="absolute right-3 top-3 z-20 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
              {index + 1} / {images.length}
            </span>

            <button
              type="button"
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
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-medium text-[var(--text-faint)]">
              {project.tag}
            </p>
            <h3 className="m-0 text-lg font-semibold text-[var(--text)]">
              {project.title}
            </h3>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            <LuArrowUpRight size={16} aria-hidden="true" />
          </div>
        </div>

        {/* Tech stack used to build this project */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((label) => {
            const iconData = SKILL_ICONS[label];
            return (
              <span
                key={label}
                className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
              >
                {iconData && (
                  <iconData.Icon
                    size={12}
                    style={{ color: iconData.color }}
                    aria-hidden="true"
                  />
                )}
                {label}
              </span>
            );
          })}
        </div>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-1 text-sm font-medium text-[var(--accent)]">
            View project
            <LuArrowUpRight size={14} aria-hidden="true" />
          </span>

          <button
            type="button"
            onClick={openSource}
            aria-disabled={!hasSource}
            aria-label={
              hasSource
                ? `View source code for ${project.title} on GitHub (opens in a new tab)`
                : `Source code for ${project.title} — add the GitHub URL in projects.js`
            }
            title={
              hasSource
                ? "View source code on GitHub"
                : "Add the GitHub repo URL in projects.js to enable this"
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
              hasSource
                ? "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                : "cursor-not-allowed border-[var(--border)] text-[var(--text-faint)] opacity-60"
            }`}
          >
            <LuGithub size={14} aria-hidden="true" />
            View source code
          </button>
        </div>
      </div>
    </motion.a>
  );
}