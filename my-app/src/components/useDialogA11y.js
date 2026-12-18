import { useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Shared modal behaviour: focus moves in on mount, Tab/Shift+Tab wrap inside
// the dialog, Escape closes, the page behind is inert and scroll-locked, and
// focus returns to the opener on unmount. Mount the dialog only while open.
export default function useDialogA11y(dialogRef, onClose) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const opener = document.activeElement;
    const { body, documentElement } = document;

    // Scroll lock (compensate for scrollbar width).
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const prev = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    // Make everything outside the dialog inert (portal root is a body child).
    let root = dialog;
    while (root.parentElement && root.parentElement !== body) root = root.parentElement;
    const inerted = [...body.children].filter(
      (el) => el !== root && !el.hasAttribute("inert") && !["SCRIPT", "STYLE"].includes(el.tagName)
    );
    inerted.forEach((el) => el.setAttribute("inert", ""));

    // Initial focus: first control inside the dialog.
    (dialog.querySelector(FOCUSABLE) ?? dialog).focus?.();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = [...dialog.querySelectorAll(FOCUSABLE)];
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const current = document.activeElement;
      if (!dialog.contains(current)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      inerted.forEach((el) => el.removeAttribute("inert"));
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
    // onClose intentionally read once per mount via ref-stable parent callbacks
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
