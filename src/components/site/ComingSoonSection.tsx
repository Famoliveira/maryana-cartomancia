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
      className="scroll-mt-[76px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[84px] lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="w-full text-center font-display text-[2.15rem] leading-tight text-[#f2f1f6] sm:text-[2.75rem]">
            Novos capítulos do grimório
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[1.05rem] leading-[1.72] text-[#c4c2cc] sm:text-[1.12rem]">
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
            <Reveal key={category.id} delayMs={index * 90}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-white/14 bg-gradient-to-b from-[#0e0c16] via-[#08070c] to-[#060608] p-8 text-center shadow-[0_14px_38px_rgba(0,0,0,0.5)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/40 sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[7px] rounded-xl border border-dashed border-[#b39de6]/24"
                />
                <BaroqueCorner position="tl" size="sm" />
                <BaroqueCorner position="tr" size="sm" />
                <BaroqueCorner position="bl" size="sm" />
                <BaroqueCorner position="br" size="sm" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <GrimoireSealIcon className="h-15 w-15" />

                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#b39de6]/45 bg-[#b39de6]/14 px-4 py-1 pl-[calc(1rem+0.18em)] font-label text-xs font-medium tracking-[0.18em] text-[#e6dcfa] uppercase">
                    <span aria-hidden="true" className="text-[10px]">
                      ✦
                    </span>
                    Em breve
                  </span>

                  <h3 className="mt-4 text-center font-display text-[1.75rem] text-[#f2f1f6] sm:text-[1.95rem]">
                    {category.name}
                  </h3>

                  {category.coming_soon_note && (
                    <p className="mx-auto mt-3 max-w-md text-center text-[1.03rem] leading-[1.7] text-[#cccad4] sm:text-[1.08rem]">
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
