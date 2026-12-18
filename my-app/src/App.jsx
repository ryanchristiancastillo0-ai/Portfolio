import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";

import Portfolio from "./pages/Portfolio";
// Case studies load on demand, which keeps the home page bundle small.
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
import { ThemeProvider } from "./provider/ThemeContext";

// Opacity-only page transition: a transform here would become the containing
// block for the fixed nav while it runs.
function Page({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.28, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <div>
      <ThemeProvider>
        <AnimatePresence mode="wait">
          <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Portfolio /></Page>} />
            <Route path="/work/:slug" element={<Page><CaseStudy /></Page>} />
            <Route path="*" element={<Page><CaseStudy /></Page>} />
          </Routes>
          </Suspense>
        </AnimatePresence>
      </ThemeProvider>
      {/* Vercel Web Analytics — anonymous, cookie-free page views. Stats are
          private to the Vercel dashboard; nothing is rendered on the page. */}
      <Analytics />
    </div>
  );
}
