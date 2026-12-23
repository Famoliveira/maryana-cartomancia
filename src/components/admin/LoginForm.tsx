"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  ShieldAlert,
} from "lucide-react";
import { loginAdminAction, logoutAdminAction } from "@/app/admin/actions";
import { focusFieldById } from "@/components/admin/useSessionDraft";
import { BaroqueCorner, MonogramMQ } from "@/components/ornaments";

type LoginFormProps = {
  nextPath?: string;
  initialForbidden?: boolean;
  forbiddenEmail?: string;
};

export function LoginForm({
  nextPath = "/admin",
  initialForbidden = false,
  forbiddenEmail = "",
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isForbidden, setIsForbidden] = useState(initialForbidden);
  const [isPending, startTransition] = useTransition();
  const [signingOut, setSigningOut] = useState(false);

  const safeNext =
    nextPath.startsWith("/admin") && !nextPath.startsWith("/admin/login")
      ? nextPath
      : "/admin";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError("Informe seu e-mail para entrar.");
      focusFieldById("admin-email");
      return;
    }

    if (!password) {
      setError("Informe sua senha para entrar.");
      focusFieldById("admin-password");
      return;
    }

    startTransition(async () => {
      const result = await loginAdminAction({
        email: email.trim(),
        password,
      });

      if (!result.ok) {
        if (result.forbidden) {
          setIsForbidden(true);
        }
        setError(result.error);
        return;
      }

      router.replace(safeNext);
      router.refresh();
    });
  }

  function handleSignOut() {
    setSigningOut(true);
    void logoutAdminAction();
  }

  return (
    <div className="relative mx-auto w-full max-w-md rounded-[8px] border border-[#2a2630]/45 bg-[#f3efe7] p-6 text-[#26232b] shadow-[0_24px_70px_rgba(0,0,0,0.85)] outline outline-1 -outline-offset-[7px] outline-[#2a2630]/18 sm:p-8">
      <BaroqueCorner position="tl" size="sm" tone="light" />
      <BaroqueCorner position="tr" size="sm" tone="light" />
      <BaroqueCorner position="bl" size="sm" tone="light" />
      <BaroqueCorner position="br" size="sm" tone="light" />

      <div className="relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#2a2630]/35 bg-[#111016]">
            <MonogramMQ className="h-10 w-10" />
          </div>

          <p className="mt-4 font-label text-xs font-bold tracking-[0.22em] text-[#4e3675] uppercase">
            ✦ Área restrita ✦
          </p>
          <h1 className="mt-1.5 font-display text-[1.75rem] leading-tight tracking-[0.06em] text-[#16141a] uppercase sm:text-[2rem]">
            Painel do Grimório
          </h1>
          <p className="mt-2 text-base leading-relaxed text-[#595261]">
            Maryana d’Quitéria — Cartomancia & Oráculos
          </p>
        </div>

        <div
          aria-hidden="true"
          className="my-5 flex items-center justify-center gap-2.5"
        >
          <span className="h-px w-14 bg-[#2a2630]/35" />
          <span className="text-[10px] text-[#4e3675]">✦</span>
          <span className="h-px w-14 bg-[#2a2630]/35" />
        </div>

        {isForbidden ? (
          <div className="space-y-5">
            <div
              role="alert"
              className="rounded-[6px] border border-rose-800/35 bg-rose-950/10 p-4 text-left text-[#16141a]"
            >
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-800" />
                <div className="min-w-0 space-y-1.5">
                  <p className="font-label text-xs font-bold tracking-[0.14em] text-rose-900 uppercase">
                    Acesso negado
                  </p>
                  <p className="text-base leading-relaxed text-[#26232b]">
                    {error ||
                      "Esta conta não tem permissão administrativa para abrir o painel."}
                  </p>
                  {forbiddenEmail && (
                    <p className="text-sm text-[#595261]">
                      Conta atual: <strong>{forbiddenEmail}</strong>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={signingOut}
              onClick={handleSignOut}
              className="inline-flex min-h-12 w-full cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630] bg-[#16141a] px-6 py-3 font-label text-xs font-semibold tracking-[0.16em] text-[#f1eef6] uppercase transition-colors hover:bg-[#2a2630] disabled:opacity-60"
            >
              {signingOut ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Saindo...</span>
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4 text-[#b39de6]" />
                  <span>Sair desta conta</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block font-label text-xs font-bold tracking-[0.16em] text-[#16141a] uppercase"
              >
                E-mail
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-invalid={Boolean(error)}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="seu-email@exemplo.com"
                className="mt-2 min-h-12 w-full rounded-[6px] border border-[#2a2630]/40 bg-[#ffffff] px-4 py-3 text-base text-[#16141a] placeholder:text-[#736b7c] focus:border-[#4e3675] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-label text-xs font-bold tracking-[0.16em] text-[#16141a] uppercase"
              >
                Senha
              </label>
              <div className="relative mt-2">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  aria-invalid={Boolean(error)}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Digite sua senha"
                  className="min-h-12 w-full rounded-[6px] border border-[#2a2630]/40 bg-[#ffffff] py-3 pr-12 pl-4 text-base text-[#16141a] placeholder:text-[#736b7c] focus:border-[#4e3675] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  className="absolute top-1/2 right-1 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] text-[#4e3675] hover:bg-[#eae4d8]"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[6px] border border-rose-800/35 bg-rose-950/10 px-4 py-3 text-base text-rose-950"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-800" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-12 w-full cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[#2a2630] bg-[#16141a] px-6 py-3.5 font-label text-[13px] font-semibold tracking-[0.16em] text-[#f1eef6] uppercase outline outline-1 -outline-offset-[4px] outline-[#c6c1ce]/40 transition-colors hover:bg-[#2a2630] hover:outline-[#b39de6]/80 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Entrando...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 text-[#b39de6]" />
                  <span>Entrar no painel</span>
                </>
              )}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-[#595261]">
          Acesso exclusivo para administração. Não há cadastro público.
        </p>
      </div>
    </div>
  );
}
