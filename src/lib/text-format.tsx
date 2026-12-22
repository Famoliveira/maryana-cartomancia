import type { ReactNode } from "react";

const ROMAN_MAP: Array<[number, string]> = [
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(num: number): string {
  if (num <= 0) return "";
  let value = Math.floor(num);
  let result = "";
  for (const [arabic, roman] of ROMAN_MAP) {
    while (value >= arabic) {
      result += roman;
      value -= arabic;
    }
  }
  return result;
}

export function splitParagraphs(text: string | null | undefined): string[] {
  if (!text) return [];
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/**
 * Safely renders **bold** segments without dangerouslySetInnerHTML.
 */
export function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[#efefef]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

type MarkdownBlock =
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "paragraph"; text: string };

function parseSimpleMarkdown(content: string): MarkdownBlock[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({ type: "paragraph", text: paragraphLines.join(" ").trim() });
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: "list", items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", text: line.slice(4).trim() });
      continue;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.slice(2).trim());
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

export function RichMarkdownText({
  content,
  className = "",
  justifyParagraphs = true,
}: {
  content: string;
  className?: string;
  justifyParagraphs?: boolean;
}) {
  const blocks = parseSimpleMarkdown(content);

  return (
    <div className={`space-y-4 ${className}`}>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h4
              key={index}
              className="prose-reading pt-3 font-label text-sm font-semibold tracking-[0.18em] text-[#e4e4e4] uppercase"
            >
              {block.text}
            </h4>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={index} className="prose-reading space-y-3 pl-0.5">
              {block.items.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="flex items-start gap-3 text-[1.08rem] leading-[1.72] text-[#d4d4d4] sm:text-[1.14rem]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 shrink-0 text-[10px] text-[#b39de6]"
                  >
                    ✦
                  </span>
                  <span>{renderInlineBold(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={index}
            className={`${
              justifyParagraphs ? "prose-book" : "prose-reading"
            } max-w-[58ch] text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]`}
          >
            {renderInlineBold(block.text)}
          </p>
        );
      })}
    </div>
  );
}
