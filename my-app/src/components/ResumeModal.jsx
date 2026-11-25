import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuX, LuFileText, LuFileDown } from "react-icons/lu";

// Drop your resume file here (project root > public folder) and these
// actions will pick it up automatically.
const RESUME_PDF_PATH = "/resume.pdf";
const RESUME_DOCX_PATH = "/resume.docx";
const FILE_NAMES = {
  [RESUME_PDF_PATH]: "resume.pdf",
  [RESUME_DOCX_PATH]: "resume.docx",
};

async function fileExists(href) {
  try {
    const res = await fetch(href, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

export default function ResumeModal({ open, onClose }) {
  const [exportMsg, setExportMsg] = useState("");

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
    <AnimatePresence>
      {open && (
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
            role="dialog"
            aria-modal="true"
            aria-label="Resume"
            className="fixed left-1/2 top-1/2 z-[70] w-[92%] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="m-0 text-lg font-semibold text-[var(--text)]">
                Resume
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <LuX size={18} />
              </button>
            </div>

            {/* Resume preview — placeholder until the owner drops in a file */}
            <div className="flex aspect-[8.5/11] max-h-[52vh] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <LuFileText size={22} aria-hidden="true" />
              </span>
              <p className="m-0 text-sm font-medium text-[var(--text-muted)]">
                Resume preview coming soon.
              </p>
              <p className="m-0 max-w-sm text-xs leading-relaxed text-[var(--text-faint)]">
                Place <span className="font-mono">resume.pdf</span> (or{" "}
                <span className="font-mono">resume.docx</span>) inside the{" "}
                <span className="font-mono">public</span> folder and it will be
                shown and exported from here.
              </p>
            </div>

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
                  Ready when your file is added.
                </span>
              )}

              <div className="flex shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => handleExport(RESUME_PDF_PATH)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <LuFileDown size={15} aria-hidden="true" />
                  Export as PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleExport(RESUME_DOCX_PATH, true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <LuFileDown size={15} aria-hidden="true" />
                  Export as DOCX
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}