"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type FloatingWhatsAppProps = {
  message: string;
  whatsappWaMe: string;
};

/**
 * Mobile floating WhatsApp CTA.
 * Appears only on editorial reading sections (never over Hero, Consultas, Jogo Anual,
 * Métodos, Feedbacks, Contato, Footer, or any open modal/drawer) so it never covers
 * card buttons, form buttons, or footer links.
 */
export function FloatingWhatsApp({
  message,
  whatsappWaMe,
}: FloatingWhatsAppProps) {
  const [pastHero, setPastHero] = useState(false);
  const [blockedBySection, setBlockedBySection] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    const syncOverlay = () => {
      setOverlayOpen(document.documentElement.dataset.overlayOpen === "true");
    };
    syncOverlay();
    window.addEventListener("overlay-state-change", syncOverlay);

    const heroEl = document.getElementById("inicio");
    const hideTargets = Array.from(
      new Set([
        ...Array.from(
          document.querySelectorAll<HTMLElement>(
            '[data-hide-floating-wa="true"]',
          ),
        ),
        ...["consultas", "jogo-anual", "metodos", "feedbacks", "contato", "site-footer"]
          .map((id) => document.getElementById(id))
          .filter((el): el is HTMLElement => el !== null),
      ]),
    );

    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => {
            setPastHero(!entry.isIntersecting);
          },
          { threshold: 0.12 },
        )
      : null;

    if (heroEl && heroObserver) {
      heroObserver.observe(heroEl);
    }

    const visibleHideTargets = new Set<Element>();
    const hideObserver =
      hideTargets.length > 0
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  visibleHideTargets.add(entry.target);
                } else {
                  visibleHideTargets.delete(entry.target);
                }
              }
              setBlockedBySection(visibleHideTargets.size > 0);
            },
            { threshold: 0.01 },
          )
        : null;

    hideTargets.forEach((el) => hideObserver?.observe(el));

    return () => {
      window.removeEventListener("overlay-state-change", syncOverlay);
      heroObserver?.disconnect();
      hideObserver?.disconnect();
    };
  }, []);

  const visible = pastHero && !blockedBySection && !overlayOpen;
  const waUrl = buildWhatsAppUrl(message, whatsappWaMe);

  return (
    <div
      className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
        visible
          ? "visible translate-y-0 scale-100 opacity-100"
          : "invisible pointer-events-none translate-y-4 scale-95 opacity-0"
      }`}
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        aria-label="Agendar consulta pelo WhatsApp"
        className="inline-flex h-11 touch-manipulation items-center gap-2 rounded-full border border-[#b39de6]/60 bg-[#0d0b15]/95 px-4 font-label text-xs font-medium tracking-[0.14em] text-[#f2f1f6] uppercase shadow-[0_10px_30px_rgba(0,0,0,0.75),0_0_22px_rgba(179,157,230,0.24)] backdrop-blur-md transition-all duration-200 hover:border-[#b39de6] hover:bg-[#171226] active:scale-95"
      >
        <MessageCircle className="h-4 w-4 text-[#c8b6f5]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
