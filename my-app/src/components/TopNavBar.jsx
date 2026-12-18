import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LuMenu, LuX } from "react-icons/lu";

import { ThemeToggle } from "./index";
import { BRAND } from "../constant/brand";
import { NAV_LINKS } from "../constant/navList";

// On the home page a nav item smooth-scrolls to its section. On any other page
// (a case study) it routes back to the home page at that section.
function SectionLink({ href, onNavigate, className, children, ...rest }) {
  const { pathname } = useLocation();

  if (pathname !== "/") {
    return (
      <Link to={`/${href}`} onClick={onNavigate} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        onNavigate?.();
      }}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

// Which section is under the reading line (home page only). Project pages
// count as "Work".
function useActiveSection() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [active, setActive] = useState("#home");

  useEffect(() => {
    if (!isHome) return;
    const els = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  return isHome ? active : "#work";
}

export default function TopNavBar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:px-10">
        <SectionLink
          href="#home"
          className="rounded text-lg font-semibold tracking-tight text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          {BRAND}
        </SectionLink>

        <ul className="m-0 hidden list-none items-center gap-9 p-0 text-sm font-medium md:flex">
          {NAV_LINKS.map((link) => {
            const on = active === link.href;
            return (
              <li key={link.href} className="relative">
                <SectionLink
                  href={link.href}
                  aria-current={on ? "true" : undefined}
                  className={`block rounded py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                    on
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </SectionLink>
                {on && (
                  <motion.span
                    layoutId="nav-underline"
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <SectionLink
            href="#contact"
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Let&apos;s talk
          </SectionLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded p-2 text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          >
            {open ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] md:hidden"
          >
            <ul className="m-0 flex list-none flex-col gap-5 px-6 py-6 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <SectionLink
                    href={link.href}
                    onNavigate={() => setTimeout(() => setOpen(false), 400)}
                    aria-current={active === link.href ? "true" : undefined}
                    className={`block rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                      active === link.href
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
              <li>
                <SectionLink
                  href="#contact"
                  onNavigate={() => setTimeout(() => setOpen(false), 400)}
                  className="mt-1 inline-block rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)]"
                >
                  Let&apos;s talk
                </SectionLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
