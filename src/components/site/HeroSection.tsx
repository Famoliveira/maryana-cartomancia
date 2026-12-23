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
      className="relative scroll-mt-[80px] px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14 lg:scroll-mt-[88px] lg:px-10 lg:pt-14 lg:pb-16"
    >
      {/* Desktop asymmetric 2-column spread: text+CTAs LEFT, oval portrait RIGHT; Mobile: calibrated portrait top */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-7 sm:gap-9 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:gap-14">
        {/* Portrait column: top on mobile (order-1), RIGHT on desktop (lg:order-2), aligned to top with zero gap above */}
        <div className="order-1 flex min-w-0 flex-col items-center lg:order-2 lg:pt-1">
          <div className="relative aspect-[380/480] w-full max-w-[216px] sm:max-w-[264px] lg:max-w-[356px]">
            <div className="portrait-vignette-light absolute inset-x-[10.4%] inset-y-[10%] overflow-hidden rounded-[50%] bg-[#16141a]">
              <Image
                src={portraitSrc}
                alt={`Retrato de ${settings.brand_name}`}
                fill
                priority
                sizes="(max-width: 640px) 200px, (max-width: 1024px) 245px, 330px"
                className="portrait-editorial object-cover object-[54%_25%]"
              />
            </div>

            <BaroqueOvalFrame
              variant="ink"
              className="relative z-10 h-full w-full"
            />
          </div>

          {/* Handwritten signature in Splash (#664a91) & official Instagram */}
          <div className="mt-2 flex flex-col items-center text-center sm:mt-3">
            <p className="-rotate-3 font-signature text-[2.05rem] leading-tight text-[#664a91] sm:text-[2.55rem]">
              {settings.brand_name}
            </p>
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-[6px] border border-[#2a2630]/40 bg-[#eae4d8] px-4 py-2 font-label text-xs font-semibold tracking-[0.14em] text-[#16141a] transition-colors duration-200 hover:border-[#4e3675] hover:text-[#4e3675]"
            >
              <InstagramIcon className="h-4 w-4 text-[#4e3675]" />
              <span>{settings.instagram_pro_handle}</span>
            </a>
          </div>
        </div>

        {/* Text & CTAs column: below portrait on mobile (order-2), LEFT on desktop (lg:order-1) */}
        <div className="order-2 min-w-0 lg:order-1">
          <p className="mb-2.5 font-label text-[13px] font-bold tracking-[0.22em] text-[#4e3675] uppercase sm:text-sm">
            {settings.brand_subtitle}
          </p>
          <h1 className="font-display text-[2.1rem] leading-[1.08] tracking-[0.04em] text-[#16141a] uppercase sm:text-[2.85rem] lg:text-[3.3rem]">
            {settings.brand_name}
          </h1>

          <div
            aria-hidden="true"
            className="pointer-events-none mt-4 mb-5 flex items-center gap-2.5 sm:mt-5 sm:mb-6"
          >
            <span className="h-px w-20 bg-[#2a2630]/75" />
            <span className="text-[10px] text-[#4e3675]">✦</span>
            <span className="h-px w-10 bg-gradient-to-r from-[#595261]/70 to-transparent" />
          </div>

          <div className="max-w-[58ch] space-y-3.5 sm:space-y-4">
            {firstParagraph && (
              <p className="prose-reading font-display text-[1.35rem] leading-snug text-[#16141a] sm:text-[1.6rem]">
                <span
                  aria-hidden="true"
                  className="mr-0.5 inline-block font-signature text-[2.45rem] leading-[0.8] font-normal text-[#664a91] sm:text-[2.95rem]"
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
                    ? "prose-reading text-[1.125rem] leading-[1.7] font-medium text-[#16141a] sm:text-[1.2rem]"
                    : "prose-book-desktop text-[1.1rem] leading-[1.72] text-[#26232b] sm:text-[1.1875rem] sm:leading-[1.74]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#consultas"
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630] bg-[#16141a] px-7 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f1eef6] uppercase outline outline-1 -outline-offset-[4px] outline-[#c6c1ce]/45 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#2a2630] hover:outline-[#b39de6]/80 active:translate-y-0"
            >
              <span>{settings.hero_cta_primary}</span>
              <ArrowDown className="h-4 w-4 text-[#b39de6]" />
            </a>

            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630]/45 bg-[#eae4d8]/80 px-6 py-3.5 font-label text-[13px] font-semibold tracking-[0.12em] text-[#16141a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4e3675] hover:bg-[#eae4d8] hover:text-[#4e3675] active:translate-y-0"
            >
              <MessageCircle className="h-4 w-4 text-[#4e3675]" />
              <span>{settings.hero_cta_secondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
