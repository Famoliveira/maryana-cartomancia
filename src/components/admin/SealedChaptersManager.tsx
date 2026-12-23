"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  EyeOff,
  Loader2,
  Lock,
  Save,
  Unlock,
} from "lucide-react";
import {
  reorderSealedCategoriesAction,
  updateSealedCategoryAction,
} from "@/app/admin/actions";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_TEXTAREA_CLASS,
  AdminConfirmDialog,
  AdminPageHeader,
  FieldError,
  StatusBanner,
  UndoToast,
  UnsavedChangesBar,
  type StatusBannerState,
  type UndoToastState,
} from "@/components/admin/AdminUi";
import {
  clearSessionDraft,
  readSessionDraft,
  useBeforeUnloadGuard,
  writeSessionDraft,
} from "@/components/admin/useSessionDraft";
import type { ServiceCategory } from "@/types/database";

type SealedCategoryItem = ServiceCategory & { serviceCount: number };

type SealedStatus = "coming_soon" | "active" | "hidden";

type SealedDraft = {
  id: string;
  name: string;
  coming_soon_note: string;
  status: SealedStatus;
  serviceCount: number;
  updated_at: string;
};

const DRAFT_KEY = "seladas:list";

const STATUS_META: Record<
  SealedStatus,
  { label: string; badgeClass: string; helper: string }
> = {
  coming_soon: {
    label: "Trancada",
    badgeClass: "border-[#b39de6]/60 bg-[#211833] text-[#f1eef6]",
    helper:
      "Aparece na seção “Páginas Seladas” da página inicial com o selo Capítulo selado e rodapé Abertura futura.",
  },
  active: {
    label: "Aberta",
    badgeClass: "border-emerald-400/50 bg-emerald-950/50 text-emerald-100",
    helper:
      "Sai de “Páginas Seladas” e passa a fazer parte do catálogo aberto da página inicial.",
  },
  hidden: {
    label: "Oculta",
    badgeClass: "border-zinc-600 bg-zinc-900 text-zinc-300",
    helper: "Fica escondida da página inicial até você decidir mostrar novamente.",
  },
};

function toDraftList(categories: SealedCategoryItem[]): SealedDraft[] {
  return categories.map((c) => ({
    id: c.id,
    name: c.name,
    coming_soon_note: c.coming_soon_note ?? "",
    status:
      c.status === "active" || c.status === "hidden"
        ? c.status
        : "coming_soon",
    serviceCount: c.serviceCount,
    updated_at: c.updated_at,
  }));
}

export function SealedChaptersManager({
  initialCategories,
}: {
  initialCategories: SealedCategoryItem[];
}) {
  const router = useRouter();
  const [savedItems, setSavedItems] = useState<SealedDraft[]>(() =>
    toDraftList(initialCategories),
  );
  const [items, setItems] = useState<SealedDraft[]>(() =>
    toDraftList(initialCategories),
  );
  const [savingId, setSavingId] = useState<string | null>(null);
  const [hideConfirmTarget, setHideConfirmTarget] =
    useState<SealedDraft | null>(null);
  const [errorsById, setErrorsById] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<StatusBannerState>({ type: "idle" });
  const [undoToast, setUndoToast] = useState<UndoToastState>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const restored = readSessionDraft<Record<string, Partial<SealedDraft>>>(
        DRAFT_KEY,
      );
      if (!restored) return;
      setItems((prev) =>
        prev.map((item) =>
          restored[item.id] ? { ...item, ...restored[item.id] } : item,
        ),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const dirtyIds = items
    .filter((item) => {
      const orig = savedItems.find((s) => s.id === item.id);
      if (!orig) return false;
      return (
        item.name !== orig.name ||
        item.status !== orig.status ||
        (item.status === "coming_soon" &&
          item.coming_soon_note !== orig.coming_soon_note)
      );
    })
    .map((i) => i.id);

  const hasUnsaved = dirtyIds.length > 0;
  useBeforeUnloadGuard(hasUnsaved);

  useEffect(() => {
    if (!hasUnsaved) {
      clearSessionDraft(DRAFT_KEY);
      return;
    }
    const patch: Record<string, Partial<SealedDraft>> = {};
    for (const id of dirtyIds) {
      const cur = items.find((i) => i.id === id);
      if (cur) {
        patch[id] = {
          name: cur.name,
          coming_soon_note: cur.coming_soon_note,
          status: cur.status,
        };
      }
    }
    writeSessionDraft(DRAFT_KEY, patch);
  }, [hasUnsaved, dirtyIds, items]);

  function updateField<K extends keyof SealedDraft>(
    id: string,
    field: K,
    value: SealedDraft[K],
  ) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
    if (errorsById[id]) {
      setErrorsById((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  }

  function saveItem(item: SealedDraft, allowUndo = true) {
    if (isPending) return;
    if (item.name.trim().length < 2) {
      setErrorsById((prev) => ({
        ...prev,
        [item.id]: "O título precisa ter pelo menos 2 caracteres.",
      }));
      setStatus({
        type: "error",
        text: "Informe um título válido antes de salvar.",
      });
      return;
    }

    const previous = savedItems.find((s) => s.id === item.id);

    setSavingId(item.id);
    setStatus({ type: "saving", text: `Salvando “${item.name}”...` });

    startTransition(async () => {
      const result = await updateSealedCategoryAction({
        id: item.id,
        name: item.name,
        coming_soon_note: item.coming_soon_note,
        status: item.status,
        expected_updated_at: item.updated_at,
      });

      setSavingId(null);

      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
        } else {
          setErrorsById((prev) => ({ ...prev, [item.id]: result.error }));
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      const freshUpdatedAt = result.data?.updated_at ?? item.updated_at;
      const committed: SealedDraft = {
        ...item,
        name: item.name.trim(),
        updated_at: freshUpdatedAt,
      };

      setSavedItems((prev) =>
        prev.map((s) => (s.id === item.id ? committed : s)),
      );
      setItems((prev) => prev.map((s) => (s.id === item.id ? committed : s)));
      setStatus({
        type: "success",
        text: `“${committed.name}” salvo e atualizado no site.`,
      });

      if (allowUndo && previous && previous.status !== committed.status) {
        setUndoToast({
          id: Date.now(),
          message: `“${committed.name}” alterado para ${STATUS_META[committed.status].label}.`,
          onUndo: () => {
            const reverted: SealedDraft = {
              ...committed,
              status: previous.status,
            };
            setItems((prev) =>
              prev.map((s) => (s.id === item.id ? reverted : s)),
            );
            saveItem(reverted, false);
          },
        });
      }

      router.refresh();
    });
  }

  function handleMove(index: number, direction: -1 | 1) {
    if (isPending) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= items.length) return;

    const nextItems = [...items];
    const [moved] = nextItems.splice(index, 1);
    nextItems.splice(targetIdx, 0, moved);

    const nextSaved = nextItems.map(
      (i) => savedItems.find((s) => s.id === i.id) ?? i,
    );

    setItems(nextItems);
    setSavedItems(nextSaved);
    setStatus({ type: "saving", text: "Salvando nova ordem..." });

    startTransition(async () => {
      const result = await reorderSealedCategoriesAction(
        nextItems.map((i) => i.id),
      );
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        router.refresh();
        return;
      }
      setStatus({ type: "success", text: "Ordem atualizada no site." });
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Capítulos futuros"
        title="Páginas Seladas"
        description="Gerencie Perfumes, Banhos, Trabalhos Espirituais e Cursos. Alterne entre Trancada, Aberta ou Oculta e ajuste a ordem com as setas."
      />

      <StatusBanner
        status={status}
        onDismiss={() => setStatus({ type: "idle" })}
      />

      {items.length === 0 ? (
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-base text-[#c6c1ce]">
          Nenhuma página selada encontrada.
        </div>
      ) : (
        <div className="space-y-5">
          {items.map((item, idx) => {
            const meta = STATUS_META[item.status];
            const isSavingThis = isPending && savingId === item.id;
            const isCardDirty = dirtyIds.includes(item.id);

            return (
              <article
                key={item.id}
                className={`rounded-[8px] border p-5 outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)] sm:p-6 ${
                  isCardDirty
                    ? "border-[#b39de6]/70 bg-[#14121c]"
                    : "border-[rgba(215,211,222,0.28)] bg-[#111016]"
                }`}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(215,211,222,0.16)] pb-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-1 font-label text-xs font-semibold tracking-[0.14em] uppercase ${meta.badgeClass}`}
                    >
                      {item.status === "coming_soon" && (
                        <Lock className="h-3.5 w-3.5 text-[#b39de6]" />
                      )}
                      {item.status === "active" && (
                        <Unlock className="h-3.5 w-3.5 text-emerald-300" />
                      )}
                      {item.status === "hidden" && (
                        <EyeOff className="h-3.5 w-3.5 text-zinc-300" />
                      )}
                      <span>{meta.label}</span>
                    </span>
                    <span className="text-sm text-[#c6c1ce]">
                      {item.serviceCount === 0
                        ? "Sem itens ainda"
                        : `${item.serviceCount} ${item.serviceCount === 1 ? "item" : "itens"}`}
                    </span>
                  </div>

                  {items.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isPending || idx === 0}
                        onClick={() => handleMove(idx, -1)}
                        aria-label={`Subir ${item.name}`}
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#e4e1ea] hover:border-[#b39de6] disabled:opacity-30"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={isPending || idx === items.length - 1}
                        onClick={() => handleMove(idx, 1)}
                        aria-label={`Descer ${item.name}`}
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#e4e1ea] hover:border-[#b39de6] disabled:opacity-30"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor={`sealed-name-${item.id}`}
                      className={ADMIN_LABEL_CLASS}
                    >
                      Título do capítulo *
                    </label>
                    <input
                      id={`sealed-name-${item.id}`}
                      type="text"
                      value={item.name}
                      onChange={(e) =>
                        updateField(item.id, "name", e.target.value)
                      }
                      className={`${ADMIN_INPUT_CLASS} mt-2`}
                    />
                    <FieldError message={errorsById[item.id]} />
                  </div>

                  <div>
                    <span className={ADMIN_LABEL_CLASS}>
                      Como aparece na página inicial
                    </span>
                    <div
                      role="radiogroup"
                      aria-label={`Estado de ${item.name}`}
                      className="mt-2 grid grid-cols-3 gap-2"
                    >
                      {(["coming_soon", "active", "hidden"] as const).map(
                        (st) => {
                          const selected = item.status === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => updateField(item.id, "status", st)}
                              className={`min-h-12 cursor-pointer touch-manipulation rounded-[6px] border px-2 py-2 font-label text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                                selected
                                  ? "border-[#b39de6] bg-[#211833] text-[#f1eef6]"
                                  : "border-[rgba(215,211,222,0.24)] bg-[#08080a] text-[#c6c1ce] hover:border-[#b39de6]/60"
                              }`}
                            >
                              {STATUS_META[st].label}
                            </button>
                          );
                        },
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#c6c1ce]">
                      {meta.helper}
                    </p>
                  </div>

                  {/* Warning if marked Aberta with 0 items */}
                  {item.status === "active" && item.serviceCount === 0 && (
                    <div
                      role="note"
                      className="flex items-start gap-2.5 rounded-[6px] border border-amber-400/45 bg-amber-950/30 p-3.5 text-sm leading-relaxed text-amber-100"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <span>
                        Este capítulo ainda não tem itens cadastrados, então não
                        aparecerá como seção aberta na página inicial até ter ao
                        menos um item.
                      </span>
                    </div>
                  )}

                  {/* Note textarea ONLY when Trancada */}
                  {item.status === "coming_soon" && (
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor={`sealed-note-${item.id}`}
                          className={ADMIN_LABEL_CLASS}
                        >
                          Texto exibido enquanto estiver trancada
                        </label>
                        <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                          {item.coming_soon_note.length}/400
                        </span>
                      </div>
                      <textarea
                        id={`sealed-note-${item.id}`}
                        rows={3}
                        maxLength={400}
                        value={item.coming_soon_note}
                        onChange={(e) =>
                          updateField(
                            item.id,
                            "coming_soon_note",
                            e.target.value,
                          )
                        }
                        placeholder="Ex: Preparos aromáticos autorais, reservados para abertura futura."
                        className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
                      />
                    </div>
                  )}
                </div>

                <div className="mt-5 flex justify-end border-t border-[rgba(215,211,222,0.16)] pt-4">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      const prev = savedItems.find((s) => s.id === item.id);
                      if (
                        item.status === "hidden" &&
                        prev?.status !== "hidden"
                      ) {
                        setHideConfirmTarget(item);
                      } else {
                        saveItem(item);
                      }
                    }}
                    className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
                  >
                    {isSavingThis ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                        <span>Salvando...</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 text-[#b39de6]" />
                        <span>Salvar capítulo</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <UnsavedChangesBar
        dirty={hasUnsaved}
        saving={isPending}
        label="Você alterou uma ou mais páginas seladas"
        onDiscard={() => {
          setItems(savedItems);
          clearSessionDraft(DRAFT_KEY);
          setErrorsById({});
        }}
      />

      <UndoToast
        toast={undoToast}
        busy={isPending}
        onClose={() => setUndoToast(null)}
      />

      <AdminConfirmDialog
        open={Boolean(hideConfirmTarget)}
        title={
          hideConfirmTarget
            ? `Ocultar “${hideConfirmTarget.name}”?`
            : "Ocultar capítulo?"
        }
        description={
          hideConfirmTarget
            ? `“${hideConfirmTarget.name}” ficará oculto da página inicial até você mudar para Trancada ou Aberta novamente.`
            : ""
        }
        confirmLabel="Confirmar ocultar"
        busyLabel="Ocultando..."
        busy={isPending}
        onCancel={() => setHideConfirmTarget(null)}
        onConfirm={() => {
          if (!hideConfirmTarget) return;
          const target = hideConfirmTarget;
          setHideConfirmTarget(null);
          saveItem(target);
        }}
      />
    </div>
  );
}
