import { useState, } from "react";
import { motion,AnimatePresence,  } from "framer-motion";

import {Reveal, RatingBar} from './index'
import {SKILLS} from '../constant/skills'
import {SKILL_ICONS} from '../constant/skill-Icon'

export default function SkillsSection() {
  const [activeId, setActiveId] = useState(SKILLS[0].id);
  const activeSkill = SKILLS.find((s) => s.id === activeId) ?? SKILLS[0];

  // Every root skill should have a stack, but fall back to the skill itself so
  // adding a new entry without one can never blank out or crash the section.
  const activeStack =
    Array.isArray(activeSkill.stack) && activeSkill.stack.length > 0
      ? activeSkill.stack
      : [{ label: activeSkill.label, rating: activeSkill.rating }];

  return (
    <section id="skills" className="mt-28 border-t border-[var(--border)] pt-16">
      <Reveal className="mb-12">
        <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
          Skills
        </h2>
        <p className="mt-3 max-w-md text-sm text-[var(--text-muted)]">
          Hover or tap a language to see the tools I pair with it.
        </p>
      </Reveal>

      <Reveal className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* Root skill list */}
        <div className="theme-scrollbar flex gap-2 overflow-x-auto pb-2 md:col-span-4 md:flex-col md:overflow-visible md:pb-0">
          {SKILLS.map((skill) => {
            const isActive = skill.id === activeId;
            const iconData = SKILL_ICONS[skill.label];
            return (
              <button
                key={skill.id}
                type="button"
                onMouseEnter={() => setActiveId(skill.id)}
                onClick={() => setActiveId(skill.id)}
                aria-pressed={isActive}
                className={`relative flex shrink-0 flex-col gap-2 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span className="flex items-center gap-2">
                  {iconData && (
                    <iconData.Icon
                      size={16}
                      style={{ color: iconData.color }}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--text)]"
                    }`}
                  >
                    {skill.label}
                  </span>
                </span>
                <RatingBar rating={skill.rating} />
              </button>
            );
          })}
        </div>

        {/* Revealed stack for the active skill */}
        <div className="md:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {activeStack.map((lib, i) => {
                const iconData = SKILL_ICONS[lib.label];
                return (
                  <motion.div
                    key={lib.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                    className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                  >
                    <span className="flex items-center gap-2">
                      {iconData && (
                        <iconData.Icon
                          size={18}
                          style={{ color: iconData.color }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-sm font-medium text-[var(--text)]">
                        {lib.label}
                      </span>
                    </span>
                    <RatingBar rating={lib.rating} delay={i * 0.07 + 0.1} />
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}