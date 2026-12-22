"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { LeafyBranchDivider, LunarChapterMark } from "@/components/ornaments";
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
        className="inline cursor-pointer border-b border-[#b39de6]/70 font-medium text-[#e4dafc] transition-colors duration-200 hover:border-[#f2f1f6] hover:text-white"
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
      className="scroll-mt-[76px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[84px] lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[2.15rem] leading-tight text-[#f2f1f6] sm:text-[2.75rem]">
            {title}
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-2xl text-center text-[1.03rem] leading-[1.72] text-[#c4c2cc] sm:text-[1.1rem]">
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
              <Reveal key={service.id} delayMs={(index % 3) * 65}>
                <article className="group relative flex h-full flex-col justify-between rounded-xl border border-white/15 bg-gradient-to-b from-[#0d0c12] to-[#07070a] p-6 shadow-[0_12px_34px_rgba(0,0,0,0.46)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#b39de6]/50 hover:shadow-[0_18px_44px_rgba(0,0,0,0.58),0_0_22px_rgba(179,157,230,0.1)] sm:p-7">
                  {/* Delicate double inner frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[6px] rounded-lg border border-white/[0.06]"
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <h3 className="text-center font-display text-[1.6rem] leading-snug text-[#f2f1f6] sm:text-[1.72rem]">
                      {service.title}
                    </h3>

                    <div className="my-3.5">
                      <LeafyBranchDivider compact />
                    </div>

                    {service.short_description && (
                      <p className="prose-left text-[1rem] leading-[1.68] text-[#d4d2dc] sm:text-[1.04rem]">
                        {service.short_description}
                      </p>
                    )}

                    {service.positions.length > 0 && (
                      <ul className="prose-left mt-4 flex-1 space-y-2.5 border-t border-white/[0.08] pt-4">
                        {service.positions.map((position, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[0.96rem] leading-[1.6] text-[#c8c6d0]"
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

                  {/* Price + CTA */}
                  <div className="relative z-10 mt-6 border-t border-white/[0.09] pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="price-numerals text-[2.2rem] leading-none font-semibold text-[#f6f5fa]">
                        {formatPriceBRL(service.price_cents)}
                      </p>
                      {service.duration_label && (
                        <span className="font-label text-xs tracking-[0.14em] text-[#c2c0ca] uppercase">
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
                          className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-white/18 bg-white/[0.04] px-3 py-2.5 font-label text-xs font-medium tracking-[0.12em] text-[#e6e4ee] uppercase transition-all duration-200 hover:border-[#b39de6]/65 hover:text-white active:scale-[0.98]"
                        >
                          Saiba mais
                        </button>
                      )}

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-lg border border-[#e8e8e8]/42 bg-gradient-to-b from-[#1e1b29] to-[#110f18] px-4 py-2.5 font-label text-xs font-medium tracking-[0.15em] text-[#f2f1f6] uppercase transition-all duration-200 hover:border-[#b39de6]/85 hover:text-white active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#c8b6f5]" />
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
