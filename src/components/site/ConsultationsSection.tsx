"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MessageCircle } from "lucide-react";
import {
  BaroqueCorner,
  CelestialMarginStars,
  LeafyBranchDivider,
  LunarChapterMark,
  PlateCrest,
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
  const cut = firstParagraph.slice(0, 148);
  const lastSpace = cut.lastIndexOf(" ");
  const cleanCut = (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(
    /[,;:—–-]+$/,
    "",
  );
  return `${cleanCut.trimEnd()}…`;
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
      className="relative scroll-mt-[80px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <CelestialMarginStars />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#efefef] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-[56ch] text-center text-[1.08rem] leading-[1.72] text-[#c4c4c4] sm:text-[1.14rem]">
              {lede}
            </p>
          )}
        </Reveal>

        {/* Engraved group index tabs — onyx & silver with minimal 2px amethyst active marker */}
        {groups.length > 1 && (
          <Reveal delayMs={65}>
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
                    className={`relative min-h-11 cursor-pointer touch-manipulation rounded-[6px] border px-4.5 py-2 font-label text-xs font-medium tracking-[0.16em] uppercase transition-all duration-200 active:scale-[0.98] ${
                      isCurrent
                        ? "border-[#b39de6]/60 bg-[#121116] text-[#efefef]"
                        : "border-[#c9c9c9]/25 bg-[#090909] text-[#bababa] hover:border-[#b39de6]/55 hover:bg-white/[0.05] hover:text-[#efefef]"
                    }`}
                  >
                    {group.label}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 bottom-0 h-[2px] bg-[#b39de6] transition-opacity duration-200 ${
                        isCurrent ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* Carousel region with vertical grimoire plates */}
        <div
          className="relative mt-9 sm:mt-11 lg:px-14"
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
          {/* Desktop prev/next arrows in onyx & silver */}
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Consulta anterior"
            className="hidden lg:inline-flex absolute top-1/2 left-0 z-20 h-11 w-11 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[#c9c9c9]/38 bg-[#0d0d0d] text-[#efefef] transition-colors duration-200 hover:border-[#b39de6]/75 hover:bg-white/[0.06] active:scale-95 disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === services.length - 1}
            aria-label="Próxima consulta"
            className="hidden lg:inline-flex absolute top-1/2 right-0 z-20 h-11 w-11 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[#c9c9c9]/38 bg-[#0d0d0d] text-[#efefef] transition-colors duration-200 hover:border-[#b39de6]/75 hover:bg-white/[0.06] active:scale-95 disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Horizontal snap track */}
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
                  className={`group relative flex w-[82vw] max-w-[336px] shrink-0 snap-center flex-col justify-between rounded-[8px] border bg-[#070707] p-6.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[calc((100%-1.25rem)/2)] sm:max-w-none sm:snap-start lg:w-[calc((100%-2.5rem)/3)] lg:p-7 ${
                    isFocused
                      ? "scale-100 border-[#b39de6]/50 opacity-100 shadow-[0_18px_46px_rgba(0,0,0,0.75),0_0_24px_rgba(179,157,230,0.08)]"
                      : "scale-[0.97] border-[#c9c9c9]/28 opacity-80 shadow-[0_12px_34px_rgba(0,0,0,0.55)] hover:border-[#b39de6]/45 sm:scale-100 sm:opacity-100"
                  }`}
                >
                  {/* Engraved inner hairline frame, 4 silver baroque corners, and top/bottom crests */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[8px] rounded-[5px] border border-[#c9c9c9]/15"
                  />
                  <BaroqueCorner position="tl" size="sm" />
                  <BaroqueCorner position="tr" size="sm" />
                  <BaroqueCorner position="bl" size="sm" />
                  <BaroqueCorner position="br" size="sm" />

                  <div className="relative z-10 flex flex-1 flex-col">
                    <PlateCrest className="mb-3 h-3.5 w-28" />

                    {/* Roman numeral + group / duration */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-xs font-medium tracking-[0.26em] text-[#cbbaf1] uppercase">
                        {toRoman(index + 1)}
                      </span>
                      <div className="flex items-center gap-2">
                        {service.duration_label && (
                          <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#b39de6]/40 bg-[#b39de6]/10 px-2.5 py-0.5 font-label text-[11px] tracking-[0.12em] text-[#e6dcfa] uppercase">
                            <Clock className="h-3 w-3 text-[#b39de6]" />
                            {service.duration_label}
                          </span>
                        )}
                        {service.group_label && (
                          <span className="font-label text-[11px] tracking-[0.14em] text-[#ababab] uppercase">
                            {service.group_label}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title in Bodoni Moda uppercase + asymmetric silver sprig */}
                    <h3 className="mt-5 text-center font-display text-[1.48rem] leading-snug tracking-[0.06em] text-[#efefef] uppercase sm:text-[1.58rem]">
                      {service.title}
                    </h3>

                    <div className="my-3.5">
                      <LeafyBranchDivider compact />
                    </div>

                    {/* Left-aligned book teaser (zero justify, zero hyphens) */}
                    {teaser && (
                      <p className="prose-reading flex-1 text-[1.06rem] leading-[1.7] text-[#d4d4d4]">
                        {teaser}
                      </p>
                    )}

                    {/* Crystal-clear lining tabular price in living silver */}
                    <div className="mt-6 border-t border-[#c9c9c9]/20 pt-4 text-center">
                      <p className="price-numerals text-[2.4rem] leading-none font-semibold tracking-tight text-[#efefef] sm:text-[2.55rem]">
                        {formatPriceBRL(service.price_cents)}
                      </p>
                      {service.price_note && (
                        <p className="mt-1.5 text-sm text-[#ababab]">
                          {service.price_note}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card actions: understated underlined "Saiba mais +" & onyx/silver "Agendar" */}
                  <div className="relative z-10 mt-5 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex min-h-10 cursor-pointer touch-manipulation items-center justify-center font-label text-xs font-medium tracking-[0.18em] text-[#d4d4d4] uppercase underline decoration-[#b39de6]/55 underline-offset-4 transition-colors duration-200 hover:text-[#efefef] hover:decoration-[#b39de6]"
                    >
                      Saiba mais +
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-[#c9c9c9]/50 bg-[#0e0e0e] px-4 py-2.5 font-label text-xs font-medium tracking-[0.16em] text-[#efefef] uppercase transition-colors duration-200 hover:border-[#b39de6]/80 hover:bg-white/[0.06] active:scale-[0.99]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#b39de6]" />
                      <span>{service.cta_label || "Agendar"}</span>
                    </a>

                    <PlateCrest className="mt-1 h-3.5 w-24 opacity-70" />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Mobile arrows + thumb-friendly silver pagination dots + counter */}
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Consulta anterior"
                className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[#c9c9c9]/35 bg-[#0e0e0e] text-[#efefef] transition-colors hover:border-[#b39de6]/75 hover:bg-white/[0.06] active:scale-95 disabled:opacity-30 lg:hidden"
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
                        className={`block h-2 rounded-full transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isCurrent
                            ? "w-7 bg-[#b39de6]"
                            : "w-2 bg-[#c9c9c9]/32 hover:bg-[#c9c9c9]/65"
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
                className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[#c9c9c9]/35 bg-[#0e0e0e] text-[#efefef] transition-colors hover:border-[#b39de6]/75 hover:bg-white/[0.06] active:scale-95 disabled:opacity-30 lg:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="font-label text-xs tracking-[0.22em] text-[#ababab] uppercase">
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
