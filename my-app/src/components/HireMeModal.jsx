import { useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import useDialogA11y from "./useDialogA11y";
import {

  LuX,
  LuMail,
  LuPhone,
  LuLinkedin,
} from "react-icons/lu";

import {CONTACT_INFO} from '../constant/contact-info'


function HireMeDialog({ onClose }) {
  const dialogRef = useRef(null);
  useDialogA11y(dialogRef, onClose);

  return (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hire-dialog-title"
            className="fixed left-1/2 top-1/2 z-[70] w-[90%] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 id="hire-dialog-title" className="m-0 text-lg font-semibold text-[var(--text)]">
                Let&apos;s talk
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <LuX size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="mb-6 text-sm text-[var(--text-muted)]">
              Pick a channel and I&apos;ll get back to you as soon as I can.
            </p>

            <div className="flex flex-col gap-3">
              <motion.a
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                href={`mailto:${CONTACT_INFO.email}`}
                className="group flex items-center gap-4 rounded-xl border border-[var(--border)] px-4 py-3 transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                  <LuMail size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--text)]">
                    Email
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {CONTACT_INFO.email}
                  </span>
                </span>
              </motion.a>

              <motion.a
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.17, duration: 0.3 }}
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                className="group flex items-center gap-4 rounded-xl border border-[var(--border)] px-4 py-3 transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                  <LuPhone size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--text)]">
                    Phone
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {CONTACT_INFO.phone}
                  </span>
                </span>
              </motion.a>

              <motion.a
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.24, duration: 0.3 }}
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-[var(--border)] px-4 py-3 transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)]">
                  <LuLinkedin size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-[var(--text)]">
                    LinkedIn
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Connect with me
                  </span>
                </span>
              </motion.a>
            </div>
          </motion.div>
        </>
  );
}

export default function HireMeModal({ open, onClose }) {
  return createPortal(
    <AnimatePresence>
      {open && <HireMeDialog key="hire" onClose={onClose} />}
    </AnimatePresence>,
    document.body
  );
}
