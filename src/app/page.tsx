import { TripleMoonDivider } from "@/components/ornaments";
import { AboutSection } from "@/components/site/AboutSection";
import { AnnualReadingSection } from "@/components/site/AnnualReadingSection";
import { ComingSoonSection } from "@/components/site/ComingSoonSection";
import { ConsultationsSection } from "@/components/site/ConsultationsSection";
import { ContactFooter } from "@/components/site/ContactFooter";
import { FaqSection } from "@/components/site/FaqSection";
import { FeedbacksSection } from "@/components/site/FeedbacksSection";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { HeroSection } from "@/components/site/HeroSection";
import { MethodsSection } from "@/components/site/MethodsSection";
import { Reveal } from "@/components/site/Reveal";
import { SiteHeader, type NavItem } from "@/components/site/SiteHeader";
import {
  getPublicSiteData,
  type NormalizedCategory,
} from "@/lib/queries/public-site";
import { toRoman } from "@/lib/text-format";

function getCategoryAnchorId(slug: string): string {
  if (slug === "metodos-tematicos") return "metodos";
  return slug;
}

function getCategoryNavLabel(category: NormalizedCategory): string {
  if (category.slug === "consultas") return "Consultas";
  if (category.slug === "jogo-anual") return "Jogo Anual";
  if (category.slug === "metodos-tematicos") return "Métodos";
  return category.name;
}

function getCategoryLede(
  category: NormalizedCategory,
  consultasLede: string,
  metodosLede: string,
): string | null {
  if (category.slug === "consultas") {
    return consultasLede || category.description;
  }
  if (category.slug === "metodos-tematicos") {
    return metodosLede || category.description;
  }
  return category.description;
}

export default async function HomePage() {
  const { settings, categories, faqItems, feedbacks } =
    await getPublicSiteData();

  const activeCategories = categories.filter(
    (category) => category.status === "active" && category.services.length > 0,
  );
  const comingSoonCategories = categories.filter(
    (category) => category.status === "coming_soon",
  );

  // Build sequential chapter Roman numerals dynamically
  let chapterCounter = 1;
  const aboutRoman = toRoman(chapterCounter++);

  const activeCategoryEntries = activeCategories.map((category) => ({
    category,
    anchorId: getCategoryAnchorId(category.slug),
    roman: toRoman(chapterCounter++),
  }));

  const comingSoonRoman =
    comingSoonCategories.length > 0 ? toRoman(chapterCounter++) : "";
  const faqRoman = toRoman(chapterCounter++);
  const feedbacksRoman = toRoman(chapterCounter++);
  const contactRoman = toRoman(chapterCounter++);

  // Build navigation items cleanly from live categories
  const navItems: NavItem[] = [
    { id: "inicio", label: "Início" },
    { id: "sobre", label: "Sobre" },
    ...activeCategoryEntries.map(({ category, anchorId }) => ({
      id: anchorId,
      label: getCategoryNavLabel(category),
    })),
    ...(comingSoonCategories.length > 0
      ? [{ id: "em-breve", label: "Em Breve" }]
      : []),
    { id: "perguntas", label: "Dúvidas" },
    { id: "feedbacks", label: "Feedbacks" },
    { id: "contato", label: "Contato" },
  ];

  return (
    <div className="grimoire-canvas min-h-dvh">
      <SiteHeader
        brandName={settings.brand_name}
        brandSubtitle={settings.brand_subtitle}
        navItems={navItems}
      />

      <main className="overflow-x-clip">
        <HeroSection settings={settings} />

        {/* Silver Triple Moon transition band */}
        <Reveal className="mx-auto max-w-5xl px-4 py-2 sm:px-6 lg:px-8">
          <TripleMoonDivider />
        </Reveal>

        <AboutSection
          roman={aboutRoman}
          title={settings.about_title}
          blocks={settings.aboutBlocks}
        />

        {/* Active service categories rendered dynamically by layout_type */}
        {activeCategoryEntries.map(({ category, anchorId, roman }) => {
          const lede = getCategoryLede(
            category,
            settings.consultas_lede,
            settings.metodos_lede,
          );

          if (category.layout_type === "carousel") {
            return (
              <ConsultationsSection
                key={category.id}
                id={anchorId}
                roman={roman}
                title={category.name}
                lede={lede}
                services={category.services}
                whatsappWaMe={settings.whatsapp_wa_me}
              />
            );
          }

          if (category.layout_type === "featured") {
            return (
              <AnnualReadingSection
                key={category.id}
                id={anchorId}
                roman={roman}
                category={category}
                whatsappWaMe={settings.whatsapp_wa_me}
              />
            );
          }

          return (
            <MethodsSection
              key={category.id}
              id={anchorId}
              roman={roman}
              title={category.name}
              lede={lede}
              services={category.services}
              whatsappWaMe={settings.whatsapp_wa_me}
            />
          );
        })}

        <ComingSoonSection
          roman={comingSoonRoman}
          categories={comingSoonCategories}
        />

        <FaqSection
          roman={faqRoman}
          items={faqItems}
          reminderTitle={settings.faq_reminder_title}
          reminderBody={settings.faq_reminder_body}
        />

        <FeedbacksSection
          roman={feedbacksRoman}
          lede={settings.feedbacks_lede}
          emptyText={settings.feedbacks_empty_text}
          helperText={settings.feedbacks_helper_text}
          feedbacks={feedbacks}
        />

        <ContactFooter roman={contactRoman} settings={settings} />
      </main>

      <FloatingWhatsApp
        message={settings.floating_wa_message}
        whatsappWaMe={settings.whatsapp_wa_me}
      />
    </div>
  );
}
