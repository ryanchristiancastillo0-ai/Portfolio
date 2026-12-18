// Skills are grouped by area and tied to the work that demonstrates them.
// No numeric ratings: each row says where the skill was actually used.
// Keep `evidence` limited to work you personally did and can explain.
export const SKILLS = [
  {
    id: "frontend",
    area: "Frontend",
    technologies: ["React", "JavaScript", "Tailwind", "HTML", "CSS"],
    evidence: "Responsive interfaces in PlantAid, PoultryScan, Taskora and VITALIS",
  },
  {
    id: "backend",
    area: "Backend",
    technologies: ["Node.js", "Express", "Python", "FastAPI"],
    // TODO: name the specific APIs / authentication work you implemented.
    evidence: "FastAPI scan pipeline in PoultryScan, serverless functions and scheduled jobs in PlantAid, Express APIs in Taskora and VITALIS",
  },
  {
    id: "data",
    area: "Data",
    technologies: ["MYSQL", "Prisma", "Firebase"],
    evidence: "MySQL in PoultryScan and Taskora, Firestore in PlantAid",
  },
  {
    id: "testing",
    area: "Testing",
    technologies: ["Jest", "Supertest"],
    // TODO: point to the specific tests you wrote or maintained.
    evidence: "Backend and frontend test suites in PoultryScan, Node tests in PlantAid, API tests in Taskora",
  },
  {
    id: "deployment",
    area: "Deployment",
    technologies: ["Vercel", "Render"],
    // TODO: confirm which deployments/configuration you managed yourself.
    evidence: "VITALIS frontend on Vercel, PoultryScan on Vercel and Render, PlantAid on Vercel",
  },
  {
    id: "other",
    area: "Earlier coursework",
    technologies: ["PHP", "Laravel", "Bootstrap"],
    evidence: "Stocklivo inventory system",
  },
];
