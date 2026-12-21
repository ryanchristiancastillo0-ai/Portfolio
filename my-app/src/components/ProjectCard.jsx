import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";

import TechBadges from "./TechBadges";
import useMotionPrefs from "./useMotionPrefs";
import { hasUrl } from "../constant/projectUtils";

// A freelance project card. Every card has the same structure, so the grid
// stays aligned: screenshot, classification, name, description, tech, actions.
export default function ProjectCard({ project, index = 0 }) {
  const { reduce } = useMotionPrefs();
  const href = `/work/${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0.2 : 0.5, delay: reduce ? 0 : (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_16px_36px_-18px_var(--shadow)]"
    >
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[2/1] w-full overflow-hidden bg-[var(--bg-subtle)]"
      >
        <img
          src={project.cover.src}
          alt=""
          width={project.cover.w}
          height={project.cover.h}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="m-0 mb-1 text-xs font-medium text-[var(--text-faint)]">{project.classification}</p>
          <h3 className="m-0 text-lg font-semibold text-[var(--text)]">{project.title}</h3>
        </div>

        <p className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">{project.blurb}</p>

        <TechBadges tech={project.cardTech} className="mt-auto pt-1" />

        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <Link
            to={href}
            className="group/link inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-semibold text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View Project
            <span className="sr-only">: {project.title}</span>
            <LuArrowRight size={14} aria-hidden="true" className="transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
          {hasUrl(project.link) && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 rounded text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              Live Demo <LuArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only">for {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
