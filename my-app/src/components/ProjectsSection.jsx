import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { Reveal, ProjectCard, ProjectModal } from "./index";
import FeaturedProject from "./FeaturedProject";
import { PROJECTS } from "../constant/projects";

// VITALIS leads; the freelance projects follow in the original scrolling strip.
const [FEATURED, ...MORE] = PROJECTS;

const SPEED = 40; // auto-scroll speed, pixels per second
const INTERACTION_PAUSE_MS = 1200; // let the user finish a manual scroll

export default function ProjectsSection() {
  const scrollerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const isPausedRef = useRef(false);
  const resumeAtRef = useRef(0);

  // Keep the animation loop in sync with hover / focus / touch state without
  // restarting it on every change.
  useEffect(() => {
    isPausedRef.current = isPaused || selected !== null;
  }, [isPaused, selected]);

  // Only animate while the strip is on screen.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance the real scroll position, so the wheel, the scrollbar and the
  // arrows all stay in sync with the same track. The list is duplicated, which
  // keeps the wrap from the end back to the start invisible.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !isVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    let last = performance.now();

    const tick = (now) => {
      const delta = Math.min(now - last, 64); // avoid a jump after tab switches
      last = now;

      if (!isPausedRef.current && now >= resumeAtRef.current) {
        const half = el.scrollWidth / 2;
        if (half > el.clientWidth) {
          el.scrollLeft += (SPEED * delta) / 1000;
          if (el.scrollLeft >= half) el.scrollLeft -= half;
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isVisible]);

  const step = () => {
    const el = scrollerRef.current;
    if (!el) return 360;
    const [first, second] = el.children;
    if (first && second) {
      return Math.round(second.offsetLeft - first.offsetLeft);
    }
    return first ? Math.round(first.getBoundingClientRect().width) : 360;
  };

  const nudge = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;

    resumeAtRef.current = performance.now() + INTERACTION_PAUSE_MS;

    // Hop across the duplicated half before animating: both halves are
    // identical, so the hop is invisible and the smooth scroll stays short.
    const half = el.scrollWidth / 2;
    const max = el.scrollWidth - el.clientWidth;
    if (half > el.clientWidth) {
      if (direction < 0 && el.scrollLeft <= 2) el.scrollLeft += half;
      if (direction > 0 && el.scrollLeft >= max - 2) el.scrollLeft -= half;
    }

    el.scrollBy({ left: direction * step(), behavior: "smooth" });
  };

  return (
    <section id="work" className="mt-28 border-t border-[var(--border)] pt-16">
      <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
          Selected work
        </h2>
        <p className="max-w-md text-sm text-[var(--text-muted)]">
          VITALIS is my primary academic capstone. The others are freelance
          projects. Open any of them for screenshots, details and a full case
          study.
        </p>
      </Reveal>

      <FeaturedProject project={FEATURED} onOpen={setSelected} />

      <Reveal className="mb-5 mt-14 flex items-baseline justify-between gap-4">
        <h3 className="m-0 text-xl font-semibold tracking-tight text-[var(--text)]">
          Freelance projects
        </h3>
        <p className="m-0 hidden text-xs text-[var(--text-faint)] sm:block">
          Hover to pause the strip, or use the arrows.
        </p>
      </Reveal>

      <div
        ref={scrollerRef}
        role="region"
        aria-label="Selected projects"
        tabIndex={0}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => {
          resumeAtRef.current = performance.now() + INTERACTION_PAUSE_MS;
          setIsPaused(false);
        }}
        className="theme-scrollbar -mx-6 flex gap-5 overflow-x-auto overscroll-x-contain px-6 pb-4 pt-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:-mx-10 md:px-10"
      >
        {MORE.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={setSelected} />
        ))}

        {/* Duplicate half powers the seamless loop. It stays clickable (it is
            often what's on screen) but is hidden from assistive tech and the
            tab order because the originals are already reachable. */}
        {MORE.map((project) => (
          <ProjectCard
            key={`duplicate-${project.title}`}
            project={project}
            onOpen={setSelected}
            duplicate
          />
        ))}
      </div>

      {/* Oblong prev/next control */}
      <div
        className="mx-auto mt-6 flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous project"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          <LuChevronLeft size={18} aria-hidden="true" />
        </button>
        <span className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Next project"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          <LuChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
