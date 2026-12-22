import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/server";
import type {
  AboutBlock,
  FaqItem,
  Json,
  PublicFeedback,
  Service,
  ServiceCategory,
  SiteSettings,
} from "@/types/database";

export type NormalizedService = Omit<Service, "positions_list"> & {
  positions: string[];
};

export type NormalizedCategory = ServiceCategory & {
  services: NormalizedService[];
};

export type NormalizedSiteSettings = Omit<SiteSettings, "about_blocks"> & {
  aboutBlocks: AboutBlock[];
};

export type PublicSiteData = {
  settings: NormalizedSiteSettings;
  categories: NormalizedCategory[];
  faqItems: FaqItem[];
  feedbacks: PublicFeedback[];
};

function parseAboutBlocks(raw: Json): AboutBlock[] {
  if (!Array.isArray(raw)) return [];
  const blocks: AboutBlock[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const heading =
      typeof item.heading === "string" ? item.heading.trim() : "";
    const paragraphs = Array.isArray(item.paragraphs)
      ? item.paragraphs.filter((p): p is string => typeof p === "string")
      : [];
    if (heading || paragraphs.length > 0) {
      blocks.push({ heading, paragraphs });
    }
  }

  return blocks;
}

function parsePositionsList(raw: Json): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

const FALLBACK_SETTINGS: NormalizedSiteSettings = {
  id: 1,
  brand_name: "Maryana d’Quitéria",
  brand_subtitle: "Cartomancia & Oráculos",
  whatsapp_display: "+55 53 8121-0783",
  whatsapp_wa_me: "5553981210783",
  instagram_pro_handle: "@maryanacartomancia",
  instagram_pro_url: "https://www.instagram.com/maryanacartomancia/",
  instagram_personal_handle: "@maryanacenteno",
  instagram_personal_url: "https://www.instagram.com/maryanacenteno/",
  hero_intro: "",
  hero_cta_primary: "Ver as consultas",
  hero_cta_secondary: "ou me chama no WhatsApp",
  hero_wa_message:
    "Oi! Vim pelo site e quero saber mais sobre as consultas de cartomancia.",
  hero_image_url: null,
  about_title: "Um pouco sobre o meu trabalho",
  aboutBlocks: [],
  consultas_lede: "",
  metodos_lede: "",
  faq_reminder_title: "Um último lembrete",
  faq_reminder_body: "",
  feedbacks_lede: "",
  feedbacks_empty_text: "Os primeiros feedbacks aparecerão aqui.",
  feedbacks_helper_text: "",
  contact_title: "Antes de agendar",
  contact_body: "",
  contact_wa_message:
    "Oi! Vim pelo site e quero conversar sobre uma consulta de cartomancia.",
  floating_wa_message:
    "Oi! Vim pelo site e quero agendar uma consulta de cartomancia.",
  updated_at: "",
};

export async function getPublicSiteData(): Promise<PublicSiteData> {
  "use cache";
  cacheLife("hours");
  cacheTag("public-site");

  const supabase = createPublicClient();

  const [settingsRes, categoriesRes, servicesRes, faqRes, feedbacksRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase
        .from("service_categories")
        .select("*")
        .in("status", ["active", "coming_soon"])
        .order("sort_order", { ascending: true }),
      supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("faq_items")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("public_feedbacks")
        .select("id, rating, comment, service_tag, approved_at"),
    ]);

  const rawSettings = settingsRes.data;
  const settings: NormalizedSiteSettings = rawSettings
    ? {
        ...rawSettings,
        aboutBlocks: parseAboutBlocks(rawSettings.about_blocks),
      }
    : FALLBACK_SETTINGS;

  const servicesByCategory = new Map<string, NormalizedService[]>();
  for (const row of servicesRes.data ?? []) {
    const normalized: NormalizedService = {
      ...row,
      positions: parsePositionsList(row.positions_list),
    };
    const bucket = servicesByCategory.get(row.category_id);
    if (bucket) {
      bucket.push(normalized);
    } else {
      servicesByCategory.set(row.category_id, [normalized]);
    }
  }

  const categories: NormalizedCategory[] = (categoriesRes.data ?? []).map(
    (category) => ({
      ...category,
      services: servicesByCategory.get(category.id) ?? [],
    }),
  );

  return {
    settings,
    categories,
    faqItems: faqRes.data ?? [],
    feedbacks: feedbacksRes.data ?? [],
  };
}
