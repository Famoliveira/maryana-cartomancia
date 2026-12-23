"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  LogIn,
  RefreshCw,
  RotateCcw,
  Save,
  X,
} from "lucide-react";

export type StatusBannerState =
  | { type: "idle" }
  | { type: "saving"; text?: string }
  | { type: "success"; text: string }
  | { type: "error"; text: string }
  | { type: "session_expired"; text: string }
  | { type: "conflict"; text: string };

export const ADMIN_INPUT_CLASS =
  "min-h-12 w-full rounded-[6px] border border-[rgba(215,211,222,0.32)] bg-[#08080a] px-3.5 py-2.5 text-base leading-normal text-[#f1eef6] placeholder:text-[#a7a1b3] transition-colors focus:border-[#b39de6] focus:outline-none";

export const ADMIN_TEXTAREA_CLASS =
  "w-full resize-y rounded-[6px] border border-[rgba(215,211,222,0.32)] bg-[#08080a] px-3.5 py-3 text-base leading-relaxed text-[#f1eef6] placeholder:text-[#a7a1b3] transition-colors focus:border-[#b39de6] focus:outline-none";

export const ADMIN_LABEL_CLASS =
  "block font-label text-xs font-semibold tracking-[0.15em] text-[#e4e1ea] uppercase";

export const ADMIN_BTN_PRIMARY =
  "inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-[#b39de6]/70 bg-[#211833] px-5 py-2.5 font-label text-xs font-semibold tracking-[0.16em] text-[#f1eef6] uppercase transition-colors hover:border-[#b39de6] hover:bg-[#2c2045] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-55";

export const ADMIN_BTN_SECONDARY =
  "inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-[rgba(215,211,222,0.32)] bg-[#17151f] px-4 py-2 font-label text-xs font-medium tracking-[0.14em] text-[#e4e1ea] uppercase transition-colors hover:border-[#b39de6] hover:text-[#f1eef6] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45";

export const ADMIN_BTN_DANGER =
  "inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-[6px] border border-rose-400/50 bg-rose-950/40 px-4 py-2 font-label text-xs font-medium tracking-[0.14em] text-rose-100 uppercase transition-colors hover:border-rose-300 hover:bg-rose-950/70 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45";

export function FieldError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-sm leading-snug text-rose-200"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
      <span>{message}</span>
    </p>
  );
}

