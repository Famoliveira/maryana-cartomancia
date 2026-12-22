"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * WebView-safe scroll reveal:
 * - threshold 0.01, rootMargin "0px 0px -24px 0px"
 * - scroll fallback + 900ms hard safety fallback so nothing can ever stay at opacity: 0
 * - respects prefers-reduced-motion and never applies pointer-events-none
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

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      return;
    }

    let revealed = false;
    let fallbackTimer: number | null = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setState("visible");
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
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
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top < window.innerHeight + 60) {
        reveal();
      }
    };

    const frame = requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        return;
      }
      setState("hidden");
      observer.observe(el);
      window.addEventListener("scroll", onScrollFallback, { passive: true });
      // Hard 900ms safety fallback guarantees no block ever remains invisible in mobile WebViews
      fallbackTimer = window.setTimeout(reveal, 900);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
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
