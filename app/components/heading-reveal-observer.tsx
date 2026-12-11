"use client";

import { useEffect } from "react";

export default function HeadingRevealObserver() {
  useEffect(() => {
    const headings = document.querySelectorAll<HTMLElement>(
      "[data-heading-reveal]",
    );
    const sections = document.querySelectorAll<HTMLElement>(
      "[data-section-reveal]",
    );
    const targets = [...Array.from(headings), ...Array.from(sections)];

    headings.forEach((heading) => heading.classList.add("heading-reveal"));
    sections.forEach((section) => section.classList.add("section-reveal"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      headings.forEach((heading) =>
        heading.classList.add("heading-reveal--visible"),
      );
      sections.forEach((section) =>
        section.classList.add("section-reveal--visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const visibleClass = entry.target.hasAttribute("data-heading-reveal")
            ? "heading-reveal--visible"
            : "section-reveal--visible";
          entry.target.classList.add(visibleClass);
          currentObserver.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.1,
      },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return null;
}
