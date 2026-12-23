import { Suspense } from "react";
import { AccountManager } from "@/components/admin/AccountManager";
import { requireAdmin } from "@/lib/admin/auth";

async function ContaContent() {
  const { email } = await requireAdmin();
  return <AccountManager adminEmail={email} />;
}

export default function AdminContaPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando conta...
        </div>
      }
    >
      <ContaContent />
    </Suspense>
  );
}
