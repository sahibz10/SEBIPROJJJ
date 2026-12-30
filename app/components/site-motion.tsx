"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type SiteMotionProps = {
  children: ReactNode;
};

const revealTargets =
  "main section, main section article, main .faq-list > details, main .steps-list > li";

export default function SiteMotion({ children }: SiteMotionProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = [...document.querySelectorAll<HTMLElement>(revealTargets)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("site-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -28px 0px", threshold: 0.08 },
    );

    targets.forEach((target, index) => {
      target.style.setProperty(
        "--site-reveal-delay",
        `${(index % 4) * 55}ms`,
      );
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.classList.remove("site-revealed");
        target.style.removeProperty("--site-reveal-delay");
      });
    };
  }, [pathname]);

  return <>{children}</>;
}
