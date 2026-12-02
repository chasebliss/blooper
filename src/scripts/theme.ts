// The theme buttons flip between dark and light and remember the choice
// under the same localStorage key next-themes used.
const root = document.documentElement;
const buttons = document.querySelectorAll("[data-theme-toggle]");

const apply = (theme: string | null) => {
  root.dataset.theme = theme === "light" ? "light" : "dark";
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  }
};

apply(root.dataset.theme ?? null);

for (const button of buttons) {
  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the theme still changes for this page.
    }
  });
}

// The router replaces <html>'s attributes with the next page's, so carry the
// theme and the script flag over before it paints.
document.addEventListener("astro:before-swap", (event) => {
  const next = (event as Event & { newDocument: Document }).newDocument
    .documentElement;
  next.dataset.theme = root.dataset.theme;
  next.classList.add("js");
});

window.addEventListener("storage", (event) => {
  if (event.key === "theme") apply(event.newValue);
});
