import { Suspense } from "react";
import { SiteSettingsManager } from "@/components/admin/SiteSettingsManager";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminFaqItems, getAdminSiteSettings } from "@/lib/admin/queries";

async function TextosContent() {
  const { supabase } = await requireAdmin();
  const [settings, faqItems] = await Promise.all([
    getAdminSiteSettings(supabase),
    getAdminFaqItems(supabase),
  ]);

  if (!settings) {
    return (
      <div className="rounded-[8px] border border-rose-400/40 bg-rose-950/30 p-6 text-base text-rose-100">
        Não foi possível carregar os textos do site agora.
      </div>
    );
  }

  return (
    <SiteSettingsManager
      initialSettings={settings}
      initialFaqItems={faqItems}
    />
  );
}

export default function AdminTextosPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando textos do site...
        </div>
      }
    >
      <TextosContent />
    </Suspense>
  );
}
