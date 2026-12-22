import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import {
  BaroqueOvalFrame,
  CelestialMarginStars,
  InstagramIcon,
} from "@/components/ornaments";
import type { NormalizedSiteSettings } from "@/lib/queries/public-site";
import { splitParagraphs } from "@/lib/text-format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type HeroSectionProps = {
  settings: NormalizedSiteSettings;
};

export function HeroSection({ settings }: HeroSectionProps) {
  const paragraphs = splitParagraphs(settings.hero_intro);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const portraitSrc =
    settings.hero_image_url?.trim() || `${basePath}/images/maryana.jpg`;
  const heroWaUrl = buildWhatsAppUrl(
    settings.hero_wa_message,
    settings.whatsapp_wa_me,
  );

  return (
    <section
      id="inicio"
      className="relative scroll-mt-[80px] px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:scroll-mt-[88px] lg:px-8 lg:py-20"
    >
      <CelestialMarginStars />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:gap-14">
        {/* Portrait column: pure B&W photographic portrait inside rich silver baroque oval */}
        <div className="animate-hero-emerge order-1 flex flex-col items-center lg:order-2">
          <div className="relative aspect-[380/480] w-[264px] sm:w-[308px] lg:w-[356px]">
            {/* Restrained moonlit amethyst aura behind the oval frame (never over the face) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(179,157,230,0.12)_0%,rgba(228,228,228,0.03)_46%,transparent_72%)] blur-xl"
            />

            {/* Pure B&W oval portrait with black inner vignette */}
            <div className="portrait-vignette absolute inset-x-[10.4%] inset-y-[10%] overflow-hidden rounded-[50%] bg-[#080808]">
              <Image
                src={portraitSrc}
                alt={`Retrato de ${settings.brand_name}`}
                fill
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 280px, 320px"
                className="portrait-editorial object-cover object-[54%_25%]"
              />
            </div>

            <BaroqueOvalFrame className="relative z-10 h-full w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.85)]" />
          </div>

          {/* Permitted amethyst point #1: handwritten signature in Splash (#b39de6) */}
          <div className="mt-3 flex flex-col items-center text-center">
            <p className="-rotate-3 font-signature text-[2.25rem] leading-tight text-[#b39de6] sm:text-[2.65rem]">
              {settings.brand_name}
            </p>
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex min-h-10 touch-manipulation items-center gap-2 rounded-[6px] border border-[#c9c9c9]/32 bg-[#0b0b0b] px-4 py-1.5 font-label text-xs tracking-[0.15em] text-[#d4d4d4] transition-colors duration-200 hover:border-[#b39de6]/70 hover:bg-white/[0.06] hover:text-[#efefef]"
            >
              <InstagramIcon className="h-4 w-4 text-[#b39de6]" />
              <span>{settings.instagram_pro_handle}</span>
            </a>
          </div>
        </div>

        {/* Welcome text & monochrome onyx/silver CTAs */}
        <div
          style={{ animationDelay: "90ms" }}
          className="animate-hero-emerge order-2 lg:order-1"
        >
          <p className="mb-3 font-label text-xs font-medium tracking-[0.28em] text-[#cbbaf1] uppercase sm:text-[13px]">
            {settings.brand_subtitle}
          </p>
          <h1 className="font-display text-[2.35rem] leading-[1.1] tracking-[0.04em] text-[#efefef] uppercase sm:text-[3rem] lg:text-[3.35rem]">
            {settings.brand_name}
          </h1>

          <div
            aria-hidden="true"
            className="pointer-events-none mt-5 mb-6 flex items-center gap-2.5"
          >
            <span className="h-px w-20 bg-[#c9c9c9]/65" />
            <span className="text-[9px] text-[#b39de6]">✦</span>
            <span className="h-px w-10 bg-gradient-to-r from-[#c9c9c9]/45 to-transparent" />
          </div>

          <div className="max-w-[58ch] space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "prose-reading font-display text-[1.45rem] leading-snug text-[#efefef] sm:text-[1.65rem]"
                    : index === 1
                      ? "prose-reading text-[1.15rem] leading-[1.74] text-[#e4e4e4] sm:text-[1.2rem]"
                      : "prose-book text-[1.125rem] leading-[1.76] text-[#d4d4d4] sm:text-[1.1875rem]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#consultas"
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#c9c9c9]/55 bg-[#0e0e0e] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#efefef] uppercase shadow-[0_0_20px_rgba(179,157,230,0.08)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/80 hover:bg-white/[0.06] active:translate-y-0"
            >
              <span>{settings.hero_cta_primary}</span>
              <ArrowDown className="h-4 w-4 text-[#b39de6]" />
            </a>

            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#c9c9c9]/32 bg-[#0a0a0a] px-6 py-3.5 font-label text-[13px] tracking-[0.13em] text-[#d4d4d4] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b39de6]/70 hover:bg-white/[0.06] hover:text-[#efefef] active:translate-y-0"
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
