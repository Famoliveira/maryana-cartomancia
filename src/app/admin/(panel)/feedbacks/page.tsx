import { Suspense } from "react";
import { FeedbacksModerationManager } from "@/components/admin/FeedbacksModerationManager";
import { requireAdmin } from "@/lib/admin/auth";
import {
  getAdminFeedbacks,
  getAdminServiceTagOptions,
} from "@/lib/admin/queries";

async function FeedbacksContent() {
  const { supabase } = await requireAdmin();
  const [feedbacks, serviceTagOptions] = await Promise.all([
    getAdminFeedbacks(supabase),
    getAdminServiceTagOptions(supabase),
  ]);

  return (
    <FeedbacksModerationManager
      initialFeedbacks={feedbacks}
      serviceTagOptions={serviceTagOptions}
    />
  );
}

export default function AdminFeedbacksPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando feedbacks...
        </div>
      }
    >
      <FeedbacksContent />
    </Suspense>
  );
}
