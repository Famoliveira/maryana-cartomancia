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
        className="scroll-mt-[80px] px-4 pt-16 pb-20 sm:px-6 sm:pt-22 sm:pb-24 lg:scroll-mt-[88px] lg:px-8"
      >
        <Reveal>
          <div className="relative mx-auto max-w-3xl rounded-[8px] border border-[#c9c9c9]/36 bg-[#090909] p-8 text-center outline outline-1 -outline-offset-[7px] outline-[#c9c9c9]/12 transition-colors duration-300 hover:border-[#b39de6]/45 sm:p-12">
            <BaroqueCorner position="tl" size="sm" />
            <BaroqueCorner position="tr" size="sm" />
            <BaroqueCorner position="bl" size="sm" />
            <BaroqueCorner position="br" size="sm" />

            <div className="relative z-10">
              <LunarChapterMark roman={roman} />

              <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#efefef] uppercase sm:text-[2.5rem]">
                {settings.contact_title}
              </h2>

              {settings.contact_body && (
                <p className="mx-auto mt-4 max-w-[54ch] text-center text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]">
                  {settings.contact_body}
                </p>
              )}

              <p className="mt-4 font-label text-sm tracking-[0.2em] text-[#c9c9c9]">
                {settings.whatsapp_display}
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={contactWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#c9c9c9]/60 bg-[#0e0e0e] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#efefef] uppercase transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/85 hover:bg-white/[0.06] active:translate-y-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#b39de6]" />
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href={settings.instagram_pro_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#c9c9c9]/32 bg-[#0b0b0b] px-6 py-3.5 font-label text-[13px] tracking-[0.14em] text-[#d4d4d4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6]/70 hover:bg-white/[0.06] hover:text-[#efefef] active:translate-y-0"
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
        className="border-t-4 border-double border-[#c9c9c9]/32 bg-[#040404] px-4 py-11 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <MonogramMQ className="h-10 w-10 shrink-0 opacity-95" />
            <div className="leading-tight">
              <p className="font-logo text-lg text-[#efefef]">
                {settings.brand_name}
              </p>
              <p className="font-cormorant text-sm tracking-[0.18em] text-[#ababab] uppercase">
                {settings.brand_subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-[#c9c9c9]">
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex touch-manipulation items-center gap-2 underline-offset-4 transition-colors hover:text-[#efefef] hover:underline"
            >
              <InstagramIcon className="h-4 w-4 text-[#b39de6]" />
              <span>Profissional: {settings.instagram_pro_handle}</span>
            </a>

            <span aria-hidden="true" className="hidden text-[#c9c9c9]/35 sm:inline">
              ✦
            </span>

            <a
              href={settings.instagram_personal_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex touch-manipulation items-center gap-2 underline-offset-4 transition-colors hover:text-[#efefef] hover:underline"
            >
              <InstagramIcon className="h-4 w-4 text-[#c9c9c9]" />
              <span>Pessoal: {settings.instagram_personal_handle}</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
