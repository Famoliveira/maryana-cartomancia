"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyPhoneButton({ displayPhone }: { displayPhone: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(displayPhone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older mobile WebViews without Clipboard API
      const textarea = document.createElement("textarea");
      textarea.value = displayPhone;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      <span className="font-label text-sm tracking-[0.18em] text-[#e4e1ea]">
        {displayPhone}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copiar número ${displayPhone}`}
        className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-medium tracking-[0.12em] text-[#e4e1ea] uppercase transition-colors hover:border-[#b39de6] hover:text-[#f1eef6] active:scale-95"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
            <span>Copiado</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 shrink-0 text-[#b39de6]" />
            <span>Copiar</span>
          </>
        )}
      </button>
    </div>
  );
}
