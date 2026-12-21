import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuGithub } from "react-icons/lu";

import { TopNavBar, SiteFooter, Reveal, TechBadges } from "../components/index";
import ParallaxImage from "../components/ParallaxImage";
import ProjectGallery from "../components/ProjectGallery";
import { PROJECTS, getProject } from "../constant/projects";
import { hasUrl } from "../constant/projectUtils";

const linkFocus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

const Prose = ({ children }) => (
  <p className="m-0 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">{children}</p>
);

const Bullets = ({ items }) => (
  <ul className="m-0 flex max-w-2xl list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-[var(--text-muted)] marker:text-[var(--accent)]">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

function Block({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-[var(--border)] py-10 md:py-12">
      <Reveal y={20}>
        <h2 id={`${id}-h`} className="m-0 mb-5 text-2xl font-semibold tracking-tight text-[var(--text)]">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

function BackLink({ className = "" }) {
  return (
    <Link
      to="/#work"
      className={`inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] ${linkFocus} ${className}`}
    >
      <LuArrowLeft size={15} aria-hidden="true" /> Back to Projects
    </Link>
  );
}

function Shell({ children }) {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] font-sans text-[var(--text)]">
      <TopNavBar />
      <main className="mx-auto w-full max-w-[1200px] px-6 pb-20 pt-28 md:px-10">{children}</main>
      <SiteFooter />
    </div>
  );
}

function NotFound() {
  return (
    <Shell>
      <h1 className="m-0 text-4xl font-semibold tracking-tight md:text-5xl">Project not found.</h1>
      <BackLink className="mt-8" />
    </Shell>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  const reduce = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    if (project) document.title = `${project.title} · Ryan Christian Castillo`;
  }, [project]);

  if (!project) return <NotFound />;

  const next = PROJECTS[(PROJECTS.findIndex((p) => p.slug === slug) + 1) % PROJECTS.length];
  const { contribution } = project;
  const rise = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <Shell>
      <article>
        <header>
          <motion.div {...rise(0)}>
            <BackLink />
          </motion.div>

          <motion.p {...rise(0.04)} className="m-0 mb-3 mt-6 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-faint)]">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.brand.color }} aria-hidden="true" />
            {project.classification} · {project.category}
          </motion.p>
          <motion.h1 {...rise(0.08)} className="m-0 text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] md:text-7xl">
            {project.title}
          </motion.h1>
          <motion.p {...rise(0.12)} className="m-0 mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
            {project.blurb}
          </motion.p>

          <motion.div {...rise(0.16)} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <TechBadges tech={project.headerTech} />
            <div className="flex flex-wrap items-center gap-3">
              {hasUrl(project.link) && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 ${linkFocus}`}
                >
                  Live Demo <LuArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {hasUrl(project.source) && (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] ${linkFocus}`}
                >
                  <LuGithub size={15} aria-hidden="true" /> GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </motion.div>
        </header>

        <motion.div {...rise(0.2)} className="mt-10">
          <ParallaxImage
            src={project.cover.src}
            alt={project.screens[0].alt}
            w={project.cover.w}
            h={project.cover.h}
            priority
            travel={0}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
          />
        </motion.div>

        <div className="mt-12">
          <Block id="overview" title="Project Overview">
            <Prose>{project.overview}</Prose>
            <div className="mt-5">
              <Bullets items={project.features} />
            </div>
          </Block>

          <Block id="contribution" title="My Contribution">
            {contribution.points.length > 0 ? <Bullets items={contribution.points} /> : <Prose>{contribution.note}</Prose>}
          </Block>

          <Block id="gallery" title="Project Gallery">
            <ProjectGallery shots={project.gallery} />
          </Block>

          <Block id="highlights" title="Development Highlights">
            <Prose>{project.highlights}</Prose>
          </Block>
        </div>

        <nav aria-label="Project navigation" className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
          <BackLink />
          <Link
            to={`/work/${next.slug}`}
            className={`group inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] ${linkFocus}`}
          >
            Next Project: {next.title}
            <LuArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </nav>
      </article>
    </Shell>
  );
}
