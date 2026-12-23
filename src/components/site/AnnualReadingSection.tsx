import { MessageCircle } from "lucide-react";
import {
  AnnualNightEngraving,
  BaroqueCorner,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { NormalizedCategory } from "@/lib/queries/public-site";
import { resolveServiceWhatsAppMessage } from "@/lib/normalize";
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
    resolveServiceWhatsAppMessage({
      whatsappMessage: featured.whatsapp_message,
      title: featured.title,
      kind: "jogo-anual",
      priceCents: featured.price_cents,
      durationLabel: featured.duration_label,
    }),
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

            {/* Mobile: framed woodcut on top; Desktop: text+decision block LEFT, framed woodcut RIGHT */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              {/* Framed nocturnal woodcut plate with mat margin so zero artwork is ever clipped */}
              <div className="order-1 flex items-center justify-center border-b border-[rgba(215,211,222,0.2)] bg-[#0a090f] p-4 sm:p-5 lg:order-2 lg:border-b-0 lg:border-l lg:p-7">
                <div className="aspect-[460/310] w-full max-w-[460px]">
                  <AnnualNightEngraving />
                </div>
              </div>

              {/* Editorial content panel (below engraving on mobile, left on desktop) */}
              <div className="order-2 flex min-w-0 flex-col justify-between p-6 sm:p-10 lg:order-1 lg:p-12">
                <div>
                  <div className="text-center lg:text-left">
                    <h2 className="font-display text-[2rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.6rem]">
                      {category.name}
                    </h2>

                    {category.subtitle && (
                      <p className="price-numerals mt-1.5 text-[2.55rem] leading-none font-semibold tracking-[0.16em] text-[#b39de6] sm:text-[3.1rem]">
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

                  {paragraphs.length > 0 && (
                    <div className="max-w-[54ch] space-y-4">
                      {paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className="prose-book-desktop text-[1.1rem] leading-[1.72] text-[#d7d3de] sm:text-[1.1875rem] sm:leading-[1.74]"
                        >
                          {renderInlineBold(paragraph, "dark")}
                        </p>
                      ))}
                    </div>
                  )}

                  {featured.positions.length > 0 && (
                    <ul className="prose-reading mt-5 max-w-[54ch] space-y-2.5">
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
                </div>

                {/* Unified decision block: price R$ 77 + note grouped directly with CTA */}
                <div className="mt-7 flex flex-col items-center gap-4 rounded-[8px] border border-[rgba(215,211,222,0.24)] bg-[#17151f]/85 p-5 text-center sm:p-6 lg:items-start lg:text-left">
                  <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-4 lg:justify-start">
                    <p className="price-numerals text-[2.55rem] leading-none font-semibold text-[#f1eef6] sm:text-[2.85rem]">
                      {formatPriceBRL(featured.price_cents)}
                    </p>
                    {featured.price_note && (
                      <p className="font-label text-xs font-medium tracking-[0.16em] text-[#c8b6f2] uppercase sm:text-[13px]">
                        {featured.price_note}
                      </p>
                    )}
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[rgba(215,211,222,0.52)] bg-[#111016] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f1eef6] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6] hover:bg-[#211833] active:translate-y-0"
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
