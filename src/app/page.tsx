import {
  DaggerDivider,
  FolioBindingDivider,
  TripleMoonDivider,
} from "@/components/ornaments";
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

  let chapterCounter = 1;
  const aboutRoman = toRoman(chapterCounter++);

  const activeCategoryEntries = activeCategories.map((category) => ({
    category,
    anchorId: getCategoryAnchorId(category.slug),
    roman: toRoman(chapterCounter++),
  }));

  const sealedRoman =
    comingSoonCategories.length > 0 ? toRoman(chapterCounter++) : "";
  const faqRoman = toRoman(chapterCounter++);
  const feedbacksRoman = toRoman(chapterCounter++);
  const contactRoman = toRoman(chapterCounter++);

  const navItems: NavItem[] = [
    { id: "inicio", label: "Início" },
    { id: "sobre", label: "Sobre" },
    ...activeCategoryEntries.map(({ category, anchorId }) => ({
      id: anchorId,
      label: getCategoryNavLabel(category),
    })),
    ...(comingSoonCategories.length > 0
      ? [{ id: "paginas-seladas", label: "Seladas" }]
      : []),
    { id: "perguntas", label: "Dúvidas" },
    { id: "feedbacks", label: "Feedbacks" },
    { id: "contato", label: "Contato" },
  ];

  return (
    <div className="min-h-dvh bg-[#08080a]">
      <SiteHeader
        brandName={settings.brand_name}
        brandSubtitle={settings.brand_subtitle}
        navItems={navItems}
      />

      <main className="overflow-x-clip">
        {/* FÓLIO CLARO 1 — Hero + divisor adaga + Sobre (Cap I) + fecho Lua Tripla */}
        <div className="folio-light overflow-x-clip">
          <div className="mx-auto max-w-[1360px] lg:border-x lg:border-[#2a2630]/14">
            <HeroSection settings={settings} />

            <Reveal>
              <DaggerDivider />
            </Reveal>

            <AboutSection
              roman={aboutRoman}
              title={settings.about_title}
              blocks={settings.aboutBlocks}
            />

            <Reveal className="pb-6 sm:pb-8">
              <TripleMoonDivider variant="ink" />
            </Reveal>
          </div>
        </div>

        {/* Troca 1 — Filete de encadernação */}
        <FolioBindingDivider direction="light-to-dark" />

        {/* FÓLIO ESCURO 1 — Consultas (II), Jogo Anual (III), Métodos (IV), Páginas Seladas (V) */}
        <div className="folio-dark overflow-x-clip">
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
            roman={sealedRoman}
            categories={comingSoonCategories}
          />
        </div>

        {/* Troca 2 — Filete de encadernação */}
        <FolioBindingDivider direction="dark-to-light" />

        {/* FÓLIO CLARO 2 — Perguntas Frequentes (VI) + Epígrafe "Um último lembrete" */}
        <div className="folio-light overflow-x-clip">
          <div className="mx-auto max-w-[1360px] lg:border-x lg:border-[#2a2630]/14">
            <FaqSection
              roman={faqRoman}
              items={faqItems}
              reminderTitle={settings.faq_reminder_title}
              reminderBody={settings.faq_reminder_body}
            />
          </div>
        </div>

        {/* Troca 3 — Filete de encadernação */}
        <FolioBindingDivider direction="light-to-dark" />

        {/* FÓLIO ESCURO 2 — Feedbacks (VII), Contato (VIII) e Rodapé */}
        <div className="folio-dark overflow-x-clip">
          <FeedbacksSection
            roman={feedbacksRoman}
            lede={settings.feedbacks_lede}
            emptyText={settings.feedbacks_empty_text}
            helperText={settings.feedbacks_helper_text}
            feedbacks={feedbacks}
          />

          <ContactFooter roman={contactRoman} settings={settings} />
        </div>
      </main>

      <FloatingWhatsApp
        message={settings.floating_wa_message}
        whatsappWaMe={settings.whatsapp_wa_me}
      />
    </div>
  );
}
