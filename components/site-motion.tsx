"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });

    const root = document.documentElement;
    const pending = document.querySelectorAll("[data-reveal]:not([data-revealed])");
    pending.forEach((element) => observer.observe(element));
    root.setAttribute("data-motion", "");
    const fallback = window.setTimeout(() => pending.forEach((element) => element.setAttribute("data-revealed", "")), 4000);
    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
