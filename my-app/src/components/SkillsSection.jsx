import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import RatingBar from "./RatingBar";
import { SKILLS, RATING_MAX, getRating, proficiencyLabel } from "../constant/skills";
import { SKILL_ICONS } from "../constant/skill-Icon";

const EASE = [0.22, 1, 0.36, 1];
const HOVER_INTENT_MS = 140; // pause before a hover previews a technology
const INDICATOR_SPRING = { type: "spring", stiffness: 520, damping: 40, mass: 0.8 };
const ICON_SPRING = { type: "spring", stiffness: 420, damping: 24 };

// Every variant set is built once per reduced-motion value. Entrance and
// group-switch animations are driven by the `hidden` / `show` labels that flow
// down from the section root, so bars and cards replay only when they mount.
function buildVariants(reduce) {
  const y = reduce ? 0 : 16;
  const t = (duration, extra) => ({ duration: reduce ? 0.01 : duration, ease: EASE, ...extra });
  return {
    root: { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.1 } } },
    header: { hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: t(0.5) } },
    grid: { hidden: {}, show: {} },
    // left column: cards reveal one after another
    list: { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.06 } } },
    primary: { hidden: { opacity: 0, y }, show: { opacity: 1, y: 0, transition: t(0.45) } },
    // right column: waits for the left cards, then reveals its own group
    panel: { hidden: {}, show: {} },
    // `first` is true only for the entrance reveal, which waits for the left cards
    group: {
      hidden: { opacity: 0, y: reduce ? 0 : 12 },
      show: (first) => ({
        opacity: 1,
        y: 0,
        transition: t(0.3, { delay: first && !reduce ? 0.22 : 0, staggerChildren: reduce ? 0 : 0.05 }),
      }),
      exit: { opacity: 0, y: reduce ? 0 : -10, transition: { duration: reduce ? 0.01 : 0.2, ease: "easeIn" } },
    },
    related: { hidden: { opacity: 0, y: reduce ? 0 : 12 }, show: { opacity: 1, y: 0, transition: t(0.32) } },
    note: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: reduce ? 0.01 : 0.5, delay: reduce ? 0 : 0.5 } } },
  };
}

// Official icon colour where we have one; a neutral initial tile otherwise, so
// a technology without an icon is still readable and never breaks the layout.
function SkillIcon({ label, size = 20, raised = false, reduce = false }) {
  const data = SKILL_ICONS[label];
  return (
    <motion.span
      aria-hidden="true"
      animate={{ scale: raised && !reduce ? 1.08 : 1 }}
      transition={reduce ? { duration: 0 } : ICON_SPRING}
      className="flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      {data ? (
        <data.Icon size={size} style={{ color: data.color }} />
      ) : (
        <span className="flex h-full w-full items-center justify-center rounded-md bg-[var(--bg-subtle)] text-[10px] font-semibold text-[var(--text-muted)]">
          {label.charAt(0)}
        </span>
      )}
    </motion.span>
  );
}

function PrimaryCard({ skill, active, reduce, variants, cardRef, onSelect, onPreview, onCancel }) {
  const [hovered, setHovered] = useState(false);
  const rating = getRating(skill.label);

  return (
    <motion.button
      ref={cardRef}
      type="button"
      id={`skill-tab-${skill.id}`}
      data-skill-card
      variants={variants}
      whileHover={reduce ? undefined : { x: 3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onPointerEnter={(e) => e.pointerType === "mouse" && onPreview(skill.id)}
      onPointerLeave={onCancel}
      onClick={() => onSelect(skill.id, true)}
      aria-pressed={active}
      aria-controls="skills-panel"
      className={`group relative flex min-h-[4.25rem] shrink-0 basis-44 snap-start flex-col justify-center gap-2 rounded-xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:w-full md:basis-auto ${
        active
          ? "border-transparent"
          : "border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
      }`}
    >
      {active && (
        <motion.span
          layoutId="skill-active-indicator"
          transition={reduce ? { duration: 0 } : INDICATOR_SPRING}
          aria-hidden="true"
          className="absolute inset-0 rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_10px_24px_-14px_var(--shadow)]"
        />
      )}
      <span className="relative flex items-center gap-2.5">
        <SkillIcon label={skill.label} raised={hovered || active} reduce={reduce} />
        <span
          className={`truncate text-sm font-semibold transition-colors duration-200 ${
            active ? "text-[var(--accent)]" : "text-[var(--text)]"
          }`}
        >
          {skill.label}
        </span>
      </span>
      {rating != null && (
        <span className="relative block">
          <span className="sr-only">, {rating} out of {RATING_MAX}, self-assessed</span>
          <RatingBar label={skill.label} rating={rating} max={RATING_MAX} />
        </span>
      )}
    </motion.button>
  );
}

function RelatedCard({ label, variants, reduce }) {
  const [hovered, setHovered] = useState(false);
  const rating = getRating(label);
  const level = proficiencyLabel(rating);

  return (
    <motion.li
      variants={variants}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="flex min-h-[4.25rem] min-w-0 flex-col justify-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-3 transition-[border-color,box-shadow] duration-200 hover:border-[var(--accent)] hover:shadow-[0_14px_28px_-18px_var(--shadow)] odd:last:col-span-2 sm:px-4"
    >
      <div className="flex items-center gap-2">
        <SkillIcon label={label} size={20} raised={hovered} reduce={reduce} />
        <span title={label} className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--text)]">{label}</span>
        {level && (
          <span className="shrink-0 text-[11px] text-[var(--text-faint)] max-lg:hidden">{level}</span>
        )}
      </div>
      <RatingBar label={label} rating={rating} max={RATING_MAX} />
    </motion.li>
  );
}

