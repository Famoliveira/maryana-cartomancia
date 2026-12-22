import { LeafyBranchDivider, LunarChapterMark } from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { AboutBlock } from "@/types/database";

type AboutSectionProps = {
  roman: string;
  title: string;
  blocks: AboutBlock[];
};

export function AboutSection({ roman, title, blocks }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="scroll-mt-[76px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[84px] lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[2.15rem] leading-tight text-[#f2f1f6] sm:text-[2.75rem]">
            {title}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-13 md:grid-cols-2 md:gap-8">
          {blocks.map((block, index) => (
            <Reveal key={`${block.heading}-${index}`} delayMs={index * 70}>
              <article className="relative h-full rounded-xl border border-white/[0.11] bg-[#08080b]/92 p-6 shadow-[0_12px_34px_rgba(0,0,0,0.42)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/35 sm:p-8">
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center gap-2.5 text-[#c8b6f5]"
                >
                  <span className="text-xs">✦</span>
                  <span className="h-px w-12 bg-gradient-to-r from-[#b39de6]/65 to-transparent" />
                </div>

                <h3 className="prose-left font-label text-[0.95rem] font-semibold tracking-[0.14em] text-[#f2f1f6] uppercase sm:text-base">
                  {block.heading}
                </h3>

                <div className="mt-4 space-y-4">
                  {block.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="prose-book text-[1.125rem] leading-[1.74] text-[#dad8e0] sm:text-[1.1875rem]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-15 sm:mt-18">
          <LeafyBranchDivider />
        </Reveal>
      </div>
    </section>
  );
}
