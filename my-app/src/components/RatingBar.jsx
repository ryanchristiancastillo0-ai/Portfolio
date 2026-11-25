
import { motion} from "framer-motion";


export default function RatingBar({ rating, max = 10, delay = 0 }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-full max-w-[7rem] overflow-hidden rounded-full bg-[var(--border)]">
        <motion.div
          className="h-full rounded-full bg-[var(--accent)]"
          initial={{ width: 0 }}
          whileInView={{ width: `${(rating / max) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay, ease: "easeOut" }}
        />
      </div>
      <span className="whitespace-nowrap text-xs font-medium tabular-nums text-[var(--text-muted)]">
        {rating}/{max}
      </span>
    </div>
  );
}