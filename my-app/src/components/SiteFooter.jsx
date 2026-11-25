
import {SOCIALS} from '../constant/socials'
import {BRAND} from '../constant/brand'

export default function SiteFooter() {
  return (
    <footer
      className="mt-24 border-t border-[var(--border)] bg-[var(--bg-subtle)] py-10"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-6 md:flex-row md:px-10">
        <span className="text-sm font-medium text-[var(--text)]">
          {BRAND}
        </span>
        <span className="text-sm text-[var(--text-faint)]">
          © {new Date().getFullYear()} {BRAND}. All rights reserved.
        </span>
        <ul className="flex items-center gap-5">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-[var(--text-faint)] transition-colors hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}