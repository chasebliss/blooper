// The navs persist across page changes, so when a new page arrives this moves
// the current-page underline and the mobile bar's page title to it, and
// closes the mobile menu.
import { normalizePath, pageTitle } from "../data/site";
import { closeMenu } from "./menu";

const mark = (link: HTMLAnchorElement, here: boolean) => {
  if (here) link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
  (link.closest(".desktop-nav__item") ?? link).classList.toggle(
    "is-active",
    here,
  );
};

document.addEventListener("astro:page-load", () => {
  const path = normalizePath(location.pathname);

  for (const link of document.querySelectorAll<HTMLAnchorElement>(
    ".desktop-nav__item a, .mobile-nav__sheet a",
  )) {
    mark(link, link.getAttribute("href") === path);
  }

  const title = document.querySelector("[data-route-title]");
  if (title) title.textContent = pageTitle(path);

  closeMenu();
});

// The drop-in plays once, on the first page. Moving the persisted nav into
// the next page could restart it, so it's switched off before the first swap.
document.addEventListener("astro:before-swap", () => {
  document.querySelector(".desktop-nav")?.classList.add("is-settled");
});
