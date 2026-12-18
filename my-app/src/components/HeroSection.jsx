import { useState,useRef } from "react";
import { motion,useScroll,useTransform,useSpring,useReducedMotion } from "framer-motion";
import {
  LuArrowRight,
} from "react-icons/lu";

import {TypewriterText,RotatingWord,ProfileTiltCard,HireMeModal,ResumeModal} from './index'




export default function HeroSection() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { scrollYProgress: rawProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  // Spring-smoothed so the layers glide instead of tracking every wheel tick.
  const scrollYProgress = useSpring(rawProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -50]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.94]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="grid min-h-[640px] grid-cols-1 items-center gap-12 pt-8 md:grid-cols-12 md:gap-6"
    >
      <motion.div
        style={{ y: textY }}
        className="flex flex-col items-start gap-6 md:col-span-7"
      >
        <motion.div
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-[var(--text-muted)]">
            Available for internship
          </span>
        </motion.div>

        <motion.p
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="m-0 text-lg font-medium text-[var(--text-muted)] md:text-xl"
        >
          Hi, I&apos;m <TypewriterText text="Ryan Christian Castillo" />
        </motion.p>

        <motion.h1
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="m-0 text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--text)] md:text-6xl"
        >
          <RotatingWord words={["Backend", "Frontend"]} /> Web Developer
          <br />
          building{" "}
          <span className="text-[var(--accent)]">clean, reliable</span>{" "}
          products.
        </motion.h1>

        <motion.p
          style={{ opacity: textOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-lg text-base leading-relaxed text-[var(--text-muted)] md:text-lg"
        >
          I build responsive web applications while continuously learning
          modern web development, from designing user interfaces to building
          backend functionality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-2 flex flex-wrap gap-3"
        >
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex min-h-11 items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Hire me
            <LuArrowRight size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="min-h-11 rounded-full border border-[var(--accent)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] shadow-sm transition-all duration-300 hover:bg-[var(--bg-subtle)] hover:scale-105 hover:shadow-md active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            View resume
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll parallax only — the card owns its entrance + tilt perspective */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="flex items-center justify-center md:col-span-5"
      >
        <div className="w-full max-w-[380px]">
          <ProfileTiltCard />
        </div>
      </motion.div>

      <HireMeModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
