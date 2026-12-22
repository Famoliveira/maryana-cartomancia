"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  CelestialMarginStars,
  LeafyBranchDivider,
  LunarChapterMark,
} from "@/components/ornaments";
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
      className="relative scroll-mt-[80px] border-t border-[#c9c9c9]/14 bg-[#090909]/70 px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <CelestialMarginStars />

      <div className="relative z-10 mx-auto max-w-4xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#efefef] uppercase sm:text-[2.5rem]">
            Perguntas frequentes
          </h2>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 divide-y divide-[#c9c9c9]/20 overflow-hidden rounded-[8px] border border-[#c9c9c9]/30 bg-[#080808] sm:mt-12">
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
                    isOpen ? "bg-white/[0.03]" : "bg-transparent"
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex w-full cursor-pointer touch-manipulation items-start justify-between gap-4 px-5 py-5.5 text-left transition-colors duration-200 hover:bg-white/[0.04] sm:px-7 sm:py-6"
                    >
                      <span className="flex items-start gap-3.5 sm:gap-4">
                        <span className="mt-1 shrink-0 font-label text-xs font-semibold tracking-[0.14em] text-[#cbbaf1] sm:text-sm">
                          {String(number).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[1.28rem] leading-snug text-[#efefef] sm:text-[1.42rem]">
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "rotate-45 border-[#b39de6]/70 bg-[#b39de6]/12 text-[#e6dcfa]"
                            : "rotate-0 border-[#c9c9c9]/32 bg-[#0e0e0e] text-[#c9c9c9] group-hover:border-[#b39de6]/60 group-hover:text-[#efefef]"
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
                        className={`px-5 pt-1 pb-6 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 sm:pb-7 ${
                          isOpen ? "translate-y-0" : "-translate-y-1.5"
                        }`}
                      >
                        <div className="border-t border-[#c9c9c9]/16 pt-4.5 sm:pl-10">
                          <RichMarkdownText content={item.answer} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial reminder plate */}
        {(reminderTitle || reminderParagraphs.length > 0) && (
          <Reveal delayMs={75}>
            <aside className="mt-9 rounded-[8px] border border-[#c9c9c9]/35 bg-[#0c0c0c] p-6 outline outline-1 -outline-offset-[6px] outline-[#c9c9c9]/12 sm:mt-11 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="text-xs text-[#b39de6]">
                  ✦
                </span>
                <h3 className="font-label text-sm font-semibold tracking-[0.2em] text-[#efefef] uppercase">
                  {reminderTitle}
                </h3>
              </div>
              <div className="prose-book mt-4 max-w-[58ch] space-y-4">
                {reminderParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]"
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
