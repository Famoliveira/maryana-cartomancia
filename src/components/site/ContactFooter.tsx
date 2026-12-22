import { MessageCircle } from "lucide-react";
import {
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
        className="scroll-mt-[76px] px-4 pt-16 pb-20 sm:px-6 sm:pt-22 sm:pb-24 lg:scroll-mt-[84px] lg:px-8"
      >
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f0d17] to-[#07070a] p-7 text-center shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-[#b39de6]/40 sm:p-12">
            <LunarChapterMark roman={roman} />

            <h2 className="font-display text-[2.15rem] leading-tight text-[#f2f1f6] sm:text-[2.75rem]">
              {settings.contact_title}
            </h2>

            {settings.contact_body && (
              <p className="mx-auto mt-4 max-w-xl text-center text-[1.08rem] leading-[1.74] text-[#dad8e0] sm:text-[1.14rem]">
                {settings.contact_body}
              </p>
            )}

            <p className="mt-4 font-label text-sm tracking-[0.18em] text-[#c8c6d0]">
              {settings.whatsapp_display}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={contactWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#e8e8e8]/55 bg-gradient-to-b from-[#231e31] to-[#13101c] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f2f1f6] uppercase shadow-[0_0_24px_rgba(179,157,230,0.18)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6] hover:text-white active:translate-y-0"
              >
                <MessageCircle className="h-4 w-4 text-[#c8b6f5]" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={settings.instagram_pro_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-white/18 bg-transparent px-6 py-3.5 font-label text-[13px] tracking-[0.12em] text-[#e4e2ec] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6]/65 hover:bg-[#b39de6]/10 hover:text-white active:translate-y-0"
              >
                <InstagramIcon className="h-4 w-4 text-[#b39de6]" />
                <span>{settings.instagram_pro_handle}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer
        id="site-footer"
        className="relative border-t border-white/16 bg-[#040406] px-4 py-11 sm:px-6 lg:px-8"
      >
        {/* Double silver top hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[4px] h-px bg-white/[0.07]"
        />

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-center gap-3">
            <MonogramMQ className="h-10 w-10 shrink-0 opacity-95" />
            <div className="leading-tight">
              <p className="font-logo text-lg text-[#f2f1f6]">
                {settings.brand_name}
              </p>
              <p className="font-cormorant text-sm tracking-[0.18em] text-[#c2c0ca] uppercase">
                {settings.brand_subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-[#c8c6d0]">
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <InstagramIcon className="h-4 w-4 text-[#c8b6f5]" />
              <span>Profissional: {settings.instagram_pro_handle}</span>
            </a>

            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              ✦
            </span>

            <a
              href={settings.instagram_personal_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <InstagramIcon className="h-4 w-4 text-[#d2d1d9]" />
              <span>Pessoal: {settings.instagram_personal_handle}</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
