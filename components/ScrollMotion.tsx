"use client";

import { useEffect } from "react";

/** Shows each [data-reveal] element once it is scrolled into view, and fills [data-timeline] lines. */
export default function ScrollMotion() {
  useEffect(() => {
    const show = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-shown", "");
          show.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const collect = () => document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => show.observe(el));
    // Client-side navigation swaps the page, so new elements are picked up as they arrive.
    const pages = new MutationObserver(collect);
    pages.observe(document.getElementById("main")!, { childList: true, subtree: true });
    collect();

    let frame = 0;
    const fill = () => {
      frame = 0;
      document.querySelectorAll<HTMLElement>("[data-timeline]").forEach((line) => {
        const { top, height } = line.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - top) / height));
        line.style.setProperty("--progress", String(progress));
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(fill);
    };
    fill();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      show.disconnect();
      pages.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
