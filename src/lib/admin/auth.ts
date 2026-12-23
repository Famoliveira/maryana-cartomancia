import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export type AdminSessionResult =
  | { status: "unauthenticated" }
  | { status: "forbidden"; user: User; email: string }
  | {
      status: "authenticated";
      user: User;
      email: string;
      supabase: Awaited<ReturnType<typeof createClient>>;
    };

export async function getAdminSession(): Promise<AdminSessionResult> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { status: "unauthenticated" };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id, email")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    return {
      status: "forbidden",
      user,
      email: user.email ?? "",
    };
  }

  return {
    status: "authenticated",
    user,
    email: adminRow.email || user.email || "",
    supabase,
  };
}

/**
 * Guards every protected Server Component under /admin.
 * Redirects without leaking internal data.
 */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (session.status === "unauthenticated") {
    redirect("/admin/login");
  }
  if (session.status === "forbidden") {
    redirect("/admin/login?error=forbidden");
  }
  return session;
}

/**
 * Guards every Server Action mutation under /admin.
 * Never performs a destructive redirect on expired session — returns SESSION_EXPIRED
 * so the client preserves any unsaved draft in sessionStorage.
 */
export async function requireAdminAction() {
  const session = await getAdminSession();
  if (session.status === "unauthenticated") {
    return {
      ok: false as const,
      code: "SESSION_EXPIRED" as const,
      status: 401,
      error:
        "Sua sessão expirou. Seus textos foram guardados como rascunho neste aparelho — entre novamente para concluir o salvamento.",
    };
  }
  if (session.status === "forbidden") {
    return {
      ok: false as const,
      code: "FORBIDDEN" as const,
      status: 403,
      error: "Acesso negado. Esta conta não tem permissão administrativa.",
    };
  }
  return {
    ok: true as const,
    ...session,
  };
}
