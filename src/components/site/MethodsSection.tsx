"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import {
  BaroqueCorner,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import { ServiceDetailModal } from "@/components/site/ServiceDetailModal";
import { resolveServiceWhatsAppMessage } from "@/lib/normalize";
import type { NormalizedService } from "@/lib/queries/public-site";
import { buildWhatsAppUrl, formatPriceBRL } from "@/lib/whatsapp";

type MethodsSectionProps = {
  id: string;
  roman: string;
  title: string;
  lede?: string | null;
  services: NormalizedService[];
  whatsappWaMe: string;
};

function renderLedeWithFaqLink(lede: string, onOpenFaq12: () => void) {
  const match = lede.match(/(pergunta 12(?:\s+das\s+dúvidas)?)/i);
  if (!match || match.index === undefined) {
    return lede;
  }

  const before = lede.slice(0, match.index);
  const phrase = match[0];
  const after = lede.slice(match.index + phrase.length);

  return (
    <>
      {before}
      <button
        type="button"
        onClick={onOpenFaq12}
        className="inline-flex min-h-11 -my-2 cursor-pointer touch-manipulation items-center py-2 font-medium text-[#e4e1ea] underline decoration-[#b39de6]/80 underline-offset-4 transition-colors duration-200 hover:text-[#f1eef6] hover:decoration-[#f1eef6]"
      >
        {phrase}
      </button>
      {after}
    </>
  );
}

export function MethodsSection({
  id,
  roman,
  title,
  lede,
  services,
  whatsappWaMe,
}: MethodsSectionProps) {
  const [selectedService, setSelectedService] =
    useState<NormalizedService | null>(null);

  if (services.length === 0) return null;

  const handleOpenFaq12 = () => {
    window.dispatchEvent(
      new CustomEvent("open-faq-item", { detail: { questionNumber: 12 } }),
    );
    const target =
      document.getElementById("faq-item-12") ??
      document.getElementById("perguntas");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id={id}
      data-hide-floating-wa="true"
      className="relative scroll-mt-[80px] border-t border-[rgba(215,211,222,0.14)] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <div className="mx-auto max-w-6xl min-w-0">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} tone="dark" />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-[56ch] text-center text-[1.08rem] leading-[1.72] text-[#c6c1ce] sm:text-[1.14rem]">
              {renderLedeWithFaqLink(lede, handleOpenFaq12)}
            </p>
          )}
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-13 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service, index) => {
            const waUrl = buildWhatsAppUrl(
              resolveServiceWhatsAppMessage({
                whatsappMessage: service.whatsapp_message,
                title: service.title,
                kind: "metodo",
                priceCents: service.price_cents,
                durationLabel: service.duration_label,
              }),
              whatsappWaMe,
            );
            const hasExtraModalContent = Boolean(
              service.full_description?.trim() ||
                service.example_text?.trim() ||
                service.note_text?.trim(),
            );

            return (
              <Reveal key={service.id} delayMs={(index % 3) * 55}>
                <article className="group relative flex h-full min-w-0 flex-col justify-between rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-6.5 outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#b39de6]/60 sm:p-7">
                  <BaroqueCorner position="tl" size="sm" tone="dark" />
                  <BaroqueCorner position="tr" size="sm" tone="dark" />
                  <BaroqueCorner position="bl" size="sm" tone="dark" />
                  <BaroqueCorner position="br" size="sm" tone="dark" />

                  <div className="relative z-10 flex min-w-0 flex-1 flex-col">
                    <h3 className="text-center font-display text-[1.4rem] leading-snug tracking-[0.06em] text-[#f1eef6] uppercase sm:text-[1.5rem]">
                      {service.title}
                    </h3>

                    <div className="my-3.5">
                      <LeafyBranchDivider compact tone="dark" />
                    </div>

                    {service.short_description && (
                      <p className="prose-reading text-[1.06rem] leading-[1.7] text-[#d7d3de]">
                        {service.short_description}
                      </p>
                    )}

                    {service.positions.length > 0 && (
                      <ul className="prose-reading mt-4 flex-1 space-y-2.5 border-t border-[rgba(215,211,222,0.16)] pt-4">
                        {service.positions.map((position, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[1.02rem] leading-[1.64] text-[#c6c1ce]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 shrink-0 text-[10px] text-[#b39de6]"
                            >
                              ✦
                            </span>
                            <span className="min-w-0">{position}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative z-10 mt-6 border-t border-[rgba(215,211,222,0.18)] pt-4 text-center">
                    <p className="price-numerals text-[2.4rem] leading-none font-semibold tracking-tight text-[#f1eef6] sm:text-[2.5rem]">
                      {formatPriceBRL(service.price_cents)}
                    </p>
                    {service.duration_label && (
                      <p className="mt-1.5 font-label text-xs tracking-[0.14em] text-[#c6c1ce] uppercase">
                        {service.duration_label}
                      </p>
                    )}

                    <div
                      className={`mt-4 grid gap-2.5 ${
                        hasExtraModalContent ? "grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {hasExtraModalContent && (
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#0d0c12] px-3 py-2.5 font-label text-xs font-medium tracking-[0.14em] text-[#d7d3de] uppercase transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#17151f] hover:text-[#f1eef6] active:scale-[0.98]"
                        >
                          Saiba mais
                        </button>
                      )}

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-[rgba(215,211,222,0.45)] bg-[#17151f] px-4 py-2.5 font-label text-xs font-medium tracking-[0.16em] text-[#f1eef6] uppercase transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#211833] active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#b39de6]" />
                        <span>{service.cta_label || "Agendar"}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-15 sm:mt-18">
          <LeafyBranchDivider tone="dark" />
        </Reveal>
      </div>

      <ServiceDetailModal
        service={selectedService}
        whatsappWaMe={whatsappWaMe}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
