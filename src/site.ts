export const SITE = {
  name: "Hamdi Mohamud",
  tagline: "Notes on faith, family, building and the seasons of life.",
  description: "Personal writing by Hamdi Mohamud: faith, family, building and life between Minnesota, Kenya and Somalia.",
};

// Giscus comments (https://giscus.app). Fill these in after the GitHub repo has Discussions turned on.
export const GISCUS = {
  repo: "",
  repoId: "",
  category: "Comments",
  categoryId: "",
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
