import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import ThemeTransition from "./ThemeTransition";

// ---------------------------------------------------------------------------
// Design tokens — one professional, neutral palette per mode. Everything in
// the UI reads these through CSS custom properties, so adding a third theme
// later just means adding a third token set here.
// ---------------------------------------------------------------------------

const LIGHT_TOKENS = {
  bg: "#ffffff",
  "bg-elevated": "#ffffff",
  "bg-subtle": "#f8fafc",
  border: "#e2e8f0",
  "border-strong": "#cbd5e1",
  text: "#0f172a",
  "text-muted": "#475569",
  "text-faint": "#94a3b8",
  accent: "#4338ca",
  "accent-contrast": "#ffffff",
  "accent-soft": "#eef2ff",
  overlay: "rgba(15,23,42,0.05)",
  shadow: "rgba(15,23,42,0.08)",
};

const DARK_TOKENS = {
  bg: "#0a0e17",
  "bg-elevated": "#111827",
  "bg-subtle": "#0f172a",
  border: "#1f2937",
  "border-strong": "#2f3b4f",
  text: "#f1f5f9",
  "text-muted": "#94a3b8",
  "text-faint": "#64748b",
  accent: "#818cf8",
  "accent-contrast": "#0a0e17",
  "accent-soft": "rgba(129,140,248,0.12)",
  overlay: "rgba(255,255,255,0.04)",
  shadow: "rgba(0,0,0,0.4)",
};

function tokensToCssVars(tokens) {
  return Object.fromEntries(
    Object.entries(tokens).map(([key, value]) => [`--${key}`, value])
  );
}

// Radius needed for a circle centred on the click point to reach the farthest
// viewport corner.
function getWashRadius(x, y) {
  return Math.max(
    Math.hypot(x, y),
    Math.hypot(window.innerWidth - x, y),
    Math.hypot(x, window.innerHeight - y),
    Math.hypot(window.innerWidth - x, window.innerHeight - y)
  );
}

const ThemeContext = createContext(undefined);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [ready, setReady] = useState(false);
  const [wash, setWash] = useState(null);
  const transitionRef = useRef(false);

  const currentTokens = theme === "dark" ? DARK_TOKENS : LIGHT_TOKENS;

  // Restore a saved choice first; otherwise match the OS preference on first
  // load. After that the toggle is the source of truth for the session.
  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      saved = null;
    }
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      setReady(true);
      return;
    }
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    setTheme(prefersDark ? "dark" : "light");
    setReady(true);
  }, []);

  // Publish the palette on <html> as well, so browser-level UI — the page
  // scrollbar and the overscroll canvas — follows the active theme. Layout
  // effect so the new colors are committed before the browser takes its
  // view-transition snapshot.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.colorScheme = theme;
    const vars = tokensToCssVars(currentTokens);
    for (const [name, value] of Object.entries(vars)) {
      root.style.setProperty(name, value);
    }
  }, [theme, currentTokens]);

  const toggleTheme = (e) => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const next = theme === "light" ? "dark" : "light";

    const apply = () => {
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage unavailable — session-only theme is fine */
      }
      setTheme(next);
    };

    if (prefersReduced || transitionRef.current) {
      apply();
      return;
    }

    const x =
      e && typeof e.clientX === "number"
        ? e.clientX
        : (window.innerWidth || 1200) / 2;
    const y =
      e && typeof e.clientY === "number"
        ? e.clientY
        : (window.innerHeight || 800) * 0.2;

    const root = document.documentElement;
    root.style.setProperty("--wash-x", `${x}px`);
    root.style.setProperty("--wash-y", `${y}px`);
    root.style.setProperty("--wash-max", `${getWashRadius(x, y)}px`);
    root.style.setProperty("--wash-duration", "420ms");

    // The View Transitions API snapshots the page before and after the theme
    // change, then animates those two images. The live DOM is never repainted
    // mid-animation, which is what made the old clip-path wash feel janky.
    if (typeof document.startViewTransition === "function") {
      try {
        transitionRef.current = true;
        const transition = document.startViewTransition(() => {
          flushSync(apply);
        });
        transition.finished.then(
          () => {
            transitionRef.current = false;
          },
          () => {
            transitionRef.current = false;
          }
        );
        return;
      } catch {
        transitionRef.current = false;
        /* fall through to the lightweight overlay */
      }
    }

    setWash({ oldBg: currentTokens.bg, id: Date.now() });
    apply();
  };

  const tokens = theme === "dark" ? DARK_TOKENS : LIGHT_TOKENS;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, ready }}>
      {/* display: contents keeps this node invisible to layout — it exists
          purely to publish CSS variables down to every descendant. */}
      <div style={{ ...tokensToCssVars(tokens), display: "contents" }}>
        {children}
        {wash && (
          <ThemeTransition
            key={wash.id}
            oldBg={wash.oldBg}
            onDone={() =>
              setWash((w) => (w && w.id === wash.id ? null : w))
            }
          />
        )}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  return ctx;
}