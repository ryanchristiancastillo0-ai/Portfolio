import { motion } from "framer-motion";
import useMotionPrefs from "./useMotionPrefs";

// Workflow diagram drawn from data (no images). Steps connect with a line that
// draws in as the diagram enters the viewport.
export default function FlowDiagram({ steps }) {
  const { reduce } = useMotionPrefs();
  return (
    <ol className="relative m-0 grid list-none gap-x-6 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <motion.li
          key={s.label}
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.55, delay: reduce ? 0 : (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative pt-7"
        >
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-[9px] h-px w-full origin-left bg-[var(--border-strong)]"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: reduce ? 0 : (i % 4) * 0.08 + 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <span aria-hidden="true" className="absolute left-0 top-0 flex h-[19px] w-[19px] items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </span>
          <p className="m-0 mb-2 text-xs font-medium tabular-nums text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</p>
          <h4 className="m-0 mb-2 text-base font-semibold text-[var(--text)]">{s.label}</h4>
          <p className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">{s.detail}</p>
        </motion.li>
      ))}
    </ol>
  );
}
