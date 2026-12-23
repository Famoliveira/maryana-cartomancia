import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminPendingFeedbackCount } from "@/lib/admin/queries";

async function AuthenticatedAdminShell({ children }: { children: ReactNode }) {
  const { email, supabase } = await requireAdmin();
  const pendingCount = await getAdminPendingFeedbackCount(supabase);

  return (
    <AdminShell adminEmail={email} pendingFeedbackCount={pendingCount}>
      {children}
    </AdminShell>
  );
}

export default function AdminPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#08080a] px-4 text-[#c6c1ce]">
          Carregando painel do grimório...
        </div>
      }
    >
      <AuthenticatedAdminShell>{children}</AuthenticatedAdminShell>
    </Suspense>
  );
}
