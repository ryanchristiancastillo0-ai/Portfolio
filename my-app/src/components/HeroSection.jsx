import { useState,useRef } from "react";
import { motion,useScroll,useTransform } from "framer-motion";
import {
  LuArrowRight,
} from "react-icons/lu";

import {TypewriterText,RotatingWord,ProfileTiltCard,HireMeModal,ResumeModal} from './index'




export default function HeroSection() {
  const heroRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="grid min-h-[640px] grid-cols-1 items-center gap-12 pt-8 md:grid-cols-12 md:gap-6"
    >
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="flex flex-col items-start gap-6 md:col-span-7"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-[var(--text-muted)]">
            Available for work
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="m-0 text-lg font-medium text-[var(--text-muted)] md:text-xl"
        >
          Hi, I&apos;m <TypewriterText text="Ryan Christian Castilo" />
        </motion.p>

        <motion.h1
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
            className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Hire me
            <LuArrowRight size={16} aria-hidden="true" />
          </button>

          
        <button
  type="button"
  onClick={() => setResumeOpen(true)}
  className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--text)] transition-all duration-300 hover:bg-[var(--bg-subtle)] hover:scale-105 hover:shadow-md active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
>
  View resume
</button>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: imageY }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center md:col-span-5"
      >
        <div style={{ perspective: "1200px" }} className="w-full max-w-[380px]">
          <ProfileTiltCard />
        </div>
      </motion.div>

      <HireMeModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}