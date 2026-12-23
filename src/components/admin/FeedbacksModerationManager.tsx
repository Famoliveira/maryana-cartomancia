"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Clock, RotateCcw, Tag, Trash2, UserLock, X } from "lucide-react";
import {
  deleteFeedbackAction,
  moderateFeedbackAction,
  updateFeedbackTagAction,
} from "@/app/admin/actions";
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_INPUT_CLASS,
  AdminConfirmDialog,
  AdminPageHeader,
  StatusBanner,
  UndoToast,
  type StatusBannerState,
  type UndoToastState,
} from "@/components/admin/AdminUi";
import { PentagramStar } from "@/components/ornaments";
import type { Feedback } from "@/types/database";

type TabStatus = "pending" | "approved" | "rejected";

function formatPtDate(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function FeedbacksModerationManager({
  initialFeedbacks,
  serviceTagOptions,
}: {
  initialFeedbacks: Feedback[];
  serviceTagOptions: string[];
}) {
  const router = useRouter();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initialFeedbacks);
  const [activeTab, setActiveTab] = useState<TabStatus>("pending");
  const [deleteTarget, setDeleteTarget] = useState<Feedback | null>(null);
  const [status, setStatus] = useState<StatusBannerState>({ type: "idle" });
  const [undoToast, setUndoToast] = useState<UndoToastState>(null);
  const [isPending, startTransition] = useTransition();

  const counts = {
    pending: feedbacks.filter((f) => f.status === "pending").length,
    approved: feedbacks.filter((f) => f.status === "approved").length,
    rejected: feedbacks.filter((f) => f.status === "rejected").length,
  };

  const visibleList = feedbacks.filter((f) => f.status === activeTab);

  function applyModerate(
    fb: Feedback,
    nextStatus: TabStatus,
    allowUndo = true,
  ) {
    const prevStatus = (
      fb.status === "approved" || fb.status === "rejected"
        ? fb.status
        : "pending"
    ) as TabStatus;

    setStatus({ type: "saving", text: "Atualizando moderação..." });
    startTransition(async () => {
      const result = await moderateFeedbackAction(fb.id, nextStatus);
      if (!result.ok) {
        setStatus(
          result.code === "SESSION_EXPIRED"
            ? { type: "session_expired", text: result.error }
            : { type: "error", text: result.error },
        );
        return;
      }

      const nowIso = new Date().toISOString();
      const updatedFb: Feedback = {
        ...fb,
        status: nextStatus,
        approved_at: nextStatus === "approved" ? nowIso : null,
      };
      setFeedbacks((prev) =>
        prev.map((item) => (item.id === fb.id ? updatedFb : item)),
      );
      setStatus({ type: "idle" });

      if (allowUndo) {
        setUndoToast({
          id: Date.now(),
          message:
            nextStatus === "approved"
              ? "Feedback aprovado e publicado anonimamente."
              : nextStatus === "rejected"
                ? "Feedback movido para rejeitados."
                : "Feedback voltou para pendentes.",
          onUndo: () => applyModerate(updatedFb, prevStatus, false),
        });
      }
      router.refresh();
    });
  }

  function handleTagChange(fb: Feedback, nextTag: string) {
    const prevTag = fb.service_tag ?? "";
    setFeedbacks((prev) =>
      prev.map((item) =>
        item.id === fb.id ? { ...item, service_tag: nextTag || null } : item,
      ),
    );
    setStatus({ type: "saving", text: "Salvando consulta relacionada..." });

    startTransition(async () => {
      const result = await updateFeedbackTagAction(fb.id, nextTag);
      if (!result.ok) {
        setFeedbacks((prev) =>
          prev.map((item) =>
            item.id === fb.id ? { ...item, service_tag: prevTag || null } : item,
          ),
        );
        setStatus(
          result.code === "SESSION_EXPIRED"
            ? { type: "session_expired", text: result.error }
            : { type: "error", text: result.error },
        );
        return;
      }
      setStatus({
        type: "success",
        text: result.message || "Etiqueta atualizada.",
      });
      router.refresh();
    });
  }

  function handleConfirmDelete() {
    if (!deleteTarget || isPending) return;
    const id = deleteTarget.id;
    setStatus({ type: "saving", text: "Excluindo feedback..." });
    startTransition(async () => {
      const result = await deleteFeedbackAction(id);
      if (!result.ok) {
        setStatus(
          result.code === "SESSION_EXPIRED"
            ? { type: "session_expired", text: result.error }
            : { type: "error", text: result.error },
        );
        setDeleteTarget(null);
        return;
      }

      setFeedbacks((prev) => prev.filter((item) => item.id !== id));
      setDeleteTarget(null);
      setStatus({
        type: "success",
        text: result.message || "Feedback excluído.",
      });
      router.refresh();
    });
  }

  const tabs: Array<{ id: TabStatus; label: string; count: number }> = [
    { id: "pending", label: "Pendentes", count: counts.pending },
    { id: "approved", label: "Aprovados", count: counts.approved },
    { id: "rejected", label: "Rejeitados", count: counts.rejected },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Moderação anônima"
        title="Feedbacks"
        description="Relatos são somente leitura para preservar a fala original da cliente. Apenas feedbacks aprovados aparecem no site — sempre sem o nome privado."
      />

      <StatusBanner
        status={status}
        onDismiss={() => setStatus({ type: "idle" })}
      />

      {/* Filter Tabs with live counters */}
      <div
        role="tablist"
        aria-label="Filtrar feedbacks por status"
        className="grid grid-cols-3 gap-2"
      >
        {tabs.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-12 cursor-pointer touch-manipulation flex-col items-center justify-center gap-0.5 rounded-[6px] border px-2 py-2 font-label text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors sm:flex-row sm:gap-2 sm:text-xs ${
                selected
                  ? "border-[#b39de6] bg-[#211833] text-[#f1eef6]"
                  : "border-[rgba(215,211,222,0.24)] bg-[#111016] text-[#c6c1ce] hover:border-[#b39de6]/60"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  tab.id === "pending" && tab.count > 0
                    ? "bg-[#b39de6] text-[#08080a]"
                    : "bg-[#17151f] text-[#e4e1ea]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback Cards */}
      {visibleList.length === 0 ? (
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.22)] bg-[#111016] p-8 text-center">
          <p className="font-display text-xl text-[#f1eef6]">
            {activeTab === "pending"
              ? "Nenhum feedback pendente no momento."
              : activeTab === "approved"
                ? "Nenhum feedback aprovado ainda."
                : "Nenhum feedback rejeitado."}
          </p>
          <p className="mt-2 text-base text-[#c6c1ce]">
            Novos relatos enviados pelo formulário do site entram primeiro na
            fila de pendentes.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleList.map((fb) => {
            const stars = Math.min(5, Math.max(1, fb.rating));
            const tagOptions =
              fb.service_tag && !serviceTagOptions.includes(fb.service_tag)
                ? [fb.service_tag, ...serviceTagOptions]
                : serviceTagOptions;

            return (
              <article
                key={fb.id}
                className="rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)] sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${stars} de 5 estrelas`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <PentagramStar
                        key={n}
                        filled={n <= stars}
                        className="h-5 w-5"
                      />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm text-[#c6c1ce]">
                    <Clock className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>{formatPtDate(fb.created_at)}</span>
                  </span>
                </div>

                {/* Read-only original client testimonial */}
                <p className="mt-4 text-[1.08rem] leading-[1.72] text-[#f1eef6]">
                  “{fb.comment}”
                </p>

                {/* Highlighted private author name */}
                <div className="mt-4 rounded-[6px] border border-[#b39de6]/45 bg-[#211833]/75 px-3.5 py-2.5 text-sm text-[#f1eef6]">
                  <p className="flex items-center gap-2 font-medium">
                    <UserLock className="h-4 w-4 shrink-0 text-[#b39de6]" />
                    {fb.author_name_private ? (
                      <span>
                        Nome privado:{" "}
                        <strong>{fb.author_name_private}</strong>
                      </span>
                    ) : (
                      <span className="text-[#c6c1ce]">
                        Enviado sem nome privado
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-[#c6c1ce]">
                    Só você vê esta identificação — nunca aparece no site
                    público.
                  </p>
                </div>

                {/* Optional service_tag selector from registered services */}
                <div className="mt-4">
                  <label
                    htmlFor={`fb-tag-${fb.id}`}
                    className="mb-1.5 flex items-center gap-1.5 font-label text-xs font-semibold tracking-[0.14em] text-[#e4e1ea] uppercase"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>Consulta relacionada (opcional)</span>
                  </label>
                  <select
                    id={`fb-tag-${fb.id}`}
                    disabled={isPending}
                    value={fb.service_tag ?? ""}
                    onChange={(e) => handleTagChange(fb, e.target.value)}
                    className={ADMIN_INPUT_CLASS}
                  >
                    <option value="">Sem etiqueta</option>
                    {tagOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[rgba(215,211,222,0.16)] pt-4">
                  {fb.status !== "approved" && (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => applyModerate(fb, "approved")}
                      className={ADMIN_BTN_PRIMARY}
                    >
                      <Check className="h-4 w-4 text-emerald-300" />
                      <span>Aprovar</span>
                    </button>
                  )}

                  {fb.status !== "rejected" && (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => applyModerate(fb, "rejected")}
                      className={ADMIN_BTN_SECONDARY}
                    >
                      <X className="h-4 w-4 text-rose-300" />
                      <span>Rejeitar</span>
                    </button>
                  )}

                  {fb.status !== "pending" && (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => applyModerate(fb, "pending")}
                      className={ADMIN_BTN_SECONDARY}
                    >
                      <RotateCcw className="h-4 w-4 text-[#b39de6]" />
                      <span>Pendente</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => setDeleteTarget(fb)}
                    aria-label="Excluir feedback"
                    className={`${ADMIN_BTN_DANGER} sm:ml-auto`}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Excluir</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <UndoToast
        toast={undoToast}
        busy={isPending}
        onClose={() => setUndoToast(null)}
      />

      <AdminConfirmDialog
        open={Boolean(deleteTarget)}
        title="Excluir feedback permanentemente?"
        description={
          deleteTarget
            ? `Tem certeza que deseja excluir o relato “${deleteTarget.comment.slice(0, 72)}${deleteTarget.comment.length > 72 ? "…" : ""}”? Esta ação não pode ser desfeita.`
            : ""
        }
        busy={isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
