import { useState, } from "react";
import { motion,animate, AnimatePresence,  } from "framer-motion";
import {
  LuArrowUpRight,
} from "react-icons/lu";

import {EDUCATION} from '../constant/education'
import {Reveal} from './index'

export default function EducationTimeline() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (title) => {
    setExpandedId((prev) => (prev === title ? null : title));
  };

  return (
    <section id="education" className="mt-24">
      <Reveal>
        <h3 className="mb-6 text-sm font-medium uppercase tracking-wide text-[var(--text-faint)]">
          Education
        </h3>
      </Reveal>
      <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
        {EDUCATION.map((edu, i) => {
          const isOpen = expandedId === edu.title;
          return (
            <Reveal key={edu.title} delay={i * 0.08} y={16}>
              <div className="py-1">
                <div
                  tabIndex={0}
                  role="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleExpand(edu.title)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleExpand(edu.title);
                    }
                  }}
                  className="group flex cursor-pointer flex-col items-start justify-between gap-2 rounded-lg px-3 py-5 transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] md:flex-row md:items-center"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-sm tabular-nums text-[var(--text-faint)]">
                      {edu.year}
                    </span>
                    <h4 className="m-0 text-base font-medium text-[var(--text)]">
                      {edu.title}
                    </h4>
                  </div>
                  <div className="flex w-full items-center justify-between gap-6 md:w-auto">
                    <span className="text-sm text-[var(--text-muted)]">
                      {edu.org}
                    </span>
                    <LuArrowUpRight
                      size={16}
                      className={`text-[var(--text-faint)] transition-transform duration-300 group-hover:text-[var(--text)] ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-lg bg-[var(--bg-subtle)] px-3 pb-5 pt-1">
                        {edu.description && (
                          <p className="m-0 mt-2 text-sm text-[var(--text-muted)]">
                            {edu.description}
                          </p>
                        )}

                        {edu.coursework?.length > 0 && (
                          <>
                            <p className="m-0 mt-4 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                              Relevant Coursework
                            </p>
                            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {edu.coursework.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-2 text-sm text-[var(--text-muted)]"
                                >
                                  <span
                                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                                    aria-hidden="true"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}

                        {edu.capstone && (
                          <>
                            <p className="m-0 mt-4 text-xs font-medium uppercase tracking-wide text-[var(--text-faint)]">
                              Capstone Project
                            </p>
                            <p className="m-0 mt-2 text-sm font-semibold text-[var(--text)]">
                              {edu.capstone.name}
                            </p>
                            <p className="m-0 mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                              {edu.capstone.description}
                            </p>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
