import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { LuArrowRight, LuArrowUpRight, LuGithub } from "react-icons/lu";

import TechBadges from "./TechBadges";
import useMotionPrefs from "./useMotionPrefs";
import { getProjectImages, hasUrl } from "../constant/projectUtils";

// The top-priority project: a wide panel with a revealing, gently parallaxed
// screenshot gallery on one side and the project story on the other.
export default function FeaturedProject({ project, onOpen }) {
  const { reduce, amp } = useMotionPrefs();
  const articleRef = useRef(null);
  const frameRef = useRef(null);
  const [active, setActive] = useState(0);
  const images = getProjectImages(project);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const drift = useTransform(smooth, [0, 1], [`${5 * amp}%`, `${-5 * amp}%`]);
  const shotScale = useTransform(smooth, [0, 0.5, 1], amp ? [1.14, 1.1, 1.14] : [1, 1, 1]);

  // Text rides the article's own progress at different rates: the title lifts a
  // little faster than the description, so they stay connected but separate.
  const { scrollYProgress: articleP } = useScroll({ target: articleRef, offset: ["start end", "end start"] });
  const textP = useSpring(articleP, { stiffness: 90, damping: 28, mass: 0.4 });
  const titleY = useTransform(textP, [0, 1], [`${14 * amp}px`, `${-14 * amp}px`]);
  const descY = useTransform(textP, [0, 1], [`${6 * amp}px`, `${-6 * amp}px`]);

  const list = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.article
      ref={articleRef}
      aria-labelledby="featured-title"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] lg:grid-cols-12"
    >
      {/* Gallery */}
      <div className="flex min-w-0 flex-col justify-center border-b border-[var(--border)] bg-[var(--bg-subtle)] lg:col-span-7 lg:border-b-0 lg:border-r">
        <motion.div
          ref={frameRef}
          variants={{
            hidden: { clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 100% 0 0)", opacity: reduce ? 0 : 1 },
            show: { clipPath: "inset(0 0% 0 0)", opacity: 1, transition: { duration: reduce ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] } },
          }}
          style={{ aspectRatio: `${project.cover.w} / ${project.cover.h}` }}
          className="relative w-full overflow-hidden"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={images[active]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.4 }}
              style={{ y: drift, scale: shotScale }}
              className="absolute inset-0"
            >
              <img
                src={images[active]}
                alt={project.screens[active]?.alt ?? project.alt}
                width={project.screens[active]?.w}
                height={project.screens[active]?.h}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="flex flex-col gap-3 p-4 sm:p-5">
          <p className="m-0 min-h-[2.5em] text-xs leading-relaxed text-[var(--text-muted)]" aria-live="polite">
            {project.screens[active]?.caption}
          </p>
          <ul className="m-0 flex list-none gap-2 overflow-x-auto p-0 pb-1">
            {images.map((src, i) => (
              <li key={src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show screenshot ${i + 1} of ${images.length}`}
                  aria-current={i === active}
                  className={`relative block aspect-video w-20 overflow-hidden rounded-md border transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:w-24 ${
                    i === active
                      ? "border-[var(--accent)] opacity-100"
                      : "border-[var(--border)] opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Story */}
      <motion.div variants={list} className="flex min-w-0 flex-col gap-5 p-6 sm:p-8 lg:col-span-5">
        <motion.div variants={item}>
          <motion.div style={{ y: titleY }}>
          <p className="m-0 mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            Featured · {project.kind}
          </p>
          <h3 id="featured-title" className="m-0 text-4xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
            {project.title}
          </h3>
          <p className="m-0 mt-3 text-xs leading-relaxed text-[var(--text-faint)]">{project.officialTitle}</p>
          </motion.div>
        </motion.div>

        <motion.div variants={item}>
          <motion.p style={{ y: descY }} className="m-0 text-[15px] leading-relaxed text-[var(--text-muted)]">
            {project.summary}
          </motion.p>
        </motion.div>

        <motion.ul variants={item} className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)] marker:text-[var(--accent)]">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </motion.ul>

        <motion.div variants={item}>
          <TechBadges tech={project.tech} />
        </motion.div>

        <motion.div variants={item} className="mt-1 flex flex-wrap items-center gap-3">
          <Link
            to={`/work/${project.slug}`}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] active:scale-95 px-5 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Read the case study
            <LuArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => onOpen?.(project)}
            aria-haspopup="dialog"
            className="inline-flex min-h-11 items-center rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            Quick look
          </button>
          {hasUrl(project.link) && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              Live demo <LuArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {hasUrl(project.source) && (
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <LuGithub size={14} aria-hidden="true" /> Source
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </motion.div>
      </motion.div>
    </motion.article>
  );
}
