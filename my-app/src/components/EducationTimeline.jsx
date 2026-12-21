import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuChevronDown } from "react-icons/lu";

import { EDUCATION } from "../constant/education";
import { Reveal } from "./index";

const EASE = [0.22, 1, 0.36, 1];

// Each row is a disclosure button. The panel drops down with a height + fade
// animation and its contents stagger in; reduced motion gets a plain fade.
export default function EducationTimeline() {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState(null);

  const panel = {
    hidden: { height: 0, opacity: 0 },
    show: {
      height: "auto",
      opacity: 1,
      transition: {
        height: { duration: reduce ? 0 : 0.4, ease: EASE },
        opacity: { duration: reduce ? 0.15 : 0.3, delay: reduce ? 0 : 0.05 },
        when: "beforeChildren",
        staggerChildren: reduce ? 0 : 0.07,
      },
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: { height: { duration: reduce ? 0 : 0.3, ease: EASE }, opacity: { duration: 0.15 } },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : -8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
  };

  return (
    <section id="education" className="mt-28 scroll-mt-24 border-t border-[var(--border)] pt-16">
      <Reveal className="mb-10">
        <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
          Education
        </h2>
      </Reveal>

      <ul className="m-0 list-none divide-y divide-[var(--border)] border-y border-[var(--border)] p-0">
        {EDUCATION.map((edu, i) => {
          const isOpen = openId === edu.title;
          const panelId = `edu-panel-${i}`;
          return (
            <li key={edu.title}>
              <Reveal delay={i * 0.08} y={16}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : edu.title)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-6 rounded-lg px-3 py-6 text-left transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                    <span>
                      <span className="block text-lg font-medium text-[var(--text)]">{edu.title}</span>
                      <span className="mt-1 block text-sm text-[var(--text-muted)]">{edu.org}</span>
                    </span>
                    <span className="text-sm tabular-nums text-[var(--text-faint)]">{edu.year}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-sm font-medium text-[var(--accent)] sm:inline">
                      {isOpen ? "Hide" : "Details"}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-contrast)]"
                    >
                      <LuChevronDown size={20} />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-label={`${edu.title} details`}
                      variants={panel}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      className="overflow-hidden"
                    >
                      <div className="mx-3 mb-5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 md:p-6">
                        {edu.description && (
                          <motion.p variants={item} className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">
                            {edu.description}
                          </motion.p>
                        )}

                        {edu.coursework?.length > 0 && (
                          <motion.div variants={item} className="mt-5">
                            <p className="m-0 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                              Relevant Coursework
                            </p>
                            <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
                              {edu.coursework.map((c) => (
                                <li key={c} className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                                  <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                                  {c}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}

                        {edu.capstone && (
                          <motion.div variants={item} className="mt-5">
                            <p className="m-0 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                              Capstone Project
                            </p>
                            <p className="m-0 mt-2 text-sm font-semibold text-[var(--text)]">VITALIS</p>
                            <p className="m-0 mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                              {edu.capstone.description}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
