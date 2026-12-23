"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { MonogramMQ } from "@/components/ornaments";

export type NavItem = {
  id: string;
  label: string;
};

type SiteHeaderProps = {
  brandName: string;
  brandSubtitle: string;
  navItems: NavItem[];
};

const DRAWER_TRANSITION_MS = 300;

export function SiteHeader({
  brandName,
  brandSubtitle,
  navItems,
}: SiteHeaderProps) {
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>(navItems[0]?.id ?? "inicio");

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openRafRef = useRef<number | null>(null);
  const navLockRef = useRef<{
    targetId: string;
    timerId: number;
    cleanup: () => void;
  } | null>(null);

  const clearNavLock = useCallback(() => {
    if (navLockRef.current) {
      window.clearTimeout(navLockRef.current.timerId);
      navLockRef.current.cleanup();
      navLockRef.current = null;
    }
  }, []);

  const openDrawer = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    setDrawerMounted(true);
    openRafRef.current = requestAnimationFrame(() => {
      openRafRef.current = requestAnimationFrame(() => {
        setDrawerVisible(true);
        openRafRef.current = null;
      });
    });
  }, []);

  const closeDrawer = useCallback((restoreFocus = true) => {
    if (openRafRef.current) {
      cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    setDrawerVisible(false);
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDrawerMounted(false);
      closeTimerRef.current = null;
      if (restoreFocus) {
        menuButtonRef.current?.focus();
      }
    }, DRAWER_TRANSITION_MS);
  }, []);

  const scrollToSection = useCallback(
    (targetId: string) => {
      clearNavLock();
      setActiveId(targetId);

      const unlock = () => {
        clearNavLock();
      };

      const handleScrollEnd = () => {
        unlock();
      };

      window.addEventListener("scrollend", handleScrollEnd, { once: true });
      const timerId = window.setTimeout(unlock, 1100);
      navLockRef.current = {
        targetId,
        timerId,
        cleanup: () => window.removeEventListener("scrollend", handleScrollEnd),
      };

      if (targetId === navItems[0]?.id) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }

      if (window.location.hash !== `#${targetId}`) {
        window.history.replaceState(null, "", `#${targetId}`);
      }
    },
    [clearNavLock, navItems],
  );

  // Calibrated scroll spy respecting programmatic anchor lock & top/bottom edges
  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    if (ids.length === 0) return;

    let rafId = 0;

    const computeActive = () => {
      if (navLockRef.current) return;

      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportH = window.innerHeight;

      if (scrollY < 96) {
        setActiveId(ids[0]);
        return;
      }

      if (scrollY + viewportH >= docHeight - 48) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      const headerOffset = window.innerWidth >= 1280 ? 124 : 112;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= headerOffset) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearNavLock();
    };
  }, [navItems, clearNavLock]);

  useEffect(() => {
    if (!drawerVisible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.overlayOpen = "true";
    window.dispatchEvent(new CustomEvent("overlay-state-change"));

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer(true);
        return;
      }
      if (event.key === "Tab" && drawerPanelRef.current) {
        const focusables = Array.from(
          drawerPanelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      delete document.documentElement.dataset.overlayOpen;
      window.dispatchEvent(new CustomEvent("overlay-state-change"));
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerVisible, closeDrawer]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
      if (openRafRef.current) {
        cancelAnimationFrame(openRafRef.current);
      }
    };
  }, []);

  const handleDesktopNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    scrollToSection(id);
  };

  const handleMobileNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    closeDrawer(false);
    window.setTimeout(() => {
      scrollToSection(id);
    }, 120);
  };

  return (
    <>
      {/* Constant dark header with classic double silver border */}
      <header className="fixed inset-x-0 top-0 z-50 border-b-4 border-double border-[rgba(215,211,222,0.28)] bg-[rgba(8,8,10,0.94)]">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-3.5 sm:gap-3 sm:px-6 xl:h-[80px] xl:gap-4 xl:px-8">
          <a
            href="#inicio"
            onClick={(e) =>
              handleDesktopNavClick(e, navItems[0]?.id ?? "inicio")
            }
            className="group flex min-w-0 touch-manipulation items-center gap-2 sm:gap-2.5 xl:shrink-0 xl:gap-3"
          >
            <MonogramMQ className="h-9 w-9 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 sm:h-11 sm:w-11" />
            <div className="min-w-0 leading-tight xl:shrink-0">
              <span className="block whitespace-nowrap font-logo text-[1.06rem] tracking-[0.015em] text-[#f1eef6] sm:text-[1.28rem]">
                {brandName}
              </span>
              <span className="block whitespace-nowrap font-cormorant text-[0.68rem] font-medium tracking-[0.11em] text-[#c6c1ce] uppercase sm:text-[0.82rem] sm:tracking-[0.18em]">
                {brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop horizontal navigation (xl+ so 980px/1024px use crisp drawer with zero squeeze) */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 xl:flex"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleDesktopNavClick(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative shrink-0 touch-manipulation whitespace-nowrap px-2.5 py-2.5 font-label text-[13px] font-medium tracking-[0.12em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-[#f1eef6]"
                      : "text-[#c6c1ce] hover:text-[#f1eef6]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-2 bottom-1 h-[2px] origin-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-x-100 bg-[#b39de6] opacity-100"
                        : "scale-x-0 bg-[#c6c1ce]/70 opacity-0 group-hover:scale-x-75 group-hover:opacity-70"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Animated hamburger trigger (mobile + tablet up to xl — 48x48px touch target) */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (drawerMounted && drawerVisible) {
                closeDrawer(true);
              } else {
                openDrawer();
              }
            }}
            aria-label={
              drawerVisible
                ? "Fechar menu de navegação"
                : "Abrir menu de navegação"
            }
            aria-expanded={drawerVisible}
            aria-controls="mobile-nav-drawer"
            className="relative z-10 inline-flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation select-none flex-col items-center justify-center gap-[5px] rounded-[6px] border border-[rgba(215,211,222,0.36)] bg-[#111016] text-[#f1eef6] transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#17151f] active:scale-95 xl:hidden"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none block h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerVisible ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none block h-[1.5px] w-5 bg-current transition-all duration-200 ${
                drawerVisible ? "scale-x-0 opacity-0" : "opacity-100"
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none block h-[1.5px] w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerVisible ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fixed header spacer */}
      <div aria-hidden="true" className="h-[76px] xl:h-[84px]" />

      {/* Mobile/Tablet Drawer rendered in Portal above all stacking contexts */}
      {drawerMounted &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            id="mobile-nav-drawer"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Fechar menu ao tocar fora"
              onClick={() => closeDrawer(true)}
              className={`fixed inset-0 cursor-pointer touch-manipulation bg-black/80 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerVisible ? "opacity-100" : "opacity-0"
              }`}
            />

            <div
              ref={drawerPanelRef}
              className={`fixed inset-y-0 right-0 z-10 flex w-full max-w-[min(330px,88vw)] flex-col overscroll-contain border-l border-[rgba(215,211,222,0.28)] bg-[#08080a] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerVisible ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[rgba(215,211,222,0.2)] px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <MonogramMQ className="h-9 w-9 shrink-0" />
                  <div className="min-w-0 leading-tight">
                    <p className="truncate font-logo text-[1.1rem] text-[#f1eef6]">
                      {brandName}
                    </p>
                    <p className="font-cormorant text-xs tracking-[0.2em] text-[#a7a1b3] uppercase">
                      Índice do Grimório
                    </p>
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => closeDrawer(true)}
                  aria-label="Fechar menu"
                  className="inline-flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.34)] bg-[#111016] text-[#f1eef6] transition-colors hover:border-[#b39de6] hover:bg-[#17151f] active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav
                aria-label="Seções do site"
                className="flex-1 overflow-y-auto overscroll-contain px-5 py-6"
              >
                <ul className="divide-y divide-[rgba(215,211,222,0.12)]">
                  {navItems.map((item, index) => {
                    const isActive = activeId === item.id;
                    return (
                      <li
                        key={item.id}
                        style={{
                          transitionDelay: drawerVisible
                            ? `${35 + index * 25}ms`
                            : "0ms",
                        }}
                        className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          drawerVisible
                            ? "translate-x-0 opacity-100"
                            : "translate-x-4 opacity-0"
                        }`}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => handleMobileNavClick(e, item.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`flex min-h-12 touch-manipulation items-center justify-between rounded-[6px] px-3 py-3.5 font-label text-sm font-medium tracking-[0.16em] uppercase transition-colors ${
                            isActive
                              ? "bg-[#211833]/75 text-[#f1eef6]"
                              : "text-[#d7d3de] hover:bg-[#17151f] hover:text-[#f1eef6]"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                isActive
                                  ? "bg-[#b39de6]"
                                  : "bg-[rgba(215,211,222,0.3)]"
                              }`}
                            />
                            <span>{item.label}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`text-[10px] ${
                              isActive ? "text-[#b39de6]" : "text-[#a7a1b3]"
                            }`}
                          >
                            ✦
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="border-t-4 border-double border-[rgba(215,211,222,0.22)] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-center">
                <p className="font-cormorant text-sm tracking-[0.2em] text-[#a7a1b3] uppercase">
                  {brandSubtitle}
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
