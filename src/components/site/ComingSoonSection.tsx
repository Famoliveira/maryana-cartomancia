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
      id="paginas-seladas"
      className="scroll-mt-[80px] border-t border-[rgba(215,211,222,0.14)] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <div className="mx-auto max-w-5xl min-w-0">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <LunarChapterMark roman={roman} tone="dark" />
          <h2 className="w-full text-center font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.5rem]">
            Páginas Seladas
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-center text-[1.08rem] leading-[1.72] text-[#c6c1ce] sm:text-[1.14rem]">
            Capítulos reservados deste grimório, mantidos lacrados até o momento
            de sua abertura.
          </p>
        </Reveal>

        <div
          className={`mt-9 grid grid-cols-1 gap-5 sm:mt-11 sm:gap-6 ${
            categories.length === 1 ? "mx-auto max-w-xl" : "md:grid-cols-2"
          }`}
        >
          {categories.map((category, index) => (
            <Reveal key={category.id} delayMs={index * 70}>
              <article className="sealed-hatch relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[8px] border border-[rgba(215,211,222,0.34)] bg-[#111016] p-6 text-center outline outline-1 -outline-offset-[7px] outline-[rgba(215,211,222,0.14)] transition-colors duration-300 hover:border-[#b39de6]/75 sm:p-7">
                <BaroqueCorner position="tl" size="sm" tone="dark" />
                <BaroqueCorner position="tr" size="sm" tone="dark" />
                <BaroqueCorner position="bl" size="sm" tone="dark" />
                <BaroqueCorner position="br" size="sm" tone="dark" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <GrimoireSealIcon className="h-14 w-14" />

                  <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-[6px] border border-[#b39de6]/65 bg-[#211833] px-4 py-1.5 pl-[calc(1rem+0.14em)] font-label text-[13px] font-semibold tracking-[0.14em] text-[#f1eef6] uppercase">
                    <span
                      aria-hidden="true"
                      className="text-[10px] text-[#c8b6f2]"
                    >
                      ✦
                    </span>
                    Capítulo selado
                  </span>

                  <h3 className="mt-3.5 text-center font-display text-[1.6rem] tracking-[0.07em] text-[#f1eef6] uppercase sm:text-[1.8rem]">
                    {category.name}
                  </h3>

                  {category.coming_soon_note && (
                    <p className="mx-auto mt-2.5 max-w-[38ch] text-center text-[1.15rem] leading-[1.68] text-[#e4e1ea] sm:text-[1.2rem]">
                      {category.coming_soon_note}
                    </p>
                  )}
                </div>

                <div className="relative z-10 mt-5 border-t border-[rgba(215,211,222,0.22)] pt-3.5 text-center">
                  <p className="font-label text-[13px] font-medium tracking-[0.2em] text-[#c6c1ce] uppercase">
                    Abertura futura
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
