import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminSession } from "@/lib/admin/auth";

type LoginPageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

async function LoginContent({ searchParams }: LoginPageProps) {
  const [session, params] = await Promise.all([
    getAdminSession(),
    searchParams,
  ]);

  if (session.status === "authenticated") {
    const nextPath =
      params.next &&
      params.next.startsWith("/admin") &&
      !params.next.startsWith("/admin/login")
        ? params.next
        : "/admin";
    redirect(nextPath);
  }

  const isForbidden =
    session.status === "forbidden" || params.error === "forbidden";
  const forbiddenEmail = session.status === "forbidden" ? session.email : "";

  return (
    <LoginForm
      nextPath={params.next}
      initialForbidden={isForbidden}
      forbiddenEmail={forbiddenEmail}
    />
  );
}

export default function AdminLoginPage(props: LoginPageProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center overflow-x-clip px-4 py-10 sm:px-6">
      <div className="mb-5 w-full max-w-md">
        <Link
          href="/"
          className="inline-flex min-h-11 touch-manipulation items-center gap-2 font-label text-xs font-medium tracking-[0.16em] text-[#c6c1ce] uppercase transition-colors hover:text-[#f1eef6]"
        >
          <ArrowLeft className="h-4 w-4 text-[#b39de6]" />
          <span>Voltar ao site público</span>
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-md rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
            Carregando acesso...
          </div>
        }
      >
        <LoginContent searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
