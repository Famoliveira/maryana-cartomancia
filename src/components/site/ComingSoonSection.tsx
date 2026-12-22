import {
  BaroqueCorner,
  GrimoireSealIcon,
  LunarChapterMark,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { NormalizedCategory } from "@/lib/queries/public-site";

type ComingSoonSectionProps = {
  roman: string;
  categories: NormalizedCategory[];
};

export function ComingSoonSection({
  roman,
  categories,
}: ComingSoonSectionProps) {
  if (categories.length === 0) return null;

  return (
    <section
      id="em-breve"
      className="scroll-mt-[80px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="w-full text-center font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#efefef] uppercase sm:text-[2.5rem]">
            Novos capítulos do grimório
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-center text-[1.08rem] leading-[1.72] text-[#c4c4c4] sm:text-[1.14rem]">
            Páginas ainda seladas, preparadas com cuidado para as próximas
            aberturas deste espaço.
          </p>
        </Reveal>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-7 ${
            categories.length === 1 ? "mx-auto max-w-xl" : "md:grid-cols-2"
          }`}
        >
          {categories.map((category, index) => (
            <Reveal key={category.id} delayMs={index * 80}>
              <article className="sealed-hatch relative h-full overflow-hidden rounded-[8px] border border-[#c9c9c9]/30 bg-[#080808] p-8 text-center outline outline-1 -outline-offset-[7px] outline-[#c9c9c9]/12 transition-colors duration-300 hover:border-[#b39de6]/45 sm:p-10">
                <BaroqueCorner position="tl" size="sm" />
                <BaroqueCorner position="tr" size="sm" />
                <BaroqueCorner position="bl" size="sm" />
                <BaroqueCorner position="br" size="sm" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <GrimoireSealIcon className="h-15 w-15" />

                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-[6px] border border-[#b39de6]/45 bg-[#b39de6]/10 px-4 py-1 pl-[calc(1rem+0.2em)] font-label text-xs font-medium tracking-[0.2em] text-[#e6dcfa] uppercase">
                    <span aria-hidden="true" className="text-[10px] text-[#b39de6]">
                      ✦
                    </span>
                    Em breve
                  </span>

                  <h3 className="mt-4 text-center font-display text-[1.6rem] tracking-[0.07em] text-[#efefef] uppercase sm:text-[1.8rem]">
                    {category.name}
                  </h3>

                  {category.coming_soon_note && (
                    <p className="mx-auto mt-3 max-w-md text-center text-[1.08rem] leading-[1.72] text-[#d4d4d4]">
                      {category.coming_soon_note}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
