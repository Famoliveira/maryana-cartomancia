import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  AboutBlock,
  Database,
  FaqItem,
  Feedback,
  Json,
  Service,
  ServiceCategory,
  SiteSettings,
} from "@/types/database";

export type AdminServiceRow = Omit<Service, "positions_list"> & {
  positions: string[];
};

export type AdminOverviewStats = {
  consultasActive: number;
  consultasTotal: number;
  metodosActive: number;
  metodosTotal: number;
  sealedLocked: number;
  sealedOpen: number;
  sealedHidden: number;
  sealedTotal: number;
  feedbacksPending: number;
  feedbacksApproved: number;
  feedbacksRejected: number;
};

export function parsePositions(raw: Json): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
}

export function parseAboutBlocksSafe(raw: Json): AboutBlock[] {
  if (!Array.isArray(raw)) return [];
  const blocks: AboutBlock[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const heading =
      typeof item.heading === "string" ? item.heading.trim() : "";
    const paragraphs = Array.isArray(item.paragraphs)
      ? item.paragraphs.filter((p): p is string => typeof p === "string")
      : [];
    blocks.push({ heading, paragraphs });
  }
  return blocks;
}

export async function getAdminOverviewStats(
  supabase: SupabaseClient<Database>,
): Promise<AdminOverviewStats> {
  const [categoriesRes, servicesRes, feedbacksRes] = await Promise.all([
    supabase
      .from("service_categories")
      .select("id, slug, status")
      .order("sort_order", { ascending: true }),
    supabase.from("services").select("id, category_id, is_active"),
    supabase.from("feedbacks").select("id, status"),
  ]);

  const categories = categoriesRes.data ?? [];
  const services = servicesRes.data ?? [];
  const feedbacks = feedbacksRes.data ?? [];

  const consultasCategoryIds = new Set(
    categories
      .filter((c) => c.slug === "consultas" || c.slug === "jogo-anual")
      .map((c) => c.id),
  );
  const metodosCategoryIds = new Set(
    categories
      .filter((c) => c.slug === "metodos-tematicos")
      .map((c) => c.id),
  );

  const consultasServices = services.filter((s) =>
    consultasCategoryIds.has(s.category_id),
  );
  const metodosServices = services.filter((s) =>
    metodosCategoryIds.has(s.category_id),
  );

  const sealedCategories = categories.filter(
    (c) =>
      c.slug !== "consultas" &&
      c.slug !== "jogo-anual" &&
      c.slug !== "metodos-tematicos",
  );

  return {
    consultasActive: consultasServices.filter((s) => s.is_active).length,
    consultasTotal: consultasServices.length,
    metodosActive: metodosServices.filter((s) => s.is_active).length,
    metodosTotal: metodosServices.length,
    sealedLocked: sealedCategories.filter((c) => c.status === "coming_soon")
      .length,
    sealedOpen: sealedCategories.filter((c) => c.status === "active").length,
    sealedHidden: sealedCategories.filter((c) => c.status === "hidden").length,
    sealedTotal: sealedCategories.length,
    feedbacksPending: feedbacks.filter((f) => f.status === "pending").length,
    feedbacksApproved: feedbacks.filter((f) => f.status === "approved").length,
    feedbacksRejected: feedbacks.filter((f) => f.status === "rejected").length,
  };
}

export async function getAdminPendingFeedbackCount(
  supabase: SupabaseClient<Database>,
): Promise<number> {
  const { count } = await supabase
    .from("feedbacks")
    .select("id", { count: "exact", head: true })
    .eq("status", "pending");
  return count ?? 0;
}

export async function getAdminCategoriesAndServices(
  supabase: SupabaseClient<Database>,
  slugs: string[],
): Promise<{ categories: ServiceCategory[]; services: AdminServiceRow[] }> {
  const { data: categories } = await supabase
    .from("service_categories")
    .select("*")
    .in("slug", slugs)
    .order("sort_order", { ascending: true });

  const list = categories ?? [];
  const ids = list.map((c) => c.id);

  if (ids.length === 0) {
    return { categories: [], services: [] };
  }

  const { data: services } = await supabase
    .from("services")
    .select("*")
    .in("category_id", ids)
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  return {
    categories: list,
    services: (services ?? []).map((row) => ({
      ...row,
      positions: parsePositions(row.positions_list),
    })),
  };
}

export async function getAdminSealedCategories(
  supabase: SupabaseClient<Database>,
): Promise<Array<ServiceCategory & { serviceCount: number }>> {
  const [categoriesRes, servicesRes] = await Promise.all([
    supabase
      .from("service_categories")
      .select("*")
      .not("slug", "in", "(consultas,jogo-anual,metodos-tematicos)")
      .order("sort_order", { ascending: true }),
    supabase.from("services").select("id, category_id"),
  ]);

  const counts = new Map<string, number>();
  for (const s of servicesRes.data ?? []) {
    counts.set(s.category_id, (counts.get(s.category_id) ?? 0) + 1);
  }

  return (categoriesRes.data ?? []).map((cat) => ({
    ...cat,
    serviceCount: counts.get(cat.id) ?? 0,
  }));
}

export async function getAdminSiteSettings(
  supabase: SupabaseClient<Database>,
): Promise<(SiteSettings & { parsedAboutBlocks: AboutBlock[] }) | null> {
  const { data } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (!data) return null;

  return {
    ...data,
    parsedAboutBlocks: parseAboutBlocksSafe(data.about_blocks),
  };
}

export async function getAdminFaqItems(
  supabase: SupabaseClient<Database>,
): Promise<FaqItem[]> {
  const { data } = await supabase
    .from("faq_items")
    .select("*")
    .order("sort_order", { ascending: true });

  return data ?? [];
}

export async function getAdminFeedbacks(
  supabase: SupabaseClient<Database>,
): Promise<Feedback[]> {
  const { data } = await supabase
    .from("feedbacks")
    .select("*")
    .order("created_at", { ascending: false });

  return data ?? [];
}

export async function getAdminServiceTagOptions(
  supabase: SupabaseClient<Database>,
): Promise<string[]> {
  const { data } = await supabase
    .from("services")
    .select("title")
    .order("sort_order", { ascending: true });

  const unique = new Set<string>();
  for (const row of data ?? []) {
    const clean = row.title?.trim();
    if (clean) unique.add(clean);
  }
  return Array.from(unique);
}
