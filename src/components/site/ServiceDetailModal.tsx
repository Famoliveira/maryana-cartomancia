"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Clock, MessageCircle, X } from "lucide-react";
import { LeafyBranchDivider } from "@/components/ornaments";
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
      {/* Backdrop fade */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar detalhes ao tocar fora"
        onClick={onClose}
        className={`fixed inset-0 cursor-pointer touch-manipulation bg-black/84 backdrop-blur-sm transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Open Grimoire Page modal / bottom sheet — pure obsidian & double silver frame */}
      <div
        className={`relative z-10 flex max-h-[86dvh] w-full flex-col overflow-hidden rounded-t-[10px] border border-[#c9c9c9]/42 bg-[#080808] shadow-[0_24px_70px_rgba(0,0,0,0.92)] outline outline-1 -outline-offset-[6px] outline-[#c9c9c9]/14 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-2xl sm:rounded-[8px] ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-8 opacity-0 sm:translate-y-2 sm:scale-[0.97]"
        }`}
      >
        {/* Subtle handle bar on mobile */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-3 h-0.5 w-12 bg-[#c9c9c9]/35 sm:hidden"
        />

        {/* Sticky modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#c9c9c9]/22 px-6 py-5 sm:px-8 sm:py-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              {renderedService.group_label && (
                <span className="font-label text-xs font-medium tracking-[0.2em] text-[#cbbaf1] uppercase">
                  {renderedService.group_label}
                </span>
              )}
              {renderedService.duration_label && (
                <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#c9c9c9]/35 bg-[#0e0e0e] px-2.5 py-0.5 font-label text-xs tracking-[0.14em] text-[#e4e4e4] uppercase">
                  <Clock className="h-3.5 w-3.5 text-[#b39de6]" />
                  {renderedService.duration_label}
                </span>
              )}
            </div>

            <h3
              id="service-modal-title"
              className="mt-2 font-display text-[1.65rem] leading-tight tracking-[0.05em] text-[#efefef] uppercase sm:text-[2rem]"
            >
              {renderedService.title}
            </h3>

            <p className="price-numerals mt-2 text-[2rem] leading-none font-semibold text-[#efefef] sm:text-[2.2rem]">
              {formatPriceBRL(renderedService.price_cents)}
              {renderedService.price_note && (
                <span className="ml-2 font-body text-sm font-normal text-[#ababab]">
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
            className="inline-flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[#c9c9c9]/38 bg-[#0e0e0e] text-[#efefef] transition-colors hover:border-[#b39de6]/75 hover:bg-white/[0.06] active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable reading area — strictly left-aligned EB Garamond */}
        <div className="prose-reading flex-1 space-y-5 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          {descriptionParagraphs.length > 0 && (
            <div className="max-w-[58ch] space-y-4">
              {descriptionParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {exampleParagraphs.length > 0 && (
            <div className="rounded-[6px] border border-[#c9c9c9]/22 border-l-2 border-l-[#b39de6]/75 bg-[#0d0d0d] p-5 sm:p-6">
              <p className="mb-2.5 font-label text-xs font-semibold tracking-[0.2em] text-[#cbbaf1] uppercase">
                Exemplo prático
              </p>
              <div className="max-w-[56ch] space-y-3">
                {exampleParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[1.08rem] leading-[1.74] text-[#d4d4d4] sm:text-[1.14rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {renderedService.positions.length > 0 && (
            <div>
              <p className="mb-3 font-label text-xs font-semibold tracking-[0.2em] text-[#e4e4e4] uppercase">
                Pontos investigados
              </p>
              <ul className="max-w-[58ch] space-y-2.5">
                {renderedService.positions.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-[1.08rem] leading-[1.7] text-[#d4d4d4]"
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
            <div className="rounded-[6px] border border-[#c9c9c9]/25 bg-[#0c0c0c] p-4.5 text-[1.03rem] leading-[1.72] text-[#c9c9c9]">
              {renderedService.note_text}
            </div>
          )}

          <div className="pt-1">
            <LeafyBranchDivider compact />
          </div>
        </div>

        {/* Sticky footer CTA in onyx & silver */}
        <div className="border-t border-[#c9c9c9]/22 bg-[#070707] px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#c9c9c9]/55 bg-[#0e0e0e] px-6 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#efefef] uppercase transition-colors duration-200 hover:border-[#b39de6]/80 hover:bg-white/[0.06]"
          >
            <MessageCircle className="h-4 w-4 text-[#b39de6]" />
            <span>{renderedService.cta_label || "Agendar pelo WhatsApp"}</span>
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
