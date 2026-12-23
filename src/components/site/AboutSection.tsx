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
      className="prose-book-desktop text-[1.1rem] leading-[1.72] text-[#26232b] sm:text-[1.1875rem] sm:leading-[1.74]"
    >
      <span aria-hidden="true" className="woodcut-dropcap">
        {firstLetter}
      </span>
      <span className="sr-only">{firstLetter}</span>
      {remainder}
    </p>
  );
}

function AboutArticle({
  block,
  isClosingColophon = false,
}: {
  block: AboutBlock;
  isClosingColophon?: boolean;
}) {
  return (
    <article
      className={
        isClosingColophon
          ? "min-w-0 rounded-[8px] border border-[#2a2630]/24 bg-[#eae4d8]/80 p-5.5 outline outline-1 -outline-offset-[5px] outline-[#2a2630]/12 sm:p-7"
          : "min-w-0"
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none mb-3 flex items-center gap-2.5 text-[#4e3675]"
      >
        <span className="text-[11px]">✦</span>
        <span className="h-px w-12 bg-[#2a2630]/50" />
      </div>
      <h3 className="prose-reading font-label text-[0.98rem] font-bold tracking-[0.14em] text-[#16141a] uppercase sm:text-[1.04rem]">
        {block.heading}
      </h3>

      <div className="about-narrative mt-4 max-w-[58ch] space-y-3.5">
        {block.paragraphs.map((paragraph, pIndex) =>
          pIndex === 0 ? (
            renderParagraphWithWoodcutDropCap(paragraph, pIndex)
          ) : (
            <p
              key={pIndex}
              className="prose-book-desktop text-[1.1rem] leading-[1.72] text-[#26232b] sm:text-[1.1875rem] sm:leading-[1.74]"
            >
              {paragraph}
            </p>
          ),
        )}
      </div>
    </article>
  );
}

export function AboutSection({ roman, title, blocks }: AboutSectionProps) {
  // Split sequentially into 2 balanced book-spread columns (Left: 1 & 2, Right: 3 & 4)
  // so both columns carry equal paragraph rhythm with zero empty right-side hole.
  const splitPoint = Math.ceil(blocks.length / 2);
  const leftBlocks = blocks.slice(0, splitPoint);
  const rightBlocks = blocks.slice(splitPoint);

  return (
    <section
      id="sobre"
      className="relative scroll-mt-[80px] px-4 pt-9 pb-10 sm:px-6 sm:pt-12 sm:pb-12 lg:scroll-mt-[88px] lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} tone="light" />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#16141a] uppercase sm:text-[2.5rem]">
            {title}
          </h2>
        </Reveal>

        {/* True 2-column open-book spread with central vertical graphite rule */}
        <div className="mt-9 grid grid-cols-1 gap-8 sm:mt-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#2a2630]/24">
          <div className="flex min-w-0 flex-col gap-8 md:pr-10 lg:pr-12">
            {leftBlocks.map((block, index) => (
              <Reveal
                key={`${block.heading}-${index}`}
                delayMs={index * 60}
                className={
                  index > 0 ? "border-t border-[#2a2630]/20 pt-8" : undefined
                }
              >
                <AboutArticle block={block} />
              </Reveal>
            ))}
          </div>

          <div className="flex min-w-0 flex-col gap-8 border-t border-[#2a2630]/20 pt-8 md:border-t-0 md:pt-0 md:pl-10 lg:pl-12">
            {rightBlocks.map((block, index) => {
              const isLast = index === rightBlocks.length - 1 && blocks.length >= 4;
              return (
                <Reveal
                  key={`${block.heading}-${splitPoint + index}`}
                  delayMs={index * 60}
                  className={
                    index > 0 && !isLast
                      ? "border-t border-[#2a2630]/20 pt-8"
                      : undefined
                  }
                >
                  <AboutArticle block={block} isClosingColophon={isLast} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