export default function SkillsSection() {
  const reduce = Boolean(useReducedMotion());
  const v = useMemo(() => buildVariants(reduce), [reduce]);

  const rootRef = useRef(null);
  // Entrance plays once per page visit, when the content first scrolls into view.
  const inView = useInView(rootRef, { once: true, margin: "0px 0px -80px 0px" });

  const [activeId, setActiveId] = useState(SKILLS[0].id);
  const active = SKILLS.find((s) => s.id === activeId) ?? SKILLS[0];
  // Never render an empty panel, even if a group is mis-configured.
  const related = active.related?.length ? active.related : [active.label];

  // After the entrance has played, later group switches no longer wait for it.
  const [introDone, setIntroDone] = useState(false);
  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => setIntroDone(true), 1200);
    return () => clearTimeout(id);
  }, [inView]);

  const cardRefs = useRef({});
  const previewTimer = useRef(null);

  const cancelPreview = useCallback(() => {
    clearTimeout(previewTimer.current);
    previewTimer.current = null;
  }, []);
  useEffect(() => cancelPreview, [cancelPreview]);

  // Click / tap selects immediately. On small screens the row scrolls sideways,
  // so bring the chosen card into view.
  const select = useCallback(
    (id, scroll) => {
      cancelPreview();
      setActiveId(id);
      if (scroll && window.matchMedia("(max-width: 767px)").matches) {
        cardRefs.current[id]?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          inline: "center",
          block: "nearest",
        });
      }
    },
    [cancelPreview, reduce],
  );

  // Mouse hover previews after a short pause so sweeping across the list does
  // not flip the panel; leaving the card keeps the current selection.
  const preview = useCallback(
    (id) => {
      cancelPreview();
      previewTimer.current = setTimeout(() => setActiveId(id), HOVER_INTENT_MS);
    },
    [cancelPreview],
  );

  // Arrow keys move focus between cards; Enter / Space (native buttons) select.
  const onKeyDown = (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const cards = Array.from(e.currentTarget.querySelectorAll("[data-skill-card]"));
    const i = cards.indexOf(document.activeElement);
    if (i < 0) return;
    let next = null;
    if (e.key in keys) next = cards[(i + keys[e.key] + cards.length) % cards.length];
    else if (e.key === "Home") next = cards[0];
    else if (e.key === "End") next = cards[cards.length - 1];
    if (next) {
      e.preventDefault();
      next.focus();
    }
  };

  return (
    <section id="skills" className="mt-28 scroll-mt-24 border-t border-[var(--border)] pt-16">
      <motion.div ref={rootRef} variants={v.root} initial="hidden" animate={inView ? "show" : "hidden"}>
        <motion.div variants={v.header} className="mb-10">
          <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 max-w-md text-sm text-[var(--text-muted)]">
            Explore the technologies and tools I use to build web applications.
          </p>
        </motion.div>

        <motion.div
          variants={v.grid}
          className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] md:gap-8 lg:gap-10"
        >
          {/* Primary technologies: a sideways-scrolling row on small screens */}
          <motion.div
            variants={v.list}
            role="group"
            aria-label="Primary technologies"
            onKeyDown={onKeyDown}
            className="theme-scrollbar -mx-1 flex snap-x gap-2 overflow-x-auto px-1 py-1 md:mx-0 md:snap-none md:flex-col md:overflow-visible md:px-0"
          >
            {SKILLS.map((skill) => (
              <PrimaryCard
                key={skill.id}
                skill={skill}
                active={skill.id === active.id}
                reduce={reduce}
                variants={v.primary}
                cardRef={(el) => {
                  cardRefs.current[skill.id] = el;
                }}
                onSelect={select}
                onPreview={preview}
                onCancel={cancelPreview}
              />
            ))}
          </motion.div>

          {/* Related technologies for the selected primary */}
          <motion.div
            variants={v.panel}
            id="skills-panel"
            role="region"
            aria-labelledby={`skill-tab-${active.id}`}
            className="min-h-[14.75rem] min-w-0"
          >
            <AnimatePresence mode="wait">
              <motion.ul
                key={active.id}
                variants={v.group}
                custom={!introDone}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                exit="exit"
                className="m-0 grid list-none grid-cols-2 gap-3 p-0"
              >
                {related.map((label) => (
                  <RelatedCard key={label} label={label} variants={v.related} reduce={reduce} />
                ))}
              </motion.ul>
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <motion.p variants={v.note} className="mt-6 text-xs text-[var(--text-faint)]">
          Ratings are self-assessed, out of {RATING_MAX}.
        </motion.p>
      </motion.div>
    </section>
  );
}
