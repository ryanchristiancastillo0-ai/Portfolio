
import {TopNavBar,HeroSection,SkillsSection,ProjectsSection,EducationTimeline,ContactSection,SiteFooter,DotGridBackground} from '../components/index'



export default function Portfolio() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] font-sans text-[var(--text)]">
      {/* Decorative hero background. Sits before <main> in the DOM and has no
          z-index, so content paints above it without creating a new stacking
          context (modals inside <main> must still layer over the fixed nav). */}
      <DotGridBackground />
      <TopNavBar />
      <main className="relative mx-auto w-full max-w-[1200px] px-6 pb-20 pt-28 md:px-10">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationTimeline />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Portfolio — default export, wraps everything in the theme provider
// ---------------------------------------------------------------------------

