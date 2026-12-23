"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Scroll-driven reveal via IntersectionObserver + passive scroll fallback:
 * - No global 900ms timer so below-the-fold sections genuinely reveal on scroll.
 * - Immediately visible when prefers-reduced-motion is active or element is in viewport.
 * - Never applies pointer-events-none.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const isInOrAboveViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight + 24;
    };

    if (isInOrAboveViewport()) {
      return;
    }

    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setState("visible");
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
      window.removeEventListener("resize", onScrollFallback);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
        }
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    const onScrollFallback = () => {
      if (isInOrAboveViewport()) {
        reveal();
      }
    };

    const frame = requestAnimationFrame(() => {
      if (isInOrAboveViewport()) {
        return;
      }
      setState("hidden");
      observer.observe(el);
      window.addEventListener("scroll", onScrollFallback, { passive: true });
      window.addEventListener("resize", onScrollFallback, { passive: true });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
      window.removeEventListener("resize", onScrollFallback);
    };
  }, []);

  const isHidden = state === "hidden";

  return (
    <div
      ref={ref}
      style={
        delayMs > 0 && state === "visible"
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`min-w-0 transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isHidden ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}
