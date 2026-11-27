import { SKILL_ICONS } from "../constant/skill-Icon";

// Tech-stack pills shared by the project card and the project details popup.
export default function TechBadges({ tech = [], className = "" }) {
  return (
    <ul className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}>
      {tech.map((label) => {
        const iconData = SKILL_ICONS[label];
        return (
          <li
            key={label}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
          >
            {iconData && (
              <iconData.Icon
                size={12}
                style={{ color: iconData.color }}
                aria-hidden="true"
              />
            )}
            {label}
          </li>
        );
      })}
    </ul>
  );
}
