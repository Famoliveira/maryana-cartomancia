import { MessageCircle } from "lucide-react";
import {
  BaroqueCorner,
  InstagramIcon,
  LunarChapterMark,
  MonogramMQ,
} from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { NormalizedSiteSettings } from "@/lib/queries/public-site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type ContactFooterProps = {
  roman: string;
  settings: NormalizedSiteSettings;
};

export function ContactFooter({ roman, settings }: ContactFooterProps) {
  const contactWaUrl = buildWhatsAppUrl(
    settings.contact_wa_message,
    settings.whatsapp_wa_me,
  );

  return (
    <>
      <section
        id="contato"
        data-hide-floating-wa="true"
        className="scroll-mt-[80px] border-t border-[rgba(215,211,222,0.14)] px-4 pt-10 pb-10 sm:px-6 sm:pt-12 sm:pb-12 lg:scroll-mt-[88px] lg:px-8"
      >
        <Reveal>
          <div className="relative mx-auto max-w-4xl rounded-[8px] border border-[rgba(215,211,222,0.34)] bg-[#111016] p-7 text-center outline outline-1 -outline-offset-[7px] outline-[rgba(215,211,222,0.12)] transition-colors duration-300 hover:border-[#b39de6]/55 sm:p-10">
            <BaroqueCorner position="tl" size="sm" tone="dark" />
            <BaroqueCorner position="tr" size="sm" tone="dark" />
            <BaroqueCorner position="bl" size="sm" tone="dark" />
            <BaroqueCorner position="br" size="sm" tone="dark" />

            <div className="relative z-10 min-w-0">
              <LunarChapterMark roman={roman} tone="dark" />

              <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.5rem]">
                {settings.contact_title}
              </h2>

              {settings.contact_body && (
                <p className="mx-auto mt-4 max-w-[54ch] text-center text-[1.125rem] leading-[1.74] text-[#d7d3de] sm:text-[1.1875rem]">
                  {settings.contact_body}
                </p>
              )}

              <p className="mt-4 font-label text-sm tracking-[0.2em] text-[#c6c1ce]">
                {settings.whatsapp_display}
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={contactWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[rgba(215,211,222,0.52)] bg-[#17151f] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#f1eef6] uppercase transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6] hover:bg-[#211833] active:translate-y-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#b39de6]" />
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href={settings.instagram_pro_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[rgba(215,211,222,0.3)] bg-[#0c0b10] px-6 py-3.5 font-label text-[13px] tracking-[0.14em] text-[#d7d3de] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6] hover:bg-[#17151f] hover:text-[#f1eef6] active:translate-y-0"
                >
                  <InstagramIcon className="h-4 w-4 text-[#b39de6]" />
                  <span>{settings.instagram_pro_handle}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer
        id="site-footer"
        data-hide-floating-wa="true"
        className="border-t-4 border-double border-[rgba(215,211,222,0.28)] bg-[#060608] px-4 py-8 sm:px-6 sm:py-9 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <MonogramMQ className="h-10 w-10 shrink-0 opacity-95" />
            <div className="leading-tight">
              <p className="font-logo text-lg text-[#f1eef6]">
                {settings.brand_name}
              </p>
              <p className="font-cormorant text-sm tracking-[0.18em] text-[#a7a1b3] uppercase">
                {settings.brand_subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-[#c6c1ce]">
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 touch-manipulation items-center gap-2 underline-offset-4 transition-colors hover:text-[#f1eef6] hover:underline"
            >
              <InstagramIcon className="h-4 w-4 text-[#b39de6]" />
              <span>Profissional: {settings.instagram_pro_handle}</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden text-[rgba(215,211,222,0.32)] sm:inline"
            >
              ✦
            </span>

            <a
              href={settings.instagram_personal_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 touch-manipulation items-center gap-2 underline-offset-4 transition-colors hover:text-[#f1eef6] hover:underline"
            >
              <InstagramIcon className="h-4 w-4 text-[#c6c1ce]" />
              <span>Pessoal: {settings.instagram_personal_handle}</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
