import { Suspense } from "react";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminCategoriesAndServices } from "@/lib/admin/queries";

async function ConsultasContent() {
  const { supabase } = await requireAdmin();
  const { categories, services } = await getAdminCategoriesAndServices(
    supabase,
    ["consultas", "jogo-anual"],
  );

  return (
    <ServicesManager
      mode="consultas"
      eyebrow="Catálogo principal"
      title="Consultas & Jogo Anual"
      description="Edite valores em reais, textos do “Saiba mais”, grupos, ordem e visibilidade das consultas e do Jogo Anual 2027."
      categories={categories}
      initialServices={services}
      newButtonLabel="Nova consulta"
    />
  );
}

export default function AdminConsultasPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando consultas...
        </div>
      }
    >
      <ConsultasContent />
    </Suspense>
  );
}
