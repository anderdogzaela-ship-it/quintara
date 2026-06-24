"use client";

import { useEffect, useRef, ReactNode } from "react";

type Direction = "up" | "left" | "right" | "scale" | "none";

interface Props {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
}

const CLASS_MAP: Record<Direction, string> = {
  up: "reveal",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
  none: "reveal",
};

export default function AnimateIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function reveal() {
      if (!el) return;
      if (delay > 0) {
        setTimeout(() => el?.classList.add("visible"), delay);
      } else {
        el.classList.add("visible");
      }
    }

    let rafId: number;
    let fallbackId: ReturnType<typeof setTimeout>;
    let obs: IntersectionObserver | undefined;

    rafId = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight + 60 && rect.bottom > -60;
      if (inView) { reveal(); return; }

      obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            reveal();
            obs?.disconnect();
            clearTimeout(fallbackId);
          }
        },
        { threshold: 0, rootMargin: "0px 0px 40px 0px" }
      );
      obs.observe(el);
      fallbackId = setTimeout(() => { reveal(); obs?.disconnect(); }, 1200);
    });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackId);
      obs?.disconnect();
    };
  }, [delay]);

  return (
    <div ref={ref} className={`${CLASS_MAP[direction]} ${className}`}>
      {children}
    </div>
  );
}
