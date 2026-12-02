// The short title the mobile bar shows for a page: none on Home, "FAQ's" on
// the FAQ, otherwise the path capitalized, as the old site did.
export const normalizePath = (path: string) => path.replace(/\/$/, "") || "/";

export const pageTitle = (path: string) => {
  const page = normalizePath(path);
  if (page === "/") return "";
  if (page === "/faq") return "FAQ's";
  return page.charAt(1).toUpperCase() + page.slice(2);
};

// Lowercase, hyphenated id for an in-page anchor.
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
