"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Clock, MessageCircle, X } from "lucide-react";
import type { NormalizedService } from "@/lib/queries/public-site";
import { splitParagraphs } from "@/lib/text-format";
import { buildWhatsAppUrl, formatPriceBRL } from "@/lib/whatsapp";

type ServiceDetailModalProps = {
  service: NormalizedService | null;
  whatsappWaMe: string;
  onClose: () => void;
};

const EXIT_MS = 260;

export function ServiceDetailModal({
  service,
  whatsappWaMe,
  onClose,
}: ServiceDetailModalProps) {
  const [renderedService, setRenderedService] =
    useState<NormalizedService | null>(service);
  const [visible, setVisible] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prevActiveRef = useRef<HTMLElement | null>(null);

  // Sync mount & smooth enter/exit transitions
  useEffect(() => {
    if (service) {
      prevActiveRef.current = document.activeElement as HTMLElement | null;
      const openFrame = requestAnimationFrame(() => {
        setRenderedService(service);
        requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => cancelAnimationFrame(openFrame);
    }

    const hideFrame = requestAnimationFrame(() => {
      setVisible(false);
    });
    const timer = window.setTimeout(() => {
      setRenderedService(null);
      prevActiveRef.current?.focus?.();
    }, EXIT_MS);

    return () => {
      cancelAnimationFrame(hideFrame);
      window.clearTimeout(timer);
    };
  }, [service]);

  // Body scroll lock & Esc close tied to visible so scroll unlocks immediately on close
  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.overlayOpen = "true";
    window.dispatchEvent(new CustomEvent("overlay-state-change"));

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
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
  }, [visible, onClose]);

  if (!renderedService || typeof document === "undefined") return null;

  const descriptionParagraphs = splitParagraphs(
    renderedService.full_description || renderedService.short_description,
  );
  const exampleParagraphs = splitParagraphs(renderedService.example_text);
  const waUrl = buildWhatsAppUrl(
    renderedService.whatsapp_message ||
      `Oi! Vim pelo site e quero agendar: ${renderedService.title}.`,
    whatsappWaMe,
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      {/* Backdrop fade (button guarantees reliable iOS Safari tap-to-close) */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar detalhes ao tocar fora"
        onClick={onClose}
        className={`fixed inset-0 cursor-pointer touch-manipulation bg-black/82 backdrop-blur-sm transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Mobile slide-up sheet / Desktop scale+fade modal */}
      <div
        className={`relative z-10 flex max-h-[86dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-white/16 bg-[#0a090f] shadow-[0_24px_70px_rgba(0,0,0,0.88)] transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-2xl sm:rounded-2xl ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-8 opacity-0 sm:translate-y-2 sm:scale-[0.97]"
        }`}
      >
        {/* Subtle handle bar on mobile */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2.5 h-1 w-11 rounded-full bg-white/25 sm:hidden"
        />

        {/* Sticky modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/12 px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {renderedService.group_label && (
                <span className="font-label text-xs font-medium tracking-[0.18em] text-[#c8b6f5] uppercase">
                  {renderedService.group_label}
                </span>
              )}
              {renderedService.duration_label && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#b39de6]/40 bg-[#b39de6]/12 px-3 py-0.5 font-label text-xs tracking-[0.12em] text-[#e8defd] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  {renderedService.duration_label}
                </span>
              )}
            </div>

            <h3
              id="service-modal-title"
              className="mt-1.5 font-display text-[1.75rem] leading-tight text-[#f2f1f6] sm:text-[2.1rem]"
            >
              {renderedService.title}
            </h3>

            <p className="price-numerals mt-1.5 text-[1.9rem] leading-none font-semibold text-[#f2f1f6] sm:text-[2.1rem]">
              {formatPriceBRL(renderedService.price_cents)}
              {renderedService.price_note && (
                <span className="ml-2 font-body text-sm font-normal text-[#c2c0ca]">
                  — {renderedService.price_note}
                </span>
              )}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-white/14 bg-[#14121d] text-[#ededf2] transition-colors hover:border-[#b39de6]/70 hover:text-white active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable reading area — strictly left-aligned */}
        <div className="prose-left flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {descriptionParagraphs.length > 0 && (
            <div className="space-y-4">
              {descriptionParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[1.0625rem] leading-[1.74] text-[#dad8e0] sm:text-[1.125rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {exampleParagraphs.length > 0 && (
            <div className="rounded-xl border border-[#b39de6]/28 bg-[#120f1c]/85 p-4.5 sm:p-5.5">
              <p className="mb-2.5 font-label text-xs font-semibold tracking-[0.18em] text-[#d5c7f7] uppercase">
                Exemplo prático
              </p>
              <div className="space-y-3">
                {exampleParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[1.03rem] leading-[1.72] text-[#dad8e0] sm:text-[1.08rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {renderedService.positions.length > 0 && (
            <div>
              <p className="mb-3 font-label text-xs font-semibold tracking-[0.18em] text-[#e8e3f6] uppercase">
                Pontos investigados
              </p>
              <ul className="space-y-2.5">
                {renderedService.positions.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-[1.03rem] leading-[1.68] text-[#d6d4dc]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-[10px] text-[#b39de6]"
                    >
                      ✦
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {renderedService.note_text && (
            <div className="rounded-xl border border-white/14 bg-white/[0.03] p-4 text-[0.98rem] leading-[1.7] text-[#cac8d2]">
              {renderedService.note_text}
            </div>
          )}
        </div>

        {/* Sticky footer CTA */}
        <div className="border-t border-white/12 bg-[#08070d] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg border border-[#e8e8e8]/50 bg-gradient-to-b from-[#211c2e] to-[#12101a] px-6 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f2f1f6] uppercase transition-all duration-200 hover:border-[#b39de6] hover:text-white"
          >
            <MessageCircle className="h-4 w-4 text-[#c8b6f5]" />
            <span>{renderedService.cta_label || "Agendar pelo WhatsApp"}</span>
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
