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
export function renderInlineBold(
  text: string,
  tone: "light" | "dark" = "dark",
): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  const boldClass =
    tone === "light"
      ? "font-semibold text-[#16141a]"
      : "font-semibold text-[#f1eef6]";

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className={boldClass}>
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
  tone = "dark",
  justifyDesktop = true,
}: {
  content: string;
  className?: string;
  tone?: "light" | "dark";
  justifyDesktop?: boolean;
}) {
  const blocks = parseSimpleMarkdown(content);
  const headingColor = tone === "light" ? "text-[#16141a]" : "text-[#f1eef6]";
  const textColor = tone === "light" ? "text-[#26232b]" : "text-[#d7d3de]";
  const bulletColor = tone === "light" ? "text-[#4e3675]" : "text-[#b39de6]";

  return (
    <div className={`min-w-0 space-y-4 ${className}`}>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h4
              key={index}
              className={`prose-reading pt-3 font-label text-sm font-bold tracking-[0.16em] uppercase ${headingColor}`}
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
                  className={`flex items-start gap-3 text-[1.08rem] leading-[1.72] sm:text-[1.14rem] ${textColor}`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 shrink-0 text-[10px] ${bulletColor}`}
                  >
                    ✦
                  </span>
                  <span className="min-w-0">{renderInlineBold(item, tone)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={index}
            className={`${
              justifyDesktop ? "prose-book-desktop" : "prose-reading"
            } max-w-[62ch] text-[1.1rem] leading-[1.72] sm:text-[1.1875rem] sm:leading-[1.74] ${textColor}`}
          >
            {renderInlineBold(block.text, tone)}
          </p>
        );
      })}
    </div>
  );
}
