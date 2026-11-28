export const SITE = {
  name: "Hamdi Mohamud",
  tagline: "Notes on faith, family, building and the seasons of life.",
  description: "Personal writing by Hamdi Mohamud: faith, family, building and life between Minnesota, Kenya and Somalia.",
};

// Giscus comments (https://giscus.app): each post's comments are a GitHub Discussion in this repo.
export const GISCUS = {
  repo: "hamdi2008/hamdimohamud-blog",
  repoId: "R_kgDOV_aWcg",
  category: "Announcements",
  categoryId: "DIC_kwDOV_aWcs4DMLsa",
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
