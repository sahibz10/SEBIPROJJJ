"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ScrollRevealGroupProps = {
  children: ReactNode;
  className: string;
};

export default function ScrollRevealGroup({
  children,
  className,
}: ScrollRevealGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const items = [...group.querySelectorAll<HTMLElement>("[data-reveal]")];
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -36px 0px", threshold: 0.12 },
    );

    items.forEach((item) => {
      item.classList.add("reveal-pending");
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={groupRef}>
      {children}
    </div>
  );
}