export function StatusBanner({
  status,
  onDismiss,
}: {
  status: StatusBannerState;
  onDismiss?: () => void;
}) {
  const pathname = usePathname();

  if (status.type === "idle") return null;

  if (status.type === "saving") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-2.5 rounded-[8px] border border-[#8a6ec4]/55 bg-[#17151f] px-4 py-3 text-base text-[#e4e1ea]"
      >
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#b39de6]" />
        <span>{status.text || "Salvando alterações..."}</span>
      </div>
    );
  }

  if (status.type === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-emerald-400/45 bg-emerald-950/35 px-4 py-3 text-base text-emerald-100"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
          <span>{status.text}</span>
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-[6px] border border-emerald-300/45 bg-emerald-900/45 px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.12em] text-emerald-50 uppercase transition-colors hover:border-emerald-200 hover:bg-emerald-900/75"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span>Ver site</span>
          </Link>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Fechar aviso"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-emerald-200 hover:bg-emerald-900/40"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (status.type === "session_expired") {
    const loginHref = `/admin/login?next=${encodeURIComponent(pathname || "/admin")}`;
    return (
      <div
        role="alert"
        className="rounded-[8px] border border-amber-400/60 bg-amber-950/40 p-4 text-base text-amber-100"
      >
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div className="min-w-0 flex-1 space-y-3">
            <p className="leading-relaxed">{status.text}</p>
            <Link
              href={loginHref}
              className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-[6px] border border-amber-300/65 bg-amber-900/50 px-4 py-2 font-label text-xs font-semibold tracking-[0.14em] text-amber-50 uppercase hover:bg-amber-900/80"
            >
              <LogIn className="h-4 w-4" />
              <span>Entrar novamente mantendo rascunho</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status.type === "conflict") {
    return (
      <div
        role="alert"
        className="rounded-[8px] border border-amber-400/60 bg-amber-950/40 p-4 text-base text-amber-100"
      >
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
          <div className="min-w-0 flex-1 space-y-3">
            <p className="leading-relaxed">{status.text}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-2 rounded-[6px] border border-amber-300/65 bg-amber-900/50 px-4 py-2 font-label text-xs font-semibold tracking-[0.14em] text-amber-50 uppercase hover:bg-amber-900/80"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Recarregar versão atual</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-3 rounded-[8px] border border-rose-400/50 bg-rose-950/40 px-4 py-3 text-base text-rose-100"
    >
      <span className="flex items-center gap-2.5">
        <AlertCircle className="h-5 w-5 shrink-0 text-rose-300" />
        <span>{status.text}</span>
      </span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar erro"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-rose-200 hover:bg-rose-900/40"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function UnsavedChangesBar({
  dirty,
  saving = false,
  onSave,
  onDiscard,
  label = "Você tem alterações não salvas",
}: {
  dirty: boolean;
  saving?: boolean;
  onSave?: () => void;
  onDiscard?: () => void;
  label?: string;
}) {
  if (!dirty) return null;

  return (
    <div
      role="region"
      aria-label="Alterações não salvas"
      className="admin-desktop-mode-unsaved sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 rounded-[8px] border border-[#b39de6]/70 bg-[#17151f]/98 p-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-md lg:bottom-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-[#f1eef6] sm:text-base">
          ✦ {label}
        </p>
        <div className="flex items-center gap-2">
          {onDiscard && (
            <button
              type="button"
              disabled={saving}
              onClick={onDiscard}
              className={`${ADMIN_BTN_SECONDARY} flex-1 sm:flex-initial`}
            >
              Descartar
            </button>
          )}
          {onSave && (
            <button
              type="button"
              disabled={saving}
              onClick={onSave}
              className={`${ADMIN_BTN_PRIMARY} flex-1 sm:flex-initial`}
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 text-[#b39de6]" />
                  <span>Salvar agora</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export type UndoToastState = {
  id: number;
  message: string;
  onUndo: () => void;
} | null;

export function UndoToast({
  toast,
  busy = false,
  onClose,
}: {
  toast: UndoToastState;
  busy?: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onClose, 8000);
    return () => window.clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="admin-desktop-mode-unsaved fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-lg flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#b39de6]/70 bg-[#17151f] px-4 py-3 text-base text-[#f1eef6] shadow-[0_18px_50px_rgba(0,0,0,0.9)] lg:bottom-6"
    >
      <span className="min-w-0 leading-snug">{toast.message}</span>
      <div className="flex shrink-0 flex-wrap items-center gap-1.5">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.3)] bg-[#111016] px-3 py-2 font-label text-xs font-medium tracking-[0.12em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
        >
          <ExternalLink className="h-3.5 w-3.5 text-[#b39de6]" />
          <span>Ver site</span>
        </Link>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            toast.onUndo();
            onClose();
          }}
          className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[#b39de6] bg-[#211833] px-3.5 py-2 font-label text-xs font-semibold tracking-[0.12em] text-[#f1eef6] uppercase hover:bg-[#2c2045] disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#b39de6]" />
          <span>Desfazer</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar aviso"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] text-[#c6c1ce] hover:bg-[#111016]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-[rgba(215,211,222,0.18)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="font-label text-xs font-semibold tracking-[0.22em] text-[#b39de6] uppercase">
          ✦ {eyebrow}
        </p>
        <h1 className="mt-1.5 font-display text-[1.75rem] leading-tight tracking-[0.06em] text-[#f1eef6] uppercase sm:text-[2.15rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[#c6c1ce]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function AdminConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirmar exclusão",
  busyLabel = "Processando...",
  busy = false,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  busyLabel?: string;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center"
    >
      <button
        type="button"
        aria-label="Cancelar"
        onClick={busy ? undefined : onCancel}
        className="fixed inset-0 bg-black/80"
      />
      <div className="relative z-10 w-full max-w-md rounded-[8px] border border-[rgba(215,211,222,0.38)] bg-[#111016] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.9)] outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)]">
        <h2
          id="confirm-dialog-title"
          className="font-display text-xl tracking-[0.05em] text-[#f1eef6] uppercase"
        >
          {title}
        </h2>
        <p className="mt-2.5 text-base leading-relaxed text-[#d7d3de]">
          {description}
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className={ADMIN_BTN_SECONDARY}
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={ADMIN_BTN_DANGER}
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{busyLabel}</span>
              </>
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
