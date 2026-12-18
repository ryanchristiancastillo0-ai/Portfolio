import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuChevronLeft,
  LuChevronRight,
  LuGithub,
  LuImageOff,
  LuX,
} from "react-icons/lu";

import TechBadges from "./TechBadges";
import { getProjectImages, hasUrl } from "../constant/projectUtils";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Locks page scroll while open, compensating for the scrollbar width so the
// page behind the dialog doesn't shift sideways.
function useBodyScrollLock(active) {
  useEffect(() => {
    if (!active) return;
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
    };
  }, [active]);
}

function ProjectDialog({ project, onClose }) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(() => new Set());

  const images = getProjectImages(project).filter((src) => !failed.has(src));
  const hasImages = images.length > 0;
  const isGallery = images.length > 1;
  const active = Math.min(index, Math.max(images.length - 1, 0));
  const titleId = "project-dialog-title";
  const descId = "project-dialog-desc";

  const go = (i) => setIndex(((i % images.length) + images.length) % images.length);

  // Initial focus on the close button; restore focus to the card on close.
  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (isGallery && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      go(active + (event.key === "ArrowRight" ? 1 : -1));
      return;
    }
    // Keep Tab inside the dialog.
    if (event.key === "Tab") {
      const nodes = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      onKeyDown={onKeyDown}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
        aria-hidden="true"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
        transition={transition}
        className="theme-scrollbar relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto rounded-t-2xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl sm:rounded-2xl"
      >
        {/* Gallery */}
        <div className="relative shrink-0 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <div className="relative aspect-video w-full overflow-hidden">
            {hasImages ? (
              images.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={i === active ? `${project.alt} (image ${i + 1} of ${images.length})` : ""}
                  aria-hidden={i !== active}
                  onError={() =>
                    setFailed((prev) => (prev.has(src) ? prev : new Set(prev).add(src)))
                  }
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 motion-reduce:transition-none ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))
            ) : (
              <div
                role="img"
                aria-label={`${project.title} — preview coming soon`}
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--text-faint)]"
              >
                <LuImageOff size={28} aria-hidden="true" />
                <span className="text-sm font-medium">Preview coming soon</span>
              </div>
            )}

            {isGallery && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => go(active - 1)}
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <LuChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => go(active + 1)}
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <LuChevronRight size={20} aria-hidden="true" />
                </button>
                <span
                  className="absolute bottom-3 right-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white"
                  aria-live="polite"
                >
                  {active + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <LuX size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Thumbnails */}
        {isGallery && (
          <div className="flex gap-2 overflow-x-auto px-6 pt-4 sm:px-8">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className={`relative aspect-video w-20 shrink-0 overflow-hidden rounded-md border transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  i === active
                    ? "border-[var(--accent)] opacity-100"
                    : "border-[var(--border)] opacity-60 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Details */}
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div>
            <p className="m-0 mb-1 text-xs font-medium uppercase tracking-wider text-[var(--text-faint)]">
              {project.tag}
            </p>
            <h2
              id={titleId}
              className="m-0 text-2xl font-semibold tracking-tight text-[var(--text)]"
            >
              {project.title}
            </h2>
          </div>

          <p id={descId} className="m-0 max-w-prose text-[15px] leading-relaxed text-[var(--text-muted)]">
            {project.summary}
          </p>

          {project.features?.length > 0 && (
            <div>
              <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text)]">
                Key features
              </h3>
              <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)] marker:text-[var(--accent)]">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {project.caseStudy && (
            <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-5">
              {project.caseStudy.problem && (
                <div>
                  <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text)]">The problem</h3>
                  <p className="m-0 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.caseStudy.problem}
                  </p>
                </div>
              )}
              {project.caseStudy.role && (
                <div>
                  <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text)]">My contribution</h3>
                  <p className="m-0 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.caseStudy.role.summary}
                  </p>
                </div>
              )}
              {project.caseStudy.challenges?.length > 0 && (
                <div>
                  <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text)]">Technical challenges</h3>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {project.caseStudy.challenges.slice(0, 2).map((c) => (
                      <li key={c.challenge} className="text-sm leading-relaxed text-[var(--text-muted)]">
                        <span className="font-medium text-[var(--text)]">{c.challenge}</span> {c.solution}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div>
            <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text)]">
              Built with
            </h3>
            <TechBadges tech={project.tech} />
          </div>

          {(project.slug || hasUrl(project.link) || hasUrl(project.source)) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.slug && (
                <Link
                  to={`/work/${project.slug}`}
                  onClick={onClose}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Read the full case study
                  <LuArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              )}
              {hasUrl(project.link) && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  Live demo
                  <LuArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {hasUrl(project.source) && (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <LuGithub size={15} aria-hidden="true" />
                  Source code
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useBodyScrollLock(Boolean(project));

  return createPortal(
    <AnimatePresence>
      {project && (
        <ProjectDialog key={project.title} project={project} onClose={onClose} />
      )}
    </AnimatePresence>,
    document.body
  );
}
