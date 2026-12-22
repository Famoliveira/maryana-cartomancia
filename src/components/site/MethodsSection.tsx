"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import {
  CelestialMarginStars,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import { ServiceDetailModal } from "@/components/site/ServiceDetailModal";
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
        className="inline cursor-pointer touch-manipulation border-b border-[#b39de6]/70 font-medium text-[#e6dcfa] transition-colors duration-200 hover:border-[#efefef] hover:text-white"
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
      className="relative scroll-mt-[80px] border-t border-[#c9c9c9]/14 bg-[#090909]/65 px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <CelestialMarginStars />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#efefef] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-[56ch] text-center text-[1.08rem] leading-[1.74] text-[#c4c4c4] sm:text-[1.14rem]">
              {renderLedeWithFaqLink(lede, handleOpenFaq12)}
            </p>
          )}
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-13 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service, index) => {
            const waUrl = buildWhatsAppUrl(
              service.whatsapp_message ||
                `Oi! Vim pelo site e quero agendar: ${service.title}.`,
              whatsappWaMe,
            );
            const hasExtraModalContent = Boolean(
              service.full_description?.trim() ||
                service.example_text?.trim() ||
                service.note_text?.trim(),
            );

            return (
              <Reveal key={service.id} delayMs={(index % 3) * 60}>
                <article className="group relative flex h-full flex-col justify-between rounded-[8px] border border-[#c9c9c9]/30 bg-[#080808] p-6.5 outline outline-1 -outline-offset-[6px] outline-[#c9c9c9]/12 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#b39de6]/50 sm:p-7">
                  <div className="relative z-10 flex flex-1 flex-col">
                    <h3 className="text-center font-display text-[1.42rem] leading-snug tracking-[0.06em] text-[#efefef] uppercase sm:text-[1.52rem]">
                      {service.title}
                    </h3>

                    <div className="my-3.5">
                      <LeafyBranchDivider compact />
                    </div>

                    {service.short_description && (
                      <p className="prose-reading text-[1.06rem] leading-[1.7] text-[#d4d4d4]">
                        {service.short_description}
                      </p>
                    )}

                    {service.positions.length > 0 && (
                      <ul className="prose-reading mt-4 flex-1 space-y-2.5 border-t border-[#c9c9c9]/16 pt-4">
                        {service.positions.map((position, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[1.02rem] leading-[1.64] text-[#c9c9c9]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 shrink-0 text-[10px] text-[#b39de6]"
                            >
                              ✦
                            </span>
                            <span>{position}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Price + onyx/silver CTA */}
                  <div className="relative z-10 mt-6 border-t border-[#c9c9c9]/20 pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="price-numerals text-[2.25rem] leading-none font-semibold text-[#efefef]">
                        {formatPriceBRL(service.price_cents)}
                      </p>
                      {service.duration_label && (
                        <span className="font-label text-xs tracking-[0.14em] text-[#ababab] uppercase">
                          {service.duration_label}
                        </span>
                      )}
                    </div>

                    <div
                      className={`mt-4 grid gap-2.5 ${
                        hasExtraModalContent ? "grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {hasExtraModalContent && (
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[#c9c9c9]/32 bg-[#0b0b0b] px-3 py-2.5 font-label text-xs font-medium tracking-[0.14em] text-[#d4d4d4] uppercase transition-colors duration-200 hover:border-[#b39de6]/70 hover:bg-white/[0.06] hover:text-[#efefef] active:scale-[0.98]"
                        >
                          Saiba mais
                        </button>
                      )}

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-[#c9c9c9]/50 bg-[#0e0e0e] px-4 py-2.5 font-label text-xs font-medium tracking-[0.16em] text-[#efefef] uppercase transition-colors duration-200 hover:border-[#b39de6]/80 hover:bg-white/[0.06] active:scale-[0.98]"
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
          <LeafyBranchDivider />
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
