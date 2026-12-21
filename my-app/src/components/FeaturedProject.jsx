import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { LuArrowRight, LuArrowUpRight, LuGithub } from "react-icons/lu";

import TechBadges from "./TechBadges";
import useMotionPrefs from "./useMotionPrefs";
import { hasUrl } from "../constant/projectUtils";

// The top-priority project: one wide panel with a gently parallaxed screenshot
// on one side and name, classification, description and actions on the other.
export default function FeaturedProject({ project }) {
  const { reduce, amp } = useMotionPrefs();
  const frameRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const drift = useTransform(smooth, [0, 1], [`${1 * amp}%`, `${-1 * amp}%`]);

  const href = `/work/${project.slug}`;
  const action =
    "inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]";

  return (
    <motion.article
      aria-labelledby="featured-title"
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduce ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] lg:grid-cols-12"
    >
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="block min-w-0 border-b border-[var(--border)] bg-[var(--bg-subtle)] lg:col-span-7 lg:flex lg:items-center lg:border-b-0 lg:border-r"
      >
        <div
          ref={frameRef}
          style={{ aspectRatio: `${project.cover.w} / ${project.cover.h}` }}
          className="relative w-full overflow-hidden"
        >
          <motion.img
            src={project.cover.src}
            alt=""
            width={project.cover.w}
            height={project.cover.h}
            decoding="async"
            style={{ y: drift, scale: amp ? 1.02 : 1 }}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>

      <div className="flex min-w-0 flex-col justify-center gap-5 p-6 sm:p-8 lg:col-span-5">
        <div>
          <p className="m-0 mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            Featured · {project.classification}
          </p>
          <h3 id="featured-title" className="m-0 text-4xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">
            {project.title}
          </h3>
        </div>

        <p className="m-0 text-[15px] leading-relaxed text-[var(--text-muted)]">{project.blurb}</p>

        <TechBadges tech={project.cardTech} />

        <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            to={href}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition-shadow hover:shadow-md active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View Project
            <span className="sr-only">: {project.title}</span>
            <LuArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
          {hasUrl(project.link) && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={action}>
              Live Demo <LuArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {hasUrl(project.source) && (
            <a href={project.source} target="_blank" rel="noopener noreferrer" className={action}>
              <LuGithub size={14} aria-hidden="true" /> GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
