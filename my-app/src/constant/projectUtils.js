export const hasUrl = (value) => typeof value === "string" && value.trim() !== "";

// `img` may be a string or an array; empty entries are dropped.
export const getProjectImages = (project) =>
  (Array.isArray(project.img) ? project.img : [project.img]).filter(hasUrl);
