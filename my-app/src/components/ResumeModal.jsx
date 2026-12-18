import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LuX, LuFileDown } from "react-icons/lu";
import useDialogA11y from "./useDialogA11y";

// Served from public/resume.
const RESUME_PDF_PATH = "/resume/Ryan_Christian_Castillo_Resume.pdf";
const FILE_NAMES = {
  [RESUME_PDF_PATH]: "Ryan_Christian_Castillo_Resume.pdf",
};

async function fileExists(href) {
  try {
    const res = await fetch(href, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

function ResumeDialog({ onClose }) {
  const dialogRef = useRef(null);
  const [exportMsg, setExportMsg] = useState("");
  useDialogA11y(dialogRef, onClose);

  const handleExport = async (href, download) => {
    setExportMsg("");
    const exists = await fileExists(href);
    if (!exists) {
      setExportMsg(
        `No file found at ${href} yet. Drop ${FILE_NAMES[href]} into the public folder and it will be ready here.`
      );
      return;
    }
    if (download) {
      const a = document.createElement("a");
      a.href = href;
      a.download = FILE_NAMES[href];
      document.body.appendChild(a);
      a.click();
      a.remove();
      setExportMsg("Download started.");
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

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
            aria-labelledby="resume-dialog-title"
            className="fixed left-1/2 top-1/2 z-[70] w-[92%] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 id="resume-dialog-title" className="m-0 text-lg font-semibold text-[var(--text)]">
                Resume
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

            {/* Resume preview */}
            {/* tabIndex -1: the embedded PDF viewer would otherwise swallow Tab/Escape. Keyboard users use the Open/Download buttons. */}
            <object
              data={`${RESUME_PDF_PATH}#view=FitH`}
              type="application/pdf"
              aria-label="Resume preview"
              tabIndex={-1}
              className="h-[52vh] w-full rounded-xl border border-[var(--border)] bg-white"
            >
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-gray-800">
                <p>Your browser cannot display the PDF preview here.</p>
                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline"
                >
                  Open resume PDF
                </a>
              </div>
            </object>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {exportMsg ? (
                <p
                  role="status"
                  className="m-0 text-xs text-[var(--text-muted)] sm:max-w-[60%]"
                >
                  {exportMsg}
                </p>
              ) : (
                <span className="hidden text-xs text-[var(--text-faint)] sm:inline">
                  Ryan Christian Castillo · Resume
                </span>
              )}

              <div className="flex shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => handleExport(RESUME_PDF_PATH)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <LuFileDown size={15} aria-hidden="true" />
                  Open PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleExport(RESUME_PDF_PATH, true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <LuFileDown size={15} aria-hidden="true" />
                  Download PDF
                </button>
              </div>
            </div>
          </motion.div>
        </>
  );
}

export default function ResumeModal({ open, onClose }) {
  return createPortal(
    <AnimatePresence>
      {open && <ResumeDialog key="resume" onClose={onClose} />}
    </AnimatePresence>,
    document.body
  );
}
