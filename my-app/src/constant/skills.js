// Skills data for the interactive Technical Skills section.
//
// RATINGS     self-assessed proficiency out of RATING_MAX. Edit a number here and
//             it updates everywhere the technology appears. A technology with no
//             entry is still shown, just without a bar or score.
// SKILLS      the primary technologies on the left. `related` lists what appears
//             on the right when one is selected; names must match SKILL_ICONS.
//
// Ratings below are the original values from the first version of the portfolio.
// Technologies without a rating (Python, FastAPI, Firebase, Git, GitHub, Vercel,
// Render, Jest, Supertest) have not been assessed yet: add a number to show a bar.
export const RATING_MAX = 10;

export const RATINGS = {
  HTML: 8,
  CSS: 8,
  "Tailwind CSS": 8,
  Bootstrap: 6,
  JavaScript: 7,
  React: 7,
  "Node.js": 7,
  "Express.js": 7,
  Prisma: 6,
  PHP: 6,
  Laravel: 6,
  MySQL: 6,
};

export const SKILLS = [
  { id: "html", label: "HTML", related: ["HTML"] },
  { id: "css", label: "CSS", related: ["CSS", "Tailwind CSS", "Bootstrap"] },
  { id: "js", label: "JavaScript", related: ["JavaScript", "React", "Node.js", "Express.js", "Prisma"] },
  { id: "php", label: "PHP", related: ["PHP", "Laravel"] },
  { id: "mysql", label: "MySQL", related: ["MySQL", "Prisma", "Firebase"] },
  { id: "python", label: "Python", related: ["Python", "FastAPI"] },
  {
    id: "tools",
    label: "Tools & Testing",
    related: ["Git", "GitHub", "Vercel", "Render", "Jest", "Supertest"],
  },
];

export const getRating = (label) => RATINGS[label] ?? null;

// Optional wording shown beside a score. Self-assessed, so deliberately modest.
export function proficiencyLabel(rating) {
  if (rating == null) return null;
  if (rating >= 9) return "Advanced";
  if (rating >= 7) return "Proficient";
  if (rating >= 5) return "Comfortable";
  return "Learning";
}
