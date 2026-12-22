import { LunarChapterMark } from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { AboutBlock } from "@/types/database";

type AboutSectionProps = {
  roman: string;
  title: string;
  blocks: AboutBlock[];
};

function renderParagraphWithWoodcutDropCap(text: string, key: number) {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const firstLetter = trimmed.slice(0, 1);
  const remainder = trimmed.slice(1);

  return (
    <p
      key={key}
      className="prose-book-desktop text-[1.125rem] leading-[1.74] text-[#26232b] sm:text-[1.1875rem]"
    >
      <span aria-hidden="true" className="woodcut-dropcap">
        {firstLetter}
      </span>
      <span className="sr-only">{firstLetter}</span>
      {remainder}
    </p>
  );
}

export function AboutSection({ roman, title, blocks }: AboutSectionProps) {
  const topRow = blocks.slice(0, 2);
  const bottomRow = blocks.slice(2);

  return (
    <section
      id="sobre"
      className="relative scroll-mt-[80px] px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:scroll-mt-[88px] lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} tone="light" />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#16141a] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
        </Reveal>

        {/* Open-book 2-column spread on desktop with vertical central graphite rule; clean single column on mobile */}
        <div className="mt-10 sm:mt-13">
          {topRow.length > 0 && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#2a2630]/22">
              {topRow.map((block, index) => (
                <Reveal
                  key={`${block.heading}-${index}`}
                  delayMs={index * 60}
                  className={
                    index === 0
                      ? "min-w-0 md:pr-10 lg:pr-12"
                      : "min-w-0 border-t border-[#2a2630]/18 pt-8 md:border-t-0 md:pt-0 md:pl-10 lg:pl-12"
                  }
                >
                  <article className="min-w-0">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none mb-3 flex items-center gap-2.5 text-[#664a91]"
                    >
                      <span className="text-[10px]">✦</span>
                      <span className="h-px w-10 bg-[#2a2630]/40" />
                    </div>
                    <h3 className="prose-reading font-label text-[0.95rem] font-semibold tracking-[0.15em] text-[#16141a] uppercase sm:text-base">
                      {block.heading}
                    </h3>

                    <div className="about-narrative mt-4 max-w-[58ch] space-y-3.5">
                      {block.paragraphs.map((paragraph, pIndex) =>
                        pIndex === 0 ? (
                          renderParagraphWithWoodcutDropCap(paragraph, pIndex)
                        ) : (
                          <p
                            key={pIndex}
                            className="prose-book-desktop text-[1.125rem] leading-[1.74] text-[#26232b] sm:text-[1.1875rem]"
                          >
                            {paragraph}
                          </p>
                        ),
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {bottomRow.length > 0 && (
            <div className="mt-8 border-t border-[#2a2630]/22 pt-8 md:mt-12 md:pt-12">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#2a2630]/22">
                {bottomRow.map((block, index) => (
                  <Reveal
                    key={`${block.heading}-${index + 2}`}
                    delayMs={index * 60}
                    className={
                      index === 0
                        ? "min-w-0 md:pr-10 lg:pr-12"
                        : "min-w-0 border-t border-[#2a2630]/18 pt-8 md:border-t-0 md:pt-0 md:pl-10 lg:pl-12"
                    }
                  >
                    <article className="min-w-0">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none mb-3 flex items-center gap-2.5 text-[#664a91]"
                      >
                        <span className="text-[10px]">✦</span>
                        <span className="h-px w-10 bg-[#2a2630]/40" />
                      </div>
                      <h3 className="prose-reading font-label text-[0.95rem] font-semibold tracking-[0.15em] text-[#16141a] uppercase sm:text-base">
                        {block.heading}
                      </h3>

                      <div className="about-narrative mt-4 max-w-[58ch] space-y-3.5">
                        {block.paragraphs.map((paragraph, pIndex) =>
                          pIndex === 0 ? (
                            renderParagraphWithWoodcutDropCap(paragraph, pIndex)
                          ) : (
                            <p
                              key={pIndex}
                              className="prose-book-desktop text-[1.125rem] leading-[1.74] text-[#26232b] sm:text-[1.1875rem]"
                            >
                              {paragraph}
                            </p>
                          ),
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
