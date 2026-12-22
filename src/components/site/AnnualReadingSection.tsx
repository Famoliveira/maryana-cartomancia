import { MessageCircle } from "lucide-react";
import {
  AnnualNightEngraving,
  BaroqueCorner,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { NormalizedCategory } from "@/lib/queries/public-site";
import { renderInlineBold, splitParagraphs } from "@/lib/text-format";
import { buildWhatsAppUrl, formatPriceBRL } from "@/lib/whatsapp";

type AnnualReadingSectionProps = {
  id: string;
  roman: string;
  category: NormalizedCategory;
  whatsappWaMe: string;
};

export function AnnualReadingSection({
  id,
  roman,
  category,
  whatsappWaMe,
}: AnnualReadingSectionProps) {
  const featured = category.services[0];
  if (!featured) return null;

  const paragraphs = splitParagraphs(
    featured.full_description || featured.short_description,
  );
  const waUrl = buildWhatsAppUrl(
    featured.whatsapp_message ||
      `Oi! Vim pelo site e quero agendar: ${featured.title}.`,
    whatsappWaMe,
  );

  return (
    <section
      id={id}
      data-hide-floating-wa="true"
      className="scroll-mt-[80px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <div className="mx-auto max-w-5xl min-w-0">
        <Reveal className="mb-8 text-center">
          <LunarChapterMark roman={roman} tone="dark" />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="relative overflow-hidden rounded-[8px] border border-[rgba(215,211,222,0.44)] bg-[#111016] outline outline-1 -outline-offset-[8px] outline-[rgba(215,211,222,0.16)] transition-colors duration-300 hover:border-[#b39de6]/65">
            <BaroqueCorner position="tl" tone="dark" />
            <BaroqueCorner position="tr" tone="dark" />
            <BaroqueCorner position="bl" tone="dark" />
            <BaroqueCorner position="br" tone="dark" />

            {/* Mobile: horizontal woodcut band on top; Desktop: text LEFT, woodcut engraving RIGHT */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
              {/* Nocturnal woodcut engraving panel (top on mobile, right on desktop) */}
              <div className="order-1 h-48 border-b border-[rgba(215,211,222,0.2)] bg-[#0a090f] sm:h-56 lg:order-2 lg:h-auto lg:min-h-[380px] lg:border-b-0 lg:border-l">
                <AnnualNightEngraving />
              </div>

              {/* Editorial content panel (below engraving on mobile, left on desktop) */}
              <div className="order-2 min-w-0 p-7 sm:p-10 lg:order-1 lg:p-12">
                <div className="text-center lg:text-left">
                  <h2 className="font-display text-[2rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.6rem]">
                    {category.name}
                  </h2>

                  {category.subtitle && (
                    <p className="price-numerals mt-1.5 text-[2.6rem] leading-none font-semibold tracking-[0.16em] text-[#b39de6] sm:text-[3.15rem]">
                      {category.subtitle}
                    </p>
                  )}
                </div>

                <div className="my-5 lg:hidden">
                  <LeafyBranchDivider compact tone="dark" />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none my-5 hidden items-center gap-2.5 lg:flex"
                >
                  <span className="h-px w-16 bg-[rgba(215,211,222,0.45)]" />
                  <span className="text-[10px] text-[#b39de6]">✦</span>
                  <span className="h-px w-10 bg-gradient-to-r from-[rgba(215,211,222,0.3)] to-transparent" />
                </div>

                {/* Price & note */}
                <div className="mb-6 flex flex-col items-center lg:items-start">
                  <p className="price-numerals text-[2.65rem] leading-none font-semibold text-[#f1eef6] sm:text-[3rem]">
                    {formatPriceBRL(featured.price_cents)}
                  </p>
                  {featured.price_note && (
                    <p className="mt-2 font-label text-xs font-medium tracking-[0.18em] text-[#b39de6] uppercase sm:text-[13px]">
                      {featured.price_note}
                    </p>
                  )}
                </div>

                {paragraphs.length > 0 && (
                  <div className="max-w-[52ch] space-y-4">
                    {paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="prose-book-desktop text-[1.125rem] leading-[1.74] text-[#d7d3de] sm:text-[1.1875rem]"
                      >
                        {renderInlineBold(paragraph, "dark")}
                      </p>
                    ))}
                  </div>
                )}

                {featured.positions.length > 0 && (
                  <ul className="prose-reading mt-5 max-w-[52ch] space-y-2.5">
                    {featured.positions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[1.05rem] leading-relaxed text-[#d7d3de]"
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
                )}

                <div className="mt-8 flex justify-center lg:justify-start">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[rgba(215,211,222,0.5)] bg-[#17151f] px-8 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#f1eef6] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6] hover:bg-[#211833] active:translate-y-0 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 text-[#b39de6]" />
                    <span>{featured.cta_label || "Quero meu Jogo Anual"}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
