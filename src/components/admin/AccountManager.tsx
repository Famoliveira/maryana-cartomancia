"use client";

import { useState, useTransition, type FormEvent } from "react";
import {
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { changePasswordAction, logoutAdminAction } from "@/app/admin/actions";
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  AdminPageHeader,
  FieldError,
  StatusBanner,
  type StatusBannerState,
} from "@/components/admin/AdminUi";
import { focusFieldById } from "@/components/admin/useSessionDraft";

export function AccountManager({ adminEmail }: { adminEmail: string }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [fieldError, setFieldError] = useState<{
    newPassword?: string;
    confirmPassword?: string;
  }>({});
  const [status, setStatus] = useState<StatusBannerState>({ type: "idle" });
  const [isPending, startTransition] = useTransition();
  const [signingOut, setSigningOut] = useState(false);

  function handleChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    if (newPassword.length < 8) {
      const msg = "A nova senha precisa ter pelo menos 8 caracteres.";
      setFieldError({ newPassword: msg });
      setStatus({ type: "error", text: msg });
      focusFieldById("acc-new-pass");
      return;
    }
    if (newPassword !== confirmPassword) {
      const msg = "As senhas não conferem.";
      setFieldError({ confirmPassword: msg });
      setStatus({ type: "error", text: msg });
      focusFieldById("acc-confirm-pass");
      return;
    }

    setFieldError({});
    setStatus({ type: "saving", text: "Atualizando senha..." });

    startTransition(async () => {
      const result = await changePasswordAction({
        newPassword,
        confirmPassword,
      });

      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      setNewPassword("");
      setConfirmPassword("");
      setStatus({
        type: "success",
        text: result.message || "Senha alterada com sucesso.",
      });
    });
  }

  function handleLogout() {
    setSigningOut(true);
    void logoutAdminAction();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Segurança e acesso"
        title="Conta"
        description="Confira o e-mail conectado e atualize sua senha quando precisar."
      />

      <StatusBanner
        status={status}
        onDismiss={() => setStatus({ type: "idle" })}
      />

      {/* Read-only authenticated email (zero technical UUIDs or table names) */}
      <section className="rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-[#b39de6]/55 bg-[#211833] text-[#b39de6]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-label text-xs font-semibold tracking-[0.16em] text-[#b39de6] uppercase">
              E-mail de acesso (somente leitura)
            </p>
            <p className="mt-1 break-all font-display text-xl text-[#f1eef6]">
              {adminEmail}
            </p>
            <p className="mt-1 text-sm text-[#c6c1ce]">
              Sessão protegida com acesso exclusivo à administração do site.
            </p>
          </div>
        </div>
      </section>

      {/* Change Password Form */}
      <section className="rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 sm:p-7">
        <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
          Trocar senha
        </h2>
        <p className="mt-1.5 text-base text-[#c6c1ce]">
          Escolha uma nova senha com pelo menos 8 caracteres.
        </p>

        <form
          onSubmit={handleChangePassword}
          className="mt-5 max-w-md space-y-4"
          noValidate
        >
          <div>
            <label htmlFor="acc-new-pass" className={ADMIN_LABEL_CLASS}>
              Nova senha *
            </label>
            <div className="relative mt-2">
              <input
                id="acc-new-pass"
                type={showNew ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (fieldError.newPassword) setFieldError({});
                }}
                placeholder="Mínimo 8 caracteres"
                className={`${ADMIN_INPUT_CLASS} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                aria-label={showNew ? "Ocultar senha" : "Mostrar senha"}
                className="absolute top-1/2 right-1 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[6px] text-[#b39de6] hover:bg-[#17151f]"
              >
                {showNew ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            <FieldError message={fieldError.newPassword} />
          </div>

          <div>
            <label htmlFor="acc-confirm-pass" className={ADMIN_LABEL_CLASS}>
              Confirmar nova senha *
            </label>
            <input
              id="acc-confirm-pass"
              type={showNew ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldError.confirmPassword) setFieldError({});
              }}
              placeholder="Repita a nova senha"
              className={`${ADMIN_INPUT_CLASS} mt-2`}
            />
            <FieldError message={fieldError.confirmPassword} />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                <span>Atualizando...</span>
              </>
            ) : (
              <>
                <KeyRound className="h-4 w-4 text-[#b39de6]" />
                <span>Atualizar senha</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* Sign out */}
      <section className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg text-[#f1eef6]">
              Encerrar sessão
            </h2>
            <p className="text-sm text-[#c6c1ce]">
              Recomendado ao sair de aparelhos compartilhados.
            </p>
          </div>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className={`${ADMIN_BTN_DANGER} w-full sm:w-auto`}
          >
            <LogOut className="h-4 w-4" />
            <span>{signingOut ? "Saindo..." : "Sair da conta"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
