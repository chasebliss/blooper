// The mobile menu: the burger slides the sheet up. While it's open the page
// behind is inert and can't scroll, focus moves to the first link, and a tap
// outside, a link, or Escape closes it.
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const sheet = document.getElementById("mobile-sheet");
const pill = toggle?.closest<HTMLElement>(".mobile-nav__pill");

const isOpen = () => toggle?.getAttribute("aria-expanded") === "true";

const setOpen = (open: boolean, { restoreFocus = false } = {}) => {
  if (!toggle || !sheet || open === isOpen()) return;
  toggle.setAttribute("aria-expanded", String(open));
  sheet.classList.toggle("is-open", open);
  sheet.inert = !open;
  document.body.classList.toggle("no-scroll", open);
  for (const region of document.querySelectorAll<HTMLElement>(
    "main, footer, .mobile-bar",
  )) {
    region.inert = open;
  }
  if (open) sheet.querySelector("a")?.focus();
  else if (restoreFocus) toggle.focus();
};

export const closeMenu = () => setOpen(false);

toggle?.addEventListener("click", () => setOpen(!isOpen()));

sheet?.addEventListener("click", (event) => {
  if ((event.target as Element).closest("a")) setOpen(false);
});

document.addEventListener("click", (event) => {
  const target = event.target as Node;
  if (isOpen() && !sheet?.contains(target) && !pill?.contains(target)) {
    setOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isOpen())
    setOpen(false, { restoreFocus: true });
});
