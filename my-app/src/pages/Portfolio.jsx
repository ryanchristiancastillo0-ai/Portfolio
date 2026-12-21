import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import {TopNavBar,HeroSection,SkillsSection,ProjectsSection,EducationTimeline,ContactSection,SiteFooter,DotGridBackground} from '../components/index'

export default function Portfolio() {
  const { hash, key } = useLocation();
  const first = useRef(true);

  // Arriving from a project page jumps straight to the requested section
  // (#work, #contact, ...). The home page starts at the top otherwise.
  useEffect(() => {
    document.title = "Ryan Christian Castillo · Full-Stack Web Developer";
    const target = hash ? document.querySelector(hash) : null;
    const behavior = first.current ? "instant" : "smooth";
    first.current = false;
    if (target) target.scrollIntoView({ behavior, block: "start" });
    else window.scrollTo({ top: 0, behavior });
  }, [hash, key]);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] font-sans text-[var(--text)]">
      {/* Decorative hero background. Sits before <main> in the DOM and has no
          z-index, so content paints above it without creating a new stacking
          context. */}
      <DotGridBackground />
      <TopNavBar />
      <main className="relative mx-auto w-full max-w-[1200px] px-6 pb-20 pt-28 md:px-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationTimeline />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
