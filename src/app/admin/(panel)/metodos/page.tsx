import { Suspense } from "react";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminCategoriesAndServices } from "@/lib/admin/queries";

async function MetodosContent() {
  const { supabase } = await requireAdmin();
  const { categories, services } = await getAdminCategoriesAndServices(
    supabase,
    ["metodos-tematicos"],
  );

  return (
    <ServicesManager
      mode="metodos"
      eyebrow="Tiragens específicas"
      title="Métodos Temáticos"
      description="Gerencie os métodos temáticos, valores em reais, pontos da tiragem (✦), ordem e visibilidade."
      categories={categories}
      initialServices={services}
      newButtonLabel="Novo método"
    />
  );
}

export default function AdminMetodosPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando métodos temáticos...
        </div>
      }
    >
      <MetodosContent />
    </Suspense>
  );
}
