import { Suspense } from "react";
import { SealedChaptersManager } from "@/components/admin/SealedChaptersManager";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminSealedCategories } from "@/lib/admin/queries";

async function SeladasContent() {
  const { supabase } = await requireAdmin();
  const categories = await getAdminSealedCategories(supabase);

  return <SealedChaptersManager initialCategories={categories} />;
}

export default function AdminSeladasPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando páginas seladas...
        </div>
      }
    >
      <SeladasContent />
    </Suspense>
  );
}
