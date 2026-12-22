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
      className="relative scroll-mt-[80px] px-4 pt-9 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:scroll-mt-[88px] lg:px-10 lg:py-20"
    >
      {/* Desktop asymmetric 2-column book spread: portrait LEFT, welcome prose RIGHT */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-16">
        {/* Left column (top on mobile): pure B&W oval portrait inside heavy black baroque frame */}
        <div className="flex min-w-0 flex-col items-center">
          <div className="relative aspect-[380/480] w-full max-w-[258px] sm:max-w-[300px] lg:max-w-[348px]">
            <div className="portrait-vignette-light absolute inset-x-[10.4%] inset-y-[10%] overflow-hidden rounded-[50%] bg-[#16141a]">
              <Image
                src={portraitSrc}
                alt={`Retrato de ${settings.brand_name}`}
                fill
                priority
                sizes="(max-width: 640px) 235px, (max-width: 1024px) 275px, 320px"
                className="portrait-editorial object-cover object-[54%_25%]"
              />
            </div>

            <BaroqueOvalFrame
              variant="ink"
              className="relative z-10 h-full w-full"
            />
          </div>

          {/* Handwritten signature in Splash (#664a91) & official Instagram */}
          <div className="mt-3 flex flex-col items-center text-center">
            <p className="-rotate-3 font-signature text-[2.2rem] leading-tight text-[#664a91] sm:text-[2.65rem]">
              {settings.brand_name}
            </p>
            <a
              href={settings.instagram_pro_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-[6px] border border-[#2a2630]/35 bg-[#eae4d8] px-4 py-2 font-label text-xs font-medium tracking-[0.14em] text-[#26232b] transition-colors duration-200 hover:border-[#664a91] hover:text-[#664a91]"
            >
              <InstagramIcon className="h-4 w-4 text-[#664a91]" />
              <span>{settings.instagram_pro_handle}</span>
            </a>
          </div>
        </div>

        {/* Right column (below portrait on mobile): editorial greeting with Splash drop-cap S */}
        <div className="min-w-0">
          <p className="mb-3 font-label text-xs font-semibold tracking-[0.26em] text-[#664a91] uppercase sm:text-[13px]">
            {settings.brand_subtitle}
          </p>
          <h1 className="font-display text-[2.2rem] leading-[1.1] tracking-[0.04em] text-[#16141a] uppercase sm:text-[2.9rem] lg:text-[3.3rem]">
            {settings.brand_name}
          </h1>

          <div
            aria-hidden="true"
            className="pointer-events-none mt-5 mb-6 flex items-center gap-2.5"
          >
            <span className="h-px w-20 bg-[#2a2630]/65" />
            <span className="text-[10px] text-[#664a91]">✦</span>
            <span className="h-px w-10 bg-gradient-to-r from-[#857f8c]/65 to-transparent" />
          </div>

          <div className="max-w-[58ch] space-y-4">
            {firstParagraph && (
              <p className="prose-reading font-display text-[1.4rem] leading-snug text-[#16141a] sm:text-[1.6rem]">
                <span
                  aria-hidden="true"
                  className="mr-0.5 inline-block font-signature text-[2.5rem] leading-[0.8] font-normal text-[#664a91] sm:text-[2.95rem]"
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
                    ? "prose-reading text-[1.14rem] leading-[1.72] font-medium text-[#16141a] sm:text-[1.2rem]"
                    : "prose-book-desktop text-[1.125rem] leading-[1.74] text-[#26232b] sm:text-[1.1875rem]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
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
              className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630]/40 bg-[#eae4d8]/70 px-6 py-3.5 font-label text-[13px] font-medium tracking-[0.12em] text-[#16141a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#664a91] hover:bg-[#eae4d8] hover:text-[#664a91] active:translate-y-0"
            >
              <MessageCircle className="h-4 w-4 text-[#664a91]" />
              <span>{settings.hero_cta_secondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
