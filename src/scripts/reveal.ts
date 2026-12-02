// Adds .is-in to each [data-reveal] once it scrolls into view. data-threshold
// sets how much must show first. Runs on every page the router brings in,
// and lets go of the last page's elements first.
let observers: IntersectionObserver[] = [];

const watch = () => {
  for (const observer of observers) observer.disconnect();
  const byThreshold = new Map<number, IntersectionObserver>();

  for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
    const threshold = Number(el.dataset.threshold ?? 0.2);
    let observer = byThreshold.get(threshold);
    if (!observer) {
      const created = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-in");
            created.unobserve(entry.target);
          }
        },
        { threshold },
      );
      byThreshold.set(threshold, created);
      observer = created;
    }
    observer.observe(el);
  }

  observers = [...byThreshold.values()];
};

document.addEventListener("astro:page-load", watch);
