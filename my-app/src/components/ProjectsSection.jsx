import { Reveal, ProjectCard } from "./index";
import FeaturedProject from "./FeaturedProject";
import { PROJECTS } from "../constant/projects";

// VITALIS leads; the freelance projects follow in a static, responsive grid.
const [FEATURED, ...FREELANCE] = PROJECTS;

export default function ProjectsSection() {
  return (
    <section id="work" className="mt-28 scroll-mt-24 border-t border-[var(--border)] pt-16">
      <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="m-0 text-3xl font-semibold tracking-tight text-[var(--text)] md:text-4xl">
          Selected Work
        </h2>
        <p className="m-0 max-w-md text-sm text-[var(--text-muted)]">
          VITALIS is my academic capstone. The other three are freelance projects.
        </p>
      </Reveal>

      <FeaturedProject project={FEATURED} />

      <Reveal className="mb-6 mt-16">
        <h3 className="m-0 text-xl font-semibold tracking-tight text-[var(--text)]">
          Freelance Projects
        </h3>
      </Reveal>

      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
        {FREELANCE.map((project, i) => (
          <li key={project.slug} className="flex">
            <ProjectCard project={project} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}
