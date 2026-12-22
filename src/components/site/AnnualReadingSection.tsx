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
      className="scroll-mt-[76px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[84px] lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-8 text-center">
          <LunarChapterMark roman={roman} />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-b from-[#100e18] via-[#09080e] to-[#060608] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.68)] transition-colors duration-300 hover:border-[#b39de6]/45 sm:p-11 lg:p-14">
            {/* Inner double border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[9px] rounded-xl border border-white/[0.085]"
            />

            {/* Subtle moonlit glow & nocturnal engraving */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_50%_0%,rgba(179,157,230,0.17),transparent_70%)]"
            />
            <AnnualNightEngraving />

            {/* Baroque corners */}
            <BaroqueCorner position="tl" />
            <BaroqueCorner position="tr" />
            <BaroqueCorner position="bl" />
            <BaroqueCorner position="br" />

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h2 className="font-display text-[2.3rem] leading-tight text-[#f2f1f6] sm:text-5xl">
                {category.name}
              </h2>

              {category.subtitle && (
                <p className="price-numerals mt-2 inline-block bg-gradient-to-b from-[#f6f4fc] via-[#dcd1f8] to-[#b39de6] bg-clip-text pl-[0.14em] text-[2.75rem] leading-none font-semibold tracking-[0.14em] text-transparent sm:text-[3.4rem]">
                  {category.subtitle}
                </p>
              )}

              <div className="my-6">
                <LeafyBranchDivider />
              </div>

              {/* Price & note */}
              <div className="mb-7 flex flex-col items-center">
                <p className="price-numerals text-[2.75rem] leading-none font-semibold text-[#f7f6fb] sm:text-[3.1rem]">
                  {formatPriceBRL(featured.price_cents)}
                </p>
                {featured.price_note && (
                  <p className="mt-2.5 font-label text-xs font-medium tracking-[0.18em] text-[#d5c7f7] uppercase sm:text-[13px]">
                    {featured.price_note}
                  </p>
                )}
              </div>

              {/* Long-form editorial description (selective book-style justified) */}
              {paragraphs.length > 0 && (
                <div className="mx-auto max-w-xl space-y-4">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="prose-book text-[1.125rem] leading-[1.76] text-[#dad8e0] sm:text-[1.1875rem]"
                    >
                      {renderInlineBold(paragraph)}
                    </p>
                  ))}
                </div>
              )}

              {featured.positions.length > 0 && (
                <ul className="prose-left mx-auto mt-6 max-w-xl space-y-2.5">
                  {featured.positions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[1.03rem] leading-relaxed text-[#d6d4dc]"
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
              )}

              <div className="mt-9">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#e8e8e8]/55 bg-gradient-to-b from-[#231e31] to-[#13101c] px-8 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f2f1f6] uppercase shadow-[0_0_28px_rgba(179,157,230,0.2)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6] hover:bg-[#29223a] hover:text-white active:translate-y-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#c8b6f5]" />
                  <span>{featured.cta_label || "Quero meu Jogo Anual"}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
