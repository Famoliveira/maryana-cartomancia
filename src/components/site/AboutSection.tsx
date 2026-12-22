import {
  CelestialMarginStars,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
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
      className="relative scroll-mt-[80px] border-b border-[#c9c9c9]/15 bg-[#090909]/70 px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <CelestialMarginStars />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#efefef] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-13 md:grid-cols-2 md:gap-8">
          {blocks.map((block, index) => (
            <Reveal key={`${block.heading}-${index}`} delayMs={index * 65}>
              <article className="relative h-full rounded-[8px] border border-[#c9c9c9]/28 bg-[#0c0c0c] p-6 outline outline-1 -outline-offset-[7px] outline-[#c9c9c9]/12 transition-colors duration-300 hover:border-[#b39de6]/45 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none mb-4 flex items-center gap-2.5 text-[#b39de6]"
                >
                  <span className="text-[10px]">✦</span>
                  <span className="h-px w-12 bg-gradient-to-r from-[#b39de6]/65 via-[#c9c9c9]/40 to-transparent" />
                </div>

                <h3 className="prose-reading font-label text-[0.95rem] font-semibold tracking-[0.16em] text-[#efefef] uppercase sm:text-base">
                  {block.heading}
                </h3>

                {/* Left-aligned on narrow mobile cards to avoid rivers; justified editorial on sm+ */}
                <div className="prose-reading sm:prose-book about-narrative mt-4 max-w-[58ch] space-y-3.5">
                  {block.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]"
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
