"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MessageCircle } from "lucide-react";
import {
  BaroqueCorner,
  LeafyBranchDivider,
  LunarChapterMark,
  PlateCrest,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import { ServiceDetailModal } from "@/components/site/ServiceDetailModal";
import type { NormalizedService } from "@/lib/queries/public-site";
import { resolveServiceWhatsAppMessage } from "@/lib/normalize";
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
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(services.length > 1);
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

      const isSnapStart = window.innerWidth >= 640;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const rawLeft = isSnapStart
        ? card.offsetLeft - 4
        : card.offsetLeft - Math.max(0, (track.clientWidth - card.clientWidth) / 2);
      const targetLeft = Math.max(0, Math.min(maxScroll, rawLeft));

      track.scrollTo({
        left: targetLeft,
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
    const syncScrollState = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const atStart = track.scrollLeft <= 4;
      const atEnd = maxScroll <= 4 || track.scrollLeft >= maxScroll - 4;
      setCanScrollPrev(!atStart);
      setCanScrollNext(!atEnd);

      if (atEnd && services.length > 0 && maxScroll > 4) {
        setActiveIndex(services.length - 1);
        return;
      }

      const isSnapStart = window.innerWidth >= 640;
      const anchorPoint = isSnapStart
        ? track.scrollLeft + 24
        : track.scrollLeft + track.clientWidth / 2;

      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardRefPoint = isSnapStart
          ? card.offsetLeft
          : card.offsetLeft + card.clientWidth / 2;
        const dist = Math.abs(cardRefPoint - anchorPoint);
        if (dist < closestDistance) {
          closestDistance = dist;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncScrollState);
    };

    syncScrollState();
    track.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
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
      <div className="mx-auto max-w-6xl min-w-0">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} tone="dark" />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-[56ch] text-center text-[1.08rem] leading-[1.72] text-[#c6c1ce] sm:text-[1.14rem]">
              {lede}
            </p>
          )}
        </Reveal>

        {/* Group index tabs with nocturnal amethyst active highlight */}
        {groups.length > 1 && (
          <Reveal delayMs={60}>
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
                    className={`relative min-h-12 cursor-pointer touch-manipulation rounded-[6px] border px-4 py-2 font-label text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-200 active:scale-[0.98] ${
                      isCurrent
                        ? "border-[#b39de6] bg-[#211833] text-[#f1eef6]"
                        : "border-[rgba(215,211,222,0.24)] bg-[#111016] text-[#c6c1ce] hover:border-[#8a6ec4] hover:bg-[#17151f] hover:text-[#f1eef6]"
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

        {/* Carousel region (zero CSS mask-image for 100% WebView reliability) */}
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
          {/* Desktop prev/next arrows */}
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={!canScrollPrev || activeIndex === 0}
            aria-label="Consulta anterior"
            className="hidden lg:inline-flex absolute top-1/2 left-0 z-20 h-12 w-12 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.34)] bg-[#111016] text-[#f1eef6] transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#17151f] active:scale-95 disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronLeft className="h-5 w-5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={!canScrollNext || activeIndex >= services.length - 1}
            aria-label="Próxima consulta"
            className="hidden lg:inline-flex absolute top-1/2 right-0 z-20 h-12 w-12 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.34)] bg-[#111016] text-[#f1eef6] transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#17151f] active:scale-95 disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronRight className="h-5 w-5 shrink-0" />
          </button>

          {/* Horizontal snap track — safe on 320/360/375px with zero overflow */}
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pt-2 pb-5 sm:gap-5 sm:px-2 lg:px-1"
          >
            {services.map((service, index) => {
              const isFocused = index === activeIndex;
              const waUrl = buildWhatsAppUrl(
                resolveServiceWhatsAppMessage({
                  whatsappMessage: service.whatsapp_message,
                  title: service.title,
                  kind: "consulta",
                  priceCents: service.price_cents,
                  durationLabel: service.duration_label,
                }),
                whatsappWaMe,
              );
              const teaser = getCardTeaser(service);

              return (
                <article
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`group relative flex w-[min(86vw,324px)] min-w-0 shrink-0 snap-center flex-col justify-between rounded-[8px] border bg-[#111016] p-6 transition-colors duration-300 sm:w-[calc((100%-1.25rem)/2)] sm:snap-start lg:w-[calc((100%-2.5rem)/3)] lg:p-7 ${
                    isFocused
                      ? "border-[rgba(215,211,222,0.5)]"
                      : "border-[rgba(215,211,222,0.24)] hover:border-[rgba(215,211,222,0.45)]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[8px] rounded-[5px] border border-[rgba(215,211,222,0.14)]"
                  />
                  <BaroqueCorner position="tl" size="sm" tone="dark" />
                  <BaroqueCorner position="tr" size="sm" tone="dark" />
                  <BaroqueCorner position="bl" size="sm" tone="dark" />
                  <BaroqueCorner position="br" size="sm" tone="dark" />

                  <div className="relative z-10 flex min-w-0 flex-1 flex-col">
                    <PlateCrest className="mb-3 h-3.5 w-28" />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-xs font-semibold tracking-[0.26em] text-[#b39de6] uppercase">
                        {toRoman(index + 1)}
                      </span>
                      <div className="flex items-center gap-2">
                        {service.duration_label && (
                          <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#8a6ec4]/55 bg-[#211833] px-2 py-0.5 font-label text-[11px] tracking-[0.12em] text-[#f1eef6] uppercase">
                            <Clock className="h-3 w-3 text-[#b39de6]" />
                            {service.duration_label}
                          </span>
                        )}
                        {service.group_label && (
                          <span className="font-label text-[11px] tracking-[0.14em] text-[#a7a1b3] uppercase">
                            {service.group_label}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-5 text-center font-display text-[1.45rem] leading-snug tracking-[0.06em] text-[#f1eef6] uppercase sm:text-[1.56rem]">
                      {service.title}
                    </h3>

                    <div className="my-3.5">
                      <LeafyBranchDivider compact tone="dark" />
                    </div>

                    {teaser && (
                      <p className="prose-reading flex-1 text-[1.06rem] leading-[1.7] text-[#d7d3de]">
                        {teaser}
                      </p>
                    )}

                    <div className="mt-6 border-t border-[rgba(215,211,222,0.18)] pt-4 text-center">
                      <p className="price-numerals text-[2.4rem] leading-none font-semibold tracking-tight text-[#f1eef6] sm:text-[2.55rem]">
                        {formatPriceBRL(service.price_cents)}
                      </p>
                      {service.price_note && (
                        <p className="mt-1.5 text-sm text-[#a7a1b3]">
                          {service.price_note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center font-label text-xs font-medium tracking-[0.18em] text-[#e4e1ea] uppercase underline decoration-[#b39de6]/65 underline-offset-4 transition-colors duration-200 hover:text-[#f1eef6] hover:decoration-[#b39de6]"
                    >
                      Saiba mais +
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-[rgba(215,211,222,0.45)] bg-[#17151f] px-4 py-2.5 font-label text-xs font-medium tracking-[0.16em] text-[#f1eef6] uppercase transition-colors duration-200 hover:border-[#b39de6] hover:bg-[#211833] active:scale-[0.99]"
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

          {/* Mobile arrows + thumb-friendly pagination dots + counter */}
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={!canScrollPrev || activeIndex === 0}
                aria-label="Consulta anterior"
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.3)] bg-[#111016] text-[#f1eef6] transition-colors hover:border-[#b39de6] active:scale-95 disabled:opacity-30 lg:hidden"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
              </button>

              <div
                className="flex flex-wrap items-center justify-center"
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
                      className="inline-flex h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-2 rounded-full transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isCurrent
                            ? "w-6 bg-[#b39de6]"
                            : "w-2 bg-[rgba(215,211,222,0.34)] hover:bg-[rgba(215,211,222,0.65)]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={!canScrollNext || activeIndex >= services.length - 1}
                aria-label="Próxima consulta"
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.3)] bg-[#111016] text-[#f1eef6] transition-colors hover:border-[#b39de6] active:scale-95 disabled:opacity-30 lg:hidden"
              >
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            <p className="font-label text-xs tracking-[0.22em] text-[#a7a1b3] uppercase">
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
