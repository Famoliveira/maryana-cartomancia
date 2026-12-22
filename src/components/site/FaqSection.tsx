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

  // Listen for programmatic FAQ open requests (e.g., "pergunta 12" link in Methods)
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
      className="scroll-mt-[76px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[84px] lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[2.15rem] leading-tight text-[#f2f1f6] sm:text-[2.75rem]">
            Perguntas frequentes
          </h2>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 divide-y divide-white/12 overflow-hidden rounded-2xl border border-white/14 bg-[#08080b]/95 sm:mt-12">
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
                    isOpen ? "bg-[#b39de6]/[0.045]" : "bg-transparent"
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex w-full cursor-pointer touch-manipulation items-start justify-between gap-4 px-5 py-5.5 text-left transition-colors duration-200 hover:bg-white/[0.03] sm:px-7 sm:py-6"
                    >
                      <span className="flex items-start gap-3.5 sm:gap-4">
                        <span
                          className={`mt-1 shrink-0 font-label text-xs font-semibold tracking-[0.12em] transition-colors duration-200 sm:text-sm ${
                            isOpen ? "text-[#d5c7f7]" : "text-[#b39de6]"
                          }`}
                        >
                          {String(number).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-[1.25rem] leading-snug transition-colors duration-200 sm:text-[1.4rem] ${
                            isOpen
                              ? "text-white"
                              : "text-[#f2f1f6] group-hover:text-white"
                          }`}
                        >
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "rotate-45 border-[#b39de6]/65 bg-[#b39de6]/15 text-[#dfd3fa]"
                            : "rotate-0 border-white/15 bg-white/[0.03] text-[#d2d1d9] group-hover:border-[#b39de6]/45 group-hover:text-white"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  {/* Smooth CSS Grid row height + opacity + subtle translateY transition */}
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
                        className={`px-5 pt-1 pb-6 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 sm:pb-7 ${
                          isOpen ? "translate-y-0" : "-translate-y-1.5"
                        }`}
                      >
                        <div className="border-t border-white/[0.08] pt-4.5 sm:pl-10">
                          <RichMarkdownText
                            content={item.answer}
                            justifyParagraphs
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

        {/* Editorial reminder callout */}
        {(reminderTitle || reminderParagraphs.length > 0) && (
          <Reveal delayMs={80}>
            <aside className="mt-9 rounded-2xl border border-[#b39de6]/32 bg-gradient-to-b from-[#120f1c] to-[#08070d] p-6 sm:mt-11 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="text-xs text-[#c8b6f5]">
                  ✦
                </span>
                <h3 className="font-label text-sm font-semibold tracking-[0.18em] text-[#ece5fc] uppercase">
                  {reminderTitle}
                </h3>
              </div>
              <div className="mt-4 space-y-4">
                {reminderParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="prose-book text-[1.125rem] leading-[1.74] text-[#dad8e0] sm:text-[1.1875rem]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </aside>
          </Reveal>
        )}

        <Reveal className="mt-15 sm:mt-18">
          <LeafyBranchDivider />
        </Reveal>
      </div>
    </section>
  );
}
