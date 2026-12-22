import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import { BaroqueOvalFrame, InstagramIcon } from "@/components/ornaments";
import type { NormalizedSiteSettings } from "@/lib/queries/public-site";
import { splitParagraphs } from "@/lib/text-format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type HeroSectionProps = {
  settings: NormalizedSiteSettings;
};

export function HeroSection({ settings }: HeroSectionProps) {
  const paragraphs = splitParagraphs(settings.hero_intro);
  const portraitSrc = settings.hero_image_url?.trim() || "/images/maryana.jpg";
  const heroWaUrl = buildWhatsAppUrl(
    settings.hero_wa_message,
    settings.whatsapp_wa_me,
  );

  return (
    <section
      id="inicio"
      className="relative scroll-mt-[76px] overflow-x-clip px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:scroll-mt-[84px] lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:gap-14">
        {/* Portrait column: top focal point on mobile, right editorial spread on desktop */}
        <div className="animate-hero-emerge order-1 flex flex-col items-center lg:order-2">
          <div className="relative aspect-[360/460] w-[256px] sm:w-[300px] lg:w-[348px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(179,157,230,0.17)_0%,rgba(232,232,232,0.04)_44%,transparent_72%)] blur-xl"
            />

            <div className="portrait-duotone portrait-vignette absolute inset-x-[9.7%] inset-y-[9.1%] overflow-hidden rounded-[50%] bg-[#0a090e]">
              <Image
                src={portraitSrc}
                alt={`Retrato de ${settings.brand_name}`}
                fill
                priority
                sizes="(max-width: 640px) 230px, (max-width: 1024px) 270px, 315px"
                className="portrait-editorial object-cover object-[54%_25%]"
              />
            </div>

            <BaroqueOvalFrame className="relative z-10 h-full w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)]" />
          </div>

          {/* Handwritten signature & official professional Instagram */}
          <div className="mt-3.5 flex flex-col items-center text-center">
            <p className="-rotate-2 font-signature text-[2.2rem] leading-tight text-[#b39de6] drop-shadow-[0_2px_14px_rgba(179,157,230,0.3)] sm:text-[2.6rem]">
              {settings.brand_name}
            </p>
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/14 bg-[#0b0a10]/85 px-4 py-1.5 font-label text-xs tracking-[0.14em] text-[#dad8e0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6]/60 hover:text-white"
            >
              <InstagramIcon className="h-4 w-4 text-[#b39de6]" />
              <span>{settings.instagram_pro_handle}</span>
            </a>
          </div>
        </div>

        {/* Welcome text & CTAs */}
        <div
          style={{ animationDelay: "90ms" }}
          className="animate-hero-emerge order-2 lg:order-1"
        >
          <p className="mb-3 font-label text-xs font-medium tracking-[0.26em] text-[#c8b6f5] uppercase sm:text-[13px]">
            {settings.brand_subtitle}
          </p>
          <h1 className="font-display text-[2.45rem] leading-[1.1] tracking-[-0.01em] text-[#f2f1f6] sm:text-5xl lg:text-[3.6rem]">
            {settings.brand_name}
          </h1>

          <div
            aria-hidden="true"
            className="mt-5 mb-6 h-px w-28 bg-gradient-to-r from-[#b39de6]/85 via-[#d2d1d9]/55 to-transparent"
          />

          <div className="space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "prose-left font-display text-[1.45rem] leading-snug text-[#f2f1f6] sm:text-[1.65rem]"
                    : index === 1
                      ? "prose-left text-[1.125rem] leading-[1.72] text-[#e4e2ec] sm:text-[1.1875rem]"
                      : "prose-book text-[1.125rem] leading-[1.74] text-[#dad8e0] sm:text-[1.1875rem]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#consultas"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#e8e8e8]/50 bg-gradient-to-b from-[#1e1b29] to-[#0f0d16] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f2f1f6] uppercase shadow-[0_0_24px_rgba(179,157,230,0.14)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/85 hover:bg-[#231f31] hover:text-white active:translate-y-0"
            >
              <span>{settings.hero_cta_primary}</span>
              <ArrowDown className="h-4 w-4 text-[#c8b6f5]" />
            </a>

            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-white/18 bg-transparent px-6 py-3.5 font-label text-[13px] tracking-[0.12em] text-[#e0dee8] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/65 hover:bg-[#b39de6]/10 hover:text-white active:translate-y-0"
            >
              <MessageCircle className="h-4 w-4 text-[#b39de6]" />
              <span>{settings.hero_cta_secondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
