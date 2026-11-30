import { useEffect, useRef } from "react";

/**
 * Fades sections in as they scroll into view. Progressive enhancement: the
 * prerendered page is fully visible, and only elements still below the fold
 * when the page hydrates are hidden and revealed. Reduced motion skips it.
 */
export function useReveal<T extends HTMLElement>() {
  const root = useRef<T>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(element.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((target) => {
      // Never hide something already on screen or above the viewport.
      if (target.getBoundingClientRect().top < window.innerHeight) target.classList.add("is-visible");
      else observer.observe(target);
    });
    element.classList.add("reveal-ready");

    return () => {
      observer.disconnect();
      element.classList.remove("reveal-ready");
    };
  }, []);

  return root;
}
