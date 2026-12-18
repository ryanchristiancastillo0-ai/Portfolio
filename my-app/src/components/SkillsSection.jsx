import { motion, useReducedMotion } from "framer-motion";
import { Reveal, TechBadges } from "./index";
import { SKILLS } from "../constant/skills";

export default function SkillsSection() {
  const reduce = useReducedMotion();
  const list = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.07 } } };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <section id="skills" className="mt-28 border-t border-[var(--border)] pt-16">
      <Reveal className="mb-12">
        <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
          Skills
        </h2>
        <p className="mt-3 max-w-md text-sm text-[var(--text-muted)]">
          Each area is tied to the project work that shows it.
        </p>
      </Reveal>

      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2"
      >
          {SKILLS.map((skill) => (
            <motion.li
              key={skill.id}
              variants={item}
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_12px_28px_-16px_var(--shadow)]"
            >
              <h3 className="m-0 text-sm font-semibold text-[var(--text)]">
                {skill.area}
              </h3>
              <TechBadges tech={skill.technologies} />
              <p className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text)]">Evidence: </span>
                {skill.evidence}
              </p>
            </motion.li>
          ))}
      </motion.ul>
    </section>
  );
}
