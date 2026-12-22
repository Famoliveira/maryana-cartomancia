"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MessageCircle } from "lucide-react";
import {
  BaroqueCorner,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import { ServiceDetailModal } from "@/components/site/ServiceDetailModal";
import type { NormalizedService } from "@/lib/queries/public-site";
import { splitParagraphs, toRoman } from "@/lib/text-format";
import { buildWhatsAppUrl, formatPriceBRL } from "@/lib/whatsapp";

type ConsultationsSectionProps = {
  id: string;
  roman: string;
  title: string;
  lede?: string | null;
  services: NormalizedService[];
  whatsappWaMe: string;
};

function getCardTeaser(service: NormalizedService): string {
  if (service.short_description?.trim()) return service.short_description.trim();
  const firstParagraph = splitParagraphs(service.full_description)[0] ?? "";
  if (firstParagraph.length <= 155) return firstParagraph;
  const sentenceEnd = firstParagraph.indexOf(".", 70);
  if (sentenceEnd !== -1 && sentenceEnd <= 165) {
    return firstParagraph.slice(0, sentenceEnd + 1);
  }
  return `${firstParagraph.slice(0, 148).trimEnd()}…`;
}

export function ConsultationsSection({
  id,
  roman,
  title,
  lede,
  services,
  whatsappWaMe,
}: ConsultationsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedService, setSelectedService] =
    useState<NormalizedService | null>(null);

  const groups = useMemo(() => {
    const result: Array<{ label: string; firstIndex: number }> = [];
    const seen = new Set<string>();
    services.forEach((service, index) => {
      const label = service.group_label?.trim();
      if (label && !seen.has(label)) {
        seen.add(label);
        result.push({ label, firstIndex: index });
      }
    });
    return result;
  }, [services]);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(services.length - 1, targetIndex));
      const card = cardRefs.current[clamped];
      const track = trackRef.current;
      if (!card || !track) return;

      const isDesktop = window.innerWidth >= 1024;
      const targetLeft = isDesktop
        ? card.offsetLeft - 4
        : card.offsetLeft - Math.max(0, (track.clientWidth - card.clientWidth) / 2);

      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    },
    [services.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const isDesktop = window.innerWidth >= 1024;
        const anchorPoint = isDesktop
          ? track.scrollLeft + 24
          : track.scrollLeft + track.clientWidth / 2;

        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const cardRefPoint = isDesktop
            ? card.offsetLeft
            : card.offsetLeft + card.clientWidth / 2;
          const dist = Math.abs(cardRefPoint - anchorPoint);
          if (dist < closestDistance) {
            closestDistance = dist;
            closestIndex = index;
          }
        });

        setActiveIndex(closestIndex);
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [services.length]);

  const activeGroupLabel = services[activeIndex]?.group_label?.trim() ?? "";

  if (services.length === 0) return null;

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
            <p className="mx-auto mt-4 max-w-2xl text-center text-[1.03rem] leading-[1.7] text-[#c4c2cc] sm:text-[1.1rem]">
              {lede}
            </p>
          )}
        </Reveal>

        {/* Dynamic group index pills */}
        {groups.length > 1 && (
          <Reveal delayMs={70}>
            <div
              role="tablist"
              aria-label="Grupos de consulta"
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9"
            >
              {groups.map((group) => {
                const isCurrent = activeGroupLabel === group.label;
                return (
                  <button
                    key={group.label}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => scrollToIndex(group.firstIndex)}
                    className={`min-h-11 cursor-pointer touch-manipulation rounded-full border px-4.5 py-2 font-label text-xs font-medium tracking-[0.15em] uppercase transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                      isCurrent
                        ? "border-[#b39de6]/80 bg-[#b39de6]/16 text-[#f2f1f6] shadow-[0_0_20px_rgba(179,157,230,0.2)]"
                        : "border-white/14 bg-[#0b0a10] text-[#c2c0ca] hover:border-white/35 hover:text-[#f2f1f6]"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* Carousel region with clean whole-card desktop framing & symmetrical mobile edge fade */}
        <div
          className="relative mt-9 sm:mt-11 lg:px-12"
          role="region"
          aria-roledescription="carrossel"
          aria-label={title}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              scrollToIndex(activeIndex + 1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              scrollToIndex(activeIndex - 1);
            }
          }}
        >
          {/* Desktop prev/next arrows positioned cleanly outside the 3-card frame */}
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Consulta anterior"
            className="hidden lg:inline-flex absolute top-1/2 left-0 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-[#0b0a11]/95 text-[#ededf2] shadow-lg transition-all duration-200 hover:scale-105 hover:border-[#b39de6]/80 hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === services.length - 1}
            aria-label="Próxima consulta"
            className="hidden lg:inline-flex absolute top-1/2 right-0 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-[#0b0a11]/95 text-[#ededf2] shadow-lg transition-all duration-200 hover:scale-105 hover:border-[#b39de6]/80 hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Horizontal snap track:
              - Mobile: centered card + symmetrical peeking edges under soft fade mask
              - Tablet: 2 whole cards cleanly fitted
              - Desktop: 3 whole cards cleanly fitted (zero awkwardly cut 4th card) */}
          <div
            ref={trackRef}
            className="no-scrollbar carousel-edge-mask flex snap-x snap-mandatory gap-4 overflow-x-auto px-[9vw] pt-2 pb-5 sm:gap-5 sm:px-2 lg:px-1"
          >
            {services.map((service, index) => {
              const isFocused = index === activeIndex;
              const waUrl = buildWhatsAppUrl(
                service.whatsapp_message ||
                  `Oi! Vim pelo site e quero agendar: ${service.title}.`,
                whatsappWaMe,
              );
              const teaser = getCardTeaser(service);

              return (
                <article
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`group relative flex w-[82vw] max-w-[332px] shrink-0 snap-center flex-col justify-between rounded-xl border bg-gradient-to-b from-[#0e0d14] to-[#07070a] p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none sm:snap-start lg:w-[calc((100%-2.5rem)/3)] lg:p-6.5 ${
                    isFocused
                      ? "scale-100 border-[#b39de6]/55 opacity-100 shadow-[0_18px_46px_rgba(0,0,0,0.62),0_0_24px_rgba(179,157,230,0.12)]"
                      : "scale-[0.97] border-white/15 opacity-75 shadow-[0_14px_38px_rgba(0,0,0,0.5)] hover:border-[#b39de6]/45 sm:scale-100 sm:opacity-100"
                  }`}
                >
                  {/* Inner filigree frame & 4 baroque corners */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[7px] rounded-lg border border-white/[0.065]"
                  />
                  <BaroqueCorner position="tl" size="sm" />
                  <BaroqueCorner position="tr" size="sm" />
                  <BaroqueCorner position="bl" size="sm" />
                  <BaroqueCorner position="br" size="sm" />

                  <div className="relative z-10 flex flex-1 flex-col">
                    {/* Roman plate number + group / duration */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-xs font-medium tracking-[0.24em] text-[#c8b6f5] uppercase">
                        {toRoman(index + 1)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {service.duration_label && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#b39de6]/45 bg-[#b39de6]/14 px-2.5 py-0.5 font-label text-[11px] tracking-[0.12em] text-[#e9e0fd] uppercase">
                            <Clock className="h-3 w-3" />
                            {service.duration_label}
                          </span>
                        )}
                        {service.group_label && (
                          <span className="font-label text-[11px] tracking-[0.14em] text-[#c0bec8] uppercase">
                            {service.group_label}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title & botanical branch */}
                    <h3 className="mt-5 text-center font-display text-[1.7rem] leading-snug text-[#f2f1f6] sm:text-[1.8rem]">
                      {service.title}
                    </h3>

                    <div className="my-3.5">
                      <LeafyBranchDivider compact />
                    </div>

                    {/* Left-aligned card teaser */}
                    {teaser && (
                      <p className="prose-left flex-1 text-[1rem] leading-[1.68] text-[#d0ced7]">
                        {teaser}
                      </p>
                    )}

                    {/* Crystal-clear lining tabular price */}
                    <div className="mt-6 border-t border-white/[0.09] pt-4 text-center">
                      <p className="price-numerals text-[2.35rem] leading-none font-semibold tracking-tight text-[#f6f5fa] sm:text-[2.5rem]">
                        {formatPriceBRL(service.price_cents)}
                      </p>
                      {service.price_note && (
                        <p className="mt-1.5 text-sm text-[#c0bec8]">
                          {service.price_note}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card actions */}
                  <div className="relative z-10 mt-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-white/18 bg-white/[0.04] px-3 py-2.5 font-label text-xs font-medium tracking-[0.12em] text-[#e6e4ee] uppercase transition-all duration-200 hover:border-[#b39de6]/70 hover:bg-[#b39de6]/12 hover:text-white active:scale-[0.98]"
                    >
                      Saiba mais
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 touch-manipulation items-center justify-center gap-1.5 rounded-lg border border-[#e8e8e8]/45 bg-gradient-to-b from-[#1e1b29] to-[#110f18] px-3 py-2.5 font-label text-xs font-medium tracking-[0.12em] text-[#f2f1f6] uppercase transition-all duration-200 hover:border-[#b39de6]/85 hover:text-white active:scale-[0.98]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#c8b6f5]" />
                      <span>{service.cta_label || "Agendar"}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Mobile arrows + thumb-friendly pagination dots + counter */}
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Consulta anterior"
                className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/16 bg-[#0b0a10] text-[#ededf2] transition-all duration-200 hover:border-[#b39de6]/65 active:scale-95 disabled:opacity-30 lg:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div
                className="flex items-center gap-0.5 sm:gap-1"
                role="tablist"
                aria-label="Posição no carrossel"
              >
                {services.map((service, index) => {
                  const isCurrent = index === activeIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-label={`Ir para ${service.title} (${index + 1} de ${services.length})`}
                      aria-selected={isCurrent}
                      role="tab"
                      onClick={() => scrollToIndex(index)}
                      className="inline-flex h-9 min-w-6 cursor-pointer touch-manipulation items-center justify-center px-1"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-2.5 rounded-full transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isCurrent
                            ? "w-7 bg-[#b39de6] shadow-[0_0_10px_rgba(179,157,230,0.45)]"
                            : "w-2.5 bg-white/28 hover:bg-white/55"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === services.length - 1}
                aria-label="Próxima consulta"
                className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/16 bg-[#0b0a10] text-[#ededf2] transition-all duration-200 hover:border-[#b39de6]/65 active:scale-95 disabled:opacity-30 lg:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="font-label text-xs tracking-[0.2em] text-[#c0bec8] uppercase">
              {activeIndex + 1} de {services.length}
            </p>
          </div>
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        whatsappWaMe={whatsappWaMe}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
