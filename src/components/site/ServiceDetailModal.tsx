"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Clock, MessageCircle, X } from "lucide-react";
import { LeafyBranchDivider } from "@/components/ornaments";
import { resolveServiceWhatsAppMessage } from "@/lib/normalize";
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
  const modalPanelRef = useRef<HTMLDivElement>(null);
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
        return;
      }
      if (event.key === "Tab" && modalPanelRef.current) {
        const focusables = Array.from(
          modalPanelRef.current.querySelectorAll<HTMLElement>(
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
  }, [visible, onClose]);

  if (!renderedService || typeof document === "undefined") return null;

  const descriptionParagraphs = splitParagraphs(
    renderedService.full_description || renderedService.short_description,
  );
  const exampleParagraphs = splitParagraphs(renderedService.example_text);
  const waUrl = buildWhatsAppUrl(
    resolveServiceWhatsAppMessage({
      whatsappMessage: renderedService.whatsapp_message,
      title: renderedService.title,
      kind: "consulta",
      priceCents: renderedService.price_cents,
      durationLabel: renderedService.duration_label,
    }),
    whatsappWaMe,
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar detalhes ao tocar fora"
        onClick={onClose}
        className={`fixed inset-0 cursor-pointer touch-manipulation bg-black/82 transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={modalPanelRef}
        className={`relative z-10 flex max-h-[86dvh] w-full flex-col overflow-hidden overscroll-contain rounded-t-[10px] border border-[rgba(215,211,222,0.38)] bg-[#111016] shadow-[0_24px_70px_rgba(0,0,0,0.9)] outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.14)] transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-2xl sm:rounded-[8px] ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-8 opacity-0 sm:translate-y-2 sm:scale-[0.97]"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-3 h-0.5 w-12 bg-[rgba(215,211,222,0.35)] sm:hidden"
        />

        <div className="relative border-b border-[rgba(215,211,222,0.2)] px-6 py-5 sm:px-8 sm:py-6">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="absolute top-4 right-4 inline-flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.34)] bg-[#17151f] text-[#f1eef6] transition-colors hover:border-[#b39de6] active:scale-95 sm:top-5 sm:right-5"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="min-w-0 px-10 text-center sm:px-12">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {renderedService.group_label && (
                <span className="font-label text-xs font-semibold tracking-[0.2em] text-[#b39de6] uppercase">
                  {renderedService.group_label}
                </span>
              )}
              {renderedService.duration_label && (
                <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#8a6ec4]/55 bg-[#211833] px-2.5 py-0.5 font-label text-xs tracking-[0.14em] text-[#e4e1ea] uppercase">
                  <Clock className="h-3.5 w-3.5 text-[#b39de6]" />
                  {renderedService.duration_label}
                </span>
              )}
            </div>

            <h3
              id="service-modal-title"
              className="mt-2 font-display text-[1.55rem] leading-tight tracking-[0.05em] text-[#f1eef6] uppercase sm:text-[2rem]"
            >
              {renderedService.title}
            </h3>

            <p className="price-numerals mt-2.5 text-[2.2rem] leading-none font-semibold text-[#f1eef6] sm:text-[2.45rem]">
              {formatPriceBRL(renderedService.price_cents)}
            </p>
            {renderedService.price_note && (
              <p className="mt-1.5 text-sm text-[#c6c1ce]">
                {renderedService.price_note}
              </p>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
          {descriptionParagraphs.length > 0 && (
            <div className="mx-auto max-w-[58ch] space-y-4">
              {descriptionParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="prose-book-desktop text-[1.1rem] leading-[1.72] text-[#d7d3de] sm:text-[1.1875rem] sm:leading-[1.74]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {exampleParagraphs.length > 0 && (
            <div className="mx-auto max-w-[58ch] rounded-[6px] border border-[rgba(215,211,222,0.2)] border-l-2 border-l-[#b39de6] bg-[#17151f] p-5 sm:p-6">
              <p className="prose-reading mb-2.5 font-label text-xs font-semibold tracking-[0.2em] text-[#b39de6] uppercase">
                Exemplo prático
              </p>
              <div className="space-y-3">
                {exampleParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="prose-book-desktop text-[1.06rem] leading-[1.7] text-[#d7d3de] sm:text-[1.14rem] sm:leading-[1.72]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {renderedService.positions.length > 0 && (
            <div className="mx-auto max-w-[58ch]">
              <p className="prose-reading mb-3 font-label text-xs font-semibold tracking-[0.2em] text-[#e4e1ea] uppercase">
                Pontos investigados
              </p>
              <ul className="prose-reading space-y-2.5">
                {renderedService.positions.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-[1.08rem] leading-[1.7] text-[#d7d3de]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-[10px] text-[#b39de6]"
                    >
                      ✦
                    </span>
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {renderedService.note_text && (
            <div className="prose-book-desktop mx-auto max-w-[58ch] rounded-[6px] border border-[rgba(215,211,222,0.22)] bg-[#17151f] p-4.5 text-[1.04rem] leading-[1.72] text-[#d7d3de]">
              {renderedService.note_text}
            </div>
          )}

          <div className="pt-1">
            <LeafyBranchDivider compact tone="dark" />
          </div>
        </div>

        <div className="border-t border-[rgba(215,211,222,0.2)] bg-[#08080a] px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[rgba(215,211,222,0.48)] bg-[#17151f] px-6 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#f1eef6] uppercase transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#211833]"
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
