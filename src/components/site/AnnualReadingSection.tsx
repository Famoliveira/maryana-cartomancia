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
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-8 text-center">
          <LunarChapterMark roman={roman} />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="relative overflow-hidden rounded-[8px] border border-[#c9c9c9]/44 bg-[#080808] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.78)] transition-colors duration-300 hover:border-[#b39de6]/55 sm:p-11 lg:p-14">
            {/* Inner double hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[9px] rounded-[5px] border border-[#c9c9c9]/18"
            />
            {/* Restrained amethyst crown aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_at_50%_0%,rgba(179,157,230,0.11),transparent_72%)]"
            />

            {/* Nocturnal woodcut engraving (mountains, pines, crescent moon, stars) */}
            <AnnualNightEngraving />

            {/* 4 silver baroque corners */}
            <BaroqueCorner position="tl" />
            <BaroqueCorner position="tr" />
            <BaroqueCorner position="bl" />
            <BaroqueCorner position="br" />

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h2 className="font-display text-[2.05rem] leading-tight tracking-[0.09em] text-[#efefef] uppercase sm:text-[2.85rem]">
                {category.name}
              </h2>

              {category.subtitle && (
                <p className="price-numerals mt-2 inline-block bg-gradient-to-b from-[#efefef] via-[#e4e4e4] to-[#cbbaf1] bg-clip-text pl-[0.18em] text-[2.8rem] leading-none font-semibold tracking-[0.18em] text-transparent sm:text-[3.5rem]">
                  {category.subtitle}
                </p>
              )}

              <div className="my-6">
                <LeafyBranchDivider />
              </div>

              {/* Price & note in living silver */}
              <div className="mb-7 flex flex-col items-center">
                <p className="price-numerals text-[2.8rem] leading-none font-semibold text-[#efefef] sm:text-[3.15rem]">
                  {formatPriceBRL(featured.price_cents)}
                </p>
                {featured.price_note && (
                  <p className="mt-2.5 font-label text-xs font-medium tracking-[0.2em] text-[#cbbaf1] uppercase sm:text-[13px]">
                    {featured.price_note}
                  </p>
                )}
              </div>

              {/* Editorial justified book description */}
              {paragraphs.length > 0 && (
                <div className="prose-book mx-auto max-w-[54ch] space-y-4">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]"
                    >
                      {renderInlineBold(paragraph)}
                    </p>
                  ))}
                </div>
              )}

              {featured.positions.length > 0 && (
                <ul className="prose-reading mx-auto mt-6 max-w-[54ch] space-y-2.5">
                  {featured.positions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[1.06rem] leading-relaxed text-[#d4d4d4]"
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
                  className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#c9c9c9]/60 bg-[#0e0e0e] px-8 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#efefef] uppercase shadow-[0_0_24px_rgba(179,157,230,0.1)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/85 hover:bg-white/[0.06] active:translate-y-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#b39de6]" />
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
