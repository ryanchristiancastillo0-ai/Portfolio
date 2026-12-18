import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuGithub } from "react-icons/lu";

import {
  TopNavBar,
  SiteFooter,
  Reveal,
  TechBadges,
} from "../components/index";
import FlowDiagram from "../components/FlowDiagram";
import ParallaxImage from "../components/ParallaxImage";
import { PROJECTS, getProject } from "../constant/projects";

// Screenshots narrower than this are shown near native size instead of being
// stretched (and are not parallax-cropped), so small images stay crisp.
const LOW_RES = 1200;
const capWidth = (w) => (w < LOW_RES ? { maxWidth: `${Math.round(w * 1.4)}px` } : undefined);

const Label = ({ children, className = "" }) => (
  <p className={`m-0 mb-2 text-xs font-medium uppercase tracking-wider text-[var(--text-faint)] ${className}`}>
    {children}
  </p>
);

const Prose = ({ children }) => (
  <p className="m-0 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">{children}</p>
);

const Bullets = ({ items }) => (
  <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-[var(--text-muted)] marker:text-[var(--accent)]">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

function Block({ id, n, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-[var(--border)] py-10 md:py-12">
      <Reveal y={20}>
        <Label>{String(n).padStart(2, "0")}</Label>
        <h2 id={`${id}-h`} className="m-0 mb-6 text-2xl font-semibold tracking-tight text-[var(--text)] md:text-3xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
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
      <Label>404</Label>
      <h1 className="m-0 text-4xl font-semibold tracking-tight md:text-5xl">Project not found.</h1>
      <Link to="/#work" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
        <LuArrowLeft size={16} aria-hidden="true" /> Back to selected work
      </Link>
    </Shell>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  const reduce = useReducedMotion();
  const articleRef = useRef(null);
  const [active, setActive] = useState("overview");

  const { scrollYProgress } = useScroll({ target: articleRef, offset: ["start 30%", "end 70%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  const cs = project?.caseStudy;
  const sections = useMemo(() => {
    if (!cs) return [];
    return [
      { id: "overview", title: "Project overview" },
      { id: "problem", title: "Problem statement" },
      { id: "users", title: "Target users" },
      { id: "solution", title: "Proposed solution" },
      cs.role && { id: "role", title: "My role and contributions" },
      { id: "features", title: "Core features" },
      { id: "stack", title: "Technology stack" },
      { id: "architecture", title: "System architecture" },
      cs.process?.length > 0 && { id: "process", title: "Development process" },
      cs.challenges?.length > 0 && { id: "challenges", title: "Challenges and solutions" },
      { id: "gallery", title: "Application gallery" },
      cs.testing?.length > 0 && { id: "testing", title: "Testing and validation" },
      { id: "outcomes", title: "Outcomes and lessons" },
    ].filter(Boolean);
  }, [cs]);
  const num = (id) => sections.findIndex((s) => s.id === id) + 1;

  // Open every case study at its top, and keep the contents highlight in sync.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} case study · Ryan Christian Castillo`;
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [project, sections]);

  if (!project) return <NotFound />;

  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const rise = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <Shell>
      <article ref={articleRef}>
        <header>
          <motion.div {...rise(0)}>
            <Link to="/#work" className="inline-flex items-center gap-2 rounded text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
              <LuArrowLeft size={15} aria-hidden="true" /> Selected work
            </Link>
          </motion.div>

          <motion.p {...rise(0.05)} className="m-0 mb-3 mt-8 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-faint)]">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.brand.color }} aria-hidden="true" />
            {project.tag}
          </motion.p>
          <motion.h1 {...rise(0.1)} className="m-0 text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] md:text-7xl">
            {project.title}
          </motion.h1>
          {project.officialTitle && (
            <motion.p {...rise(0.15)} className="m-0 mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-faint)]">
              {project.officialTitle}
            </motion.p>
          )}
          <motion.p {...rise(0.2)} className="m-0 mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)] md:text-xl">
            {project.tagline}
          </motion.p>

          <motion.div {...rise(0.25)} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <TechBadges tech={project.tech} />
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                Live demo <LuArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {project.source && (
              <a href={project.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                <LuGithub size={15} aria-hidden="true" /> Source code
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </motion.div>
        </header>

        <motion.div {...rise(0.3)} className="mt-10" style={capWidth(project.cover.w)}>
          <ParallaxImage
            src={project.cover.src}
            alt={project.screens[0].alt}
            w={project.cover.w}
            h={project.cover.h}
            priority
            travel={project.cover.w < LOW_RES ? 0 : 3}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]"
          />
        </motion.div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Contents with scroll progress */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Case study contents" className="sticky top-28 flex gap-4">
              <div className="relative w-px shrink-0 bg-[var(--border)]" aria-hidden="true">
                <motion.span className="absolute inset-x-0 top-0 h-full origin-top bg-[var(--accent)]" style={{ scaleY: reduce ? 1 : progress }} />
              </div>
              <ol className="m-0 list-none space-y-2.5 p-0">
                {sections.map((s, idx) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={active === s.id ? "location" : undefined}
                      className={`flex gap-2.5 rounded text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${active === s.id ? "font-medium text-[var(--accent)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"}`}
                    >
                      <span className="pt-0.5 text-xs tabular-nums">{String(idx + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-9">
            <Block id="overview" n={num("overview")} title="Project overview">
              <Prose>{cs.overview}</Prose>
              <p className="m-0 mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">{project.summary}</p>
            </Block>

            <Block id="problem" n={num("problem")} title="Problem statement">
              <Prose>{cs.problem}</Prose>
            </Block>

            <Block id="users" n={num("users")} title="Target users">
              <Bullets items={cs.users} />
            </Block>

            <Block id="solution" n={num("solution")} title="Proposed solution">
              <Prose>{cs.solution}</Prose>
            </Block>

            {cs.role && (
              <Block id="role" n={num("role")} title="My role and contributions">
                <Prose>{cs.role.summary}</Prose>
                {cs.role.points?.length > 0 && <div className="mt-5"><Bullets items={cs.role.points} /></div>}
              </Block>
            )}

            <Block id="features" n={num("features")} title="Core features">
              <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
                {cs.features.map((f) => (
                  <li key={f.title} className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                    <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text)]">{f.title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">{f.body}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="stack" n={num("stack")} title="Technology stack">
              <dl className="m-0 grid gap-4 sm:grid-cols-2">
                {cs.stack.map((g) => (
                  <div key={g.group} className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                    <dt className="mb-3 text-sm font-semibold text-[var(--text)]">{g.group}</dt>
                    <dd className="m-0">
                      <TechBadges tech={g.items} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block id="architecture" n={num("architecture")} title="System architecture">
              <Prose>{cs.architecture.intro}</Prose>
              <div className="mt-8">
                <FlowDiagram steps={cs.architecture.steps} />
              </div>
              {cs.formulas && (
                <dl className="m-0 mt-10 grid gap-4 sm:grid-cols-2">
                  {cs.formulas.map((f) => (
                    <div key={f.name} className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
                      <dt><Label className="!mb-3">{f.name}</Label></dt>
                      <dd className="m-0 font-mono text-sm text-[var(--accent)]">{f.expr}</dd>
                      {f.hint && <dd className="m-0 mt-3 text-xs leading-relaxed text-[var(--text-muted)]">{f.hint}</dd>}
                    </div>
                  ))}
                </dl>
              )}
            </Block>

            {cs.process?.length > 0 && (
              <Block id="process" n={num("process")} title="Development process">
                <ol className="m-0 list-none space-y-6 p-0">
                  {cs.process.map((s, idx) => (
                    <li key={s.title} className="grid gap-1 sm:grid-cols-[2.5rem_1fr]">
                      <span className="pt-0.5 text-xs font-medium tabular-nums text-[var(--accent)]">{String(idx + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="m-0 mb-1.5 text-lg font-semibold text-[var(--text)]">{s.title}</h3>
                        <p className="m-0 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Block>
            )}

            {cs.challenges?.length > 0 && (
              <Block id="challenges" n={num("challenges")} title="Challenges and solutions">
                <ul className="m-0 list-none space-y-4 p-0">
                  {cs.challenges.map((c) => (
                    <li key={c.challenge} className="grid gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 md:grid-cols-2 md:gap-8 md:p-6">
                      <div>
                        <Label>Challenge</Label>
                        <p className="m-0 text-base font-medium leading-snug text-[var(--text)]">{c.challenge}</p>
                      </div>
                      <div>
                        <Label className="!text-[var(--accent)]">Solution</Label>
                        <p className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">{c.solution}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            <Block id="gallery" n={num("gallery")} title="Application gallery">
              {project.screensNote && (
                <p className="m-0 mb-6 max-w-2xl rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.screensNote}
                </p>
              )}
              <div className="space-y-10">
                {project.screens.map((s) => (
                  <figure key={s.src} className="m-0" style={capWidth(s.w)}>
                    <ParallaxImage
                      src={s.src}
                      alt={s.alt}
                      w={s.w}
                      h={s.h}
                      travel={s.w < LOW_RES ? 0 : 4}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]"
                    />
                    <figcaption className="mt-3 text-sm text-[var(--text-muted)]">{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>

            {cs.testing?.length > 0 && (
              <Block id="testing" n={num("testing")} title="Testing and validation">
                <Bullets items={cs.testing} />
              </Block>
            )}

            <Block id="outcomes" n={num("outcomes")} title="Outcomes and lessons learned">
              <Bullets items={cs.outcomes} />
              {cs.lessons?.length > 0 && (
                <>
                  <Label className="mt-8">Lessons learned</Label>
                  <Bullets items={cs.lessons} />
                </>
              )}
              {cs.note && <p className="m-0 mt-8 text-xs text-[var(--text-faint)]">{cs.note}</p>}
            </Block>
          </div>
        </div>

        {/* Next project */}
        <aside aria-label="Next project" className="mt-8 border-t border-[var(--border)] pt-10">
          <Link
            to={`/work/${next.slug}`}
            className="group grid items-center gap-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_16px_36px_-18px_var(--shadow)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:grid-cols-12 md:p-6"
          >
            <div className="md:col-span-7">
              <Label>Next project</Label>
              <p className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-5xl">{next.title}</p>
              <p className="m-0 mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">{next.tagline}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)]">
                View case study
                <LuArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-[var(--border)] md:col-span-5">
              <img
                src={next.cover.src}
                alt=""
                width={next.cover.w}
                height={next.cover.h}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>
          </Link>
        </aside>
      </article>
    </Shell>
  );
}
