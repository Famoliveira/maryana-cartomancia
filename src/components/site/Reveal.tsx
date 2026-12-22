"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Lightweight IntersectionObserver scroll reveal (once: true).
 * Never hides above-the-fold or already-passed content, includes a scroll fallback,
 * respects prefers-reduced-motion, and never uses pointer-events-none.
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
    // Only hide if strictly below the current viewport
    if (rect.top < window.innerHeight) {
      return;
    }

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setState("visible");
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
        }
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px 40px 0px",
      },
    );

    const onScrollFallback = () => {
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top < window.innerHeight + 40) {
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
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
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
      className={`transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isHidden ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}
