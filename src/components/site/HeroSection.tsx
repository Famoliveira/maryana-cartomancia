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
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const portraitSrc =
    settings.hero_image_url?.trim() || `${basePath}/images/maryana.jpg`;
  const heroWaUrl = buildWhatsAppUrl(
    settings.hero_wa_message,
    settings.whatsapp_wa_me,
  );

  const firstParagraph = paragraphs[0] ?? "";
  const firstChar = firstParagraph.slice(0, 1);
  const firstRest = firstParagraph.slice(1);

  return (
    <section
      id="inicio"
      className="relative scroll-mt-[80px] px-4 pt-6 pb-10 sm:px-6 sm:pt-9 sm:pb-12 lg:scroll-mt-[88px] lg:px-10 lg:pt-9 lg:pb-12"
    >
      {/* Desktop asymmetric 2-column spread: text+CTAs LEFT (above fold at 1440x900), oval portrait RIGHT */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-7 sm:gap-8 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:gap-12">
        {/* Portrait column: top on mobile (order-1), RIGHT on desktop (lg:order-2) */}
        <div className="order-1 flex min-w-0 flex-col items-center lg:order-2 lg:pt-1">
          <div className="relative aspect-[380/480] w-full max-w-[216px] sm:max-w-[260px] lg:max-w-[336px]">
            <div className="portrait-vignette-light absolute inset-x-[10.4%] inset-y-[10%] overflow-hidden rounded-[50%] bg-[#16141a]">
              <Image
                src={portraitSrc}
                alt={`Retrato de ${settings.brand_name}`}
                fill
                priority
                sizes="(max-width: 640px) 200px, (max-width: 1024px) 245px, 315px"
                className="portrait-editorial object-cover object-[54%_25%]"
              />
            </div>

            <BaroqueOvalFrame
              variant="ink"
              className="relative z-10 h-full w-full"
            />
          </div>

          {/* Handwritten signature in Splash (#664a91) & official Instagram */}
          <div className="mt-2 flex flex-col items-center text-center sm:mt-2.5">
            <p className="-rotate-3 font-signature text-[2.05rem] leading-tight text-[#664a91] sm:text-[2.45rem]">
              {settings.brand_name}
            </p>
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-[6px] border border-[#2a2630]/40 bg-[#eae4d8] px-4 py-2 font-label text-xs font-semibold tracking-[0.14em] text-[#16141a] transition-colors duration-200 hover:border-[#4e3675] hover:text-[#4e3675]"
            >
              <InstagramIcon className="h-4 w-4 shrink-0 text-[#4e3675]" />
              <span>{settings.instagram_pro_handle}</span>
            </a>
          </div>
        </div>

        {/* Text & CTAs column: centered header below lg, left-aligned on lg+ so CTAs sit above 1440x900 fold */}
        <div className="order-2 min-w-0 text-center lg:order-1 lg:text-left">
          <p className="mb-2 font-label text-[13px] font-bold tracking-[0.22em] text-[#4e3675] uppercase sm:text-sm">
            {settings.brand_subtitle}
          </p>
          <h1 className="font-display text-[2.05rem] leading-[1.06] tracking-[0.04em] text-[#16141a] uppercase sm:text-[2.7rem] lg:text-[2.95rem]">
            {settings.brand_name}
          </h1>

          <div
            aria-hidden="true"
            className="pointer-events-none mt-3.5 mb-4 flex items-center justify-center gap-2.5 lg:justify-start"
          >
            <span className="h-px w-16 bg-[#2a2630]/75 sm:w-20" />
            <span className="text-[10px] text-[#4e3675]">✦</span>
            <span className="h-px w-16 bg-[#2a2630]/75 sm:w-20 lg:w-10 lg:bg-gradient-to-r lg:from-[#595261]/70 lg:to-transparent" />
          </div>

          <div className="mx-auto max-w-[58ch] space-y-3 lg:mx-0">
            {firstParagraph && (
              <p className="font-display text-[1.32rem] leading-snug text-[#16141a] sm:text-[1.5rem]">
                <span
                  aria-hidden="true"
                  className="mr-0.5 inline-block font-signature text-[2.35rem] leading-[0.8] font-normal text-[#664a91] sm:text-[2.75rem]"
                >
                  {firstChar}
                </span>
                <span className="sr-only">{firstChar}</span>
                {firstRest}
              </p>
            )}

            {paragraphs.slice(1).map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-[1.1rem] leading-[1.66] font-medium text-[#16141a] sm:text-[1.16rem] lg:text-left"
                    : "prose-book-desktop text-[1.08rem] leading-[1.68] text-[#26232b] sm:text-[1.14rem] lg:text-[1.125rem] lg:leading-[1.64]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:mt-6 lg:justify-start">
            <a
              href="#consultas"
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630] bg-[#16141a] px-6 py-3 font-label text-[13px] font-medium tracking-[0.16em] text-[#f1eef6] uppercase outline outline-1 -outline-offset-[4px] outline-[#c6c1ce]/45 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#2a2630] hover:outline-[#b39de6]/80 active:translate-y-0"
            >
              <span>{settings.hero_cta_primary}</span>
              <ArrowDown className="h-4 w-4 shrink-0 text-[#b39de6]" />
            </a>

            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630]/45 bg-[#eae4d8]/80 px-5 py-3 font-label text-[13px] font-semibold tracking-[0.12em] text-[#16141a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4e3675] hover:bg-[#eae4d8] hover:text-[#4e3675] active:translate-y-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#4e3675]" />
              <span>{settings.hero_cta_secondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
