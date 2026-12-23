"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { LeafyBranchDivider, LunarChapterMark } from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import { RichMarkdownText, splitParagraphs } from "@/lib/text-format";
import type { FaqItem } from "@/types/database";

type FaqSectionProps = {
  roman: string;
  items: FaqItem[];
  reminderTitle: string;
  reminderBody: string;
};

export function FaqSection({
  roman,
  items,
  reminderTitle,
  reminderBody,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const handleOpenFaq = (event: Event) => {
      const detail = (event as CustomEvent<{ questionNumber?: number }>).detail;
      const questionNumber = detail?.questionNumber;
      if (!questionNumber || questionNumber < 1) return;

      const targetItem = items[questionNumber - 1];
      if (!targetItem) return;

      setOpenId(targetItem.id);
      requestAnimationFrame(() => {
        const el = document.getElementById(`faq-item-${questionNumber}`);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };

    window.addEventListener("open-faq-item", handleOpenFaq);
    return () => window.removeEventListener("open-faq-item", handleOpenFaq);
  }, [items]);

  const reminderParagraphs = splitParagraphs(reminderBody);

  return (
    <section
      id="perguntas"
      data-hide-floating-wa="true"
      className="relative scroll-mt-[80px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-10"
    >
      <div className="mx-auto max-w-4xl min-w-0">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} tone="light" />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#16141a] uppercase sm:text-[2.5rem]">
            Perguntas frequentes
          </h2>
        </Reveal>

        {/* Parchment accordion with crisp graphite dividers and plum amethyst accents */}
        <Reveal delayMs={60}>
          <div className="mt-10 divide-y divide-[#2a2630]/20 border-y border-[#2a2630]/30 sm:mt-12">
            {items.map((item, index) => {
              const number = index + 1;
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  id={`faq-item-${number}`}
                  className={`scroll-mt-24 transition-colors duration-300 ${
                    isOpen ? "bg-[#eae4d8]/65" : "bg-transparent"
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex min-h-14 w-full cursor-pointer touch-manipulation items-start justify-between gap-4 px-2 py-5 text-left transition-colors duration-200 hover:bg-[#eae4d8]/55 sm:px-5 sm:py-6"
                    >
                      <span className="flex min-w-0 items-start gap-3 sm:gap-4">
                        <span className="mt-1 shrink-0 font-label text-sm font-bold tracking-[0.12em] text-[#4e3675] sm:text-[15px]">
                          {String(number).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 font-display text-[1.24rem] leading-snug text-[#16141a] sm:text-[1.4rem]">
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "rotate-45 border-[#4e3675] bg-[#4e3675] text-[#f3efe7]"
                            : "rotate-0 border-[#2a2630]/45 bg-[#eae4d8] text-[#4e3675] group-hover:border-[#4e3675]"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  {/* Smooth CSS Grid accordion */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`px-2 pt-1 pb-6 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 sm:pb-7 ${
                          isOpen ? "translate-y-0" : "-translate-y-1.5"
                        }`}
                      >
                        <div className="border-t border-[#2a2630]/18 pt-4.5 sm:pl-10">
                          <RichMarkdownText
                            content={item.answer}
                            tone="light"
                            justifyDesktop
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Full-width parchment epigraph box (double rules, balanced full width, no empty half) */}
        {(reminderTitle || reminderParagraphs.length > 0) && (
          <Reveal delayMs={70}>
            <aside className="mt-12 rounded-[8px] border-x border-[#2a2630]/18 border-y-4 border-y-[#2a2630]/45 border-double bg-[#eae4d8] px-5 py-8 sm:mt-14 sm:px-10 sm:py-10">
              <div className="mx-auto max-w-[68ch] text-center">
                <div className="flex items-center justify-center gap-2.5">
                  <span aria-hidden="true" className="text-xs text-[#4e3675]">
                    ✦
                  </span>
                  <h3 className="font-label text-sm font-bold tracking-[0.2em] text-[#16141a] uppercase sm:text-[15px]">
                    {reminderTitle}
                  </h3>
                  <span aria-hidden="true" className="text-xs text-[#4e3675]">
                    ✦
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {reminderParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="prose-book-desktop text-[1.1rem] leading-[1.72] text-[#26232b] sm:text-[1.1875rem] sm:leading-[1.74]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        )}

        <Reveal className="mt-14 sm:mt-16">
          <LeafyBranchDivider tone="light" />
        </Reveal>
      </div>
    </section>
  );
}
