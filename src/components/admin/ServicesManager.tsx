"use client";

import { useEffect, useMemo, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteServiceAction,
  reorderServicesAction,
  saveServiceAction,
  toggleServiceActiveAction,
} from "@/app/admin/actions";
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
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
  focusFieldById,
  readSessionDraft,
  useBeforeUnloadGuard,
  writeSessionDraft,
} from "@/components/admin/useSessionDraft";
import type { AdminServiceRow } from "@/lib/admin/queries";
import {
  buildAutomaticWhatsAppMessage,
  formatBankCentsMask,
  isAutomaticOrSeededWhatsAppMessage,
  parseBankMaskInputToCents,
  parsePriceToCentsStrict,
  type ServiceMessageKind,
} from "@/lib/normalize";
import { formatPriceBRL } from "@/lib/whatsapp";
import type { ServiceCategory } from "@/types/database";

type ServicesManagerProps = {
  mode: "consultas" | "metodos";
  eyebrow: string;
  title: string;
  description: string;
  categories: ServiceCategory[];
  initialServices: AdminServiceRow[];
  newButtonLabel?: string;
};

type FormDraft = {
  id?: string;
  category_id: string;
  category_slug: string;
  title: string;
  group_label: string;
  price_text: string;
  price_note: string;
  duration_label: string;
  short_description: string;
  full_description: string;
  example_text: string;
  positions: string[];
  note_text: string;
  cta_label: string;
  use_custom_whatsapp: boolean;
  whatsapp_message: string;
  is_active: boolean;
  expected_updated_at?: string;
};

const NEW_GROUP_SENTINEL = "__new_group__";

function getDraftStorageKey(mode: string) {
  return `services:${mode}`;
}

function createEmptyDraft(category: ServiceCategory): FormDraft {
  return {
    category_id: category.id,
    category_slug: category.slug,
    title: "",
    group_label: category.slug === "consultas" ? "Objetivas" : "",
    price_text: "0,00",
    price_note: "",
    duration_label: "",
    short_description: "",
    full_description: "",
    example_text: "",
    positions: [],
    note_text: "",
    cta_label: "",
    use_custom_whatsapp: false,
    whatsapp_message: "",
    is_active: true,
  };
}

function serviceToDraft(
  service: AdminServiceRow,
  categorySlug: string,
): FormDraft {
  const isAuto = isAutomaticOrSeededWhatsAppMessage(service.whatsapp_message);
  return {
    id: service.id,
    category_id: service.category_id,
    category_slug: categorySlug,
    title: service.title,
    group_label: service.group_label ?? "",
    price_text: formatBankCentsMask(service.price_cents),
    price_note: service.price_note ?? "",
    duration_label: service.duration_label ?? "",
    short_description: service.short_description ?? "",
    full_description: service.full_description ?? "",
    example_text: service.example_text ?? "",
    positions: service.positions.length > 0 ? [...service.positions] : [],
    note_text: service.note_text ?? "",
    cta_label: service.cta_label ?? "",
    use_custom_whatsapp: !isAuto,
    whatsapp_message: isAuto ? "" : (service.whatsapp_message ?? ""),
    is_active: service.is_active,
    expected_updated_at: service.updated_at,
  };
}

function getKindForSlug(slug: string): ServiceMessageKind {
  if (slug === "jogo-anual") return "jogo-anual";
  if (slug === "metodos-tematicos") return "metodo";
  return "consulta";
}

export function ServicesManager({
  mode,
  eyebrow,
  title,
  description,
  categories,
  initialServices,
  newButtonLabel = "Novo serviço",
}: ServicesManagerProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const draftKey = getDraftStorageKey(mode);

  const [services, setServices] = useState<AdminServiceRow[]>(initialServices);
  const [draft, setDraft] = useState<FormDraft | null>(null);
  const [initialDraftSnapshot, setInitialDraftSnapshot] = useState<string>("");
  const [creatingNewGroup, setCreatingNewGroup] = useState(false);
  const [newPointInput, setNewPointInput] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<AdminServiceRow | null>(null);
  const [hideTarget, setHideTarget] = useState<AdminServiceRow | null>(null);
  const [status, setStatus] = useState<StatusBannerState>({ type: "idle" });
  const [undoToast, setUndoToast] = useState<UndoToastState>(null);
  const [restoredDraftNotice, setRestoredDraftNotice] = useState(false);
  const [isPending, startTransition] = useTransition();

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories],
  );
  const primaryCategory = categories[0];

  // Collect existing group labels dynamically from consultas services
  const existingGroups = useMemo(() => {
    const set = new Set<string>(["Objetivas", "Aprofundadas", "Áreas", "Mesa completa"]);
    for (const s of services) {
      if (s.group_label?.trim()) set.add(s.group_label.trim());
    }
    return Array.from(set);
  }, [services]);

  // Recover unsaved draft on mount (e.g. after session expiration login)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = readSessionDraft<FormDraft>(draftKey);
      if (saved) {
        setDraft(saved);
        setInitialDraftSnapshot("__restored__");
        setRestoredDraftNotice(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [draftKey]);

  const isDirty = Boolean(
    draft && JSON.stringify(draft) !== initialDraftSnapshot,
  );
  useBeforeUnloadGuard(isDirty);

  // Persist draft automatically while editing
  useEffect(() => {
    if (!draft) return;
    if (isDirty) {
      writeSessionDraft(draftKey, draft);
    }
  }, [draft, isDirty, draftKey]);

  function openNew() {
    if (!primaryCategory) return;
    const next = createEmptyDraft(primaryCategory);
    setFieldErrors({});
    setStatus({ type: "idle" });
    setCreatingNewGroup(false);
    setNewPointInput("");
    setRestoredDraftNotice(false);
    setDraft(next);
    setInitialDraftSnapshot(JSON.stringify(next));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openEdit(service: AdminServiceRow) {
    const catSlug = categoryMap.get(service.category_id)?.slug ?? "consultas";
    const next = serviceToDraft(service, catSlug);
    setFieldErrors({});
    setStatus({ type: "idle" });
    setCreatingNewGroup(false);
    setNewPointInput("");
    setRestoredDraftNotice(false);
    setDraft(next);
    setInitialDraftSnapshot(JSON.stringify(next));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeEditor() {
    clearSessionDraft(draftKey);
    setDraft(null);
    setFieldErrors({});
    setRestoredDraftNotice(false);
    setCreatingNewGroup(false);
    setNewPointInput("");
  }

  function updateDraft<K extends keyof FormDraft>(key: K, value: FormDraft[K]) {
    setDraft((prev) => (prev ? { ...prev, [key]: value } : prev));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  }

  function addPoint() {
    const clean = newPointInput.trim();
    if (!clean || !draft) return;
    updateDraft("positions", [...draft.positions, clean]);
    setNewPointInput("");
  }

  function updatePoint(index: number, value: string) {
    if (!draft) return;
    const next = draft.positions.map((item, i) => (i === index ? value : item));
    updateDraft("positions", next);
  }

  function removePoint(index: number) {
    if (!draft) return;
    updateDraft(
      "positions",
      draft.positions.filter((_, i) => i !== index),
    );
  }

  function handleSave(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (!draft || isPending) return;

    const errors: Record<string, string> = {};
    if (draft.title.trim().length < 2) {
      errors.title = "Informe o título com pelo menos 2 caracteres.";
    }
    const priceRes = parsePriceToCentsStrict(draft.price_text);
    if (!priceRes.ok) {
      errors.price_text = priceRes.error;
    }
    if (draft.use_custom_whatsapp && !draft.whatsapp_message.trim()) {
      errors.whatsapp_message =
        "Digite a mensagem personalizada ou volte para a mensagem automática.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        text: Object.values(errors)[0],
      });
      const firstKey = Object.keys(errors)[0];
      focusFieldById(`svc-${firstKey}`);
      return;
    }

    const isJogoAnual = draft.category_slug === "jogo-anual";
    const isConsultas = draft.category_slug === "consultas";
    const pendingPoint = newPointInput.trim();
    const finalPositions = [
      ...draft.positions.map((p) => p.trim()).filter(Boolean),
      ...(pendingPoint ? [pendingPoint] : []),
    ];

    setStatus({ type: "saving", text: "Salvando e publicando no site..." });
    setFieldErrors({});

    startTransition(async () => {
      const result = await saveServiceAction({
        id: draft.id,
        category_id: draft.category_id,
        title: draft.title,
        group_label: isConsultas ? draft.group_label : "",
        price_text: draft.price_text,
        price_note: isJogoAnual ? draft.price_note : "",
        duration_label: mode === "consultas" ? draft.duration_label : "",
        short_description: draft.short_description,
        full_description: mode === "consultas" ? draft.full_description : "",
        example_text: mode === "consultas" ? draft.example_text : "",
        positions_list: finalPositions,
        note_text: mode === "consultas" ? draft.note_text : "",
        cta_label: mode === "consultas" ? draft.cta_label : "",
        use_custom_whatsapp: draft.use_custom_whatsapp,
        whatsapp_message: draft.use_custom_whatsapp
          ? draft.whatsapp_message
          : "",
        is_active: draft.is_active,
        expected_updated_at: draft.expected_updated_at,
      });

      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          writeSessionDraft(draftKey, draft);
          setStatus({ type: "session_expired", text: result.error });
          return;
        }
        if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
          return;
        }
        if (result.field) {
          setFieldErrors({ [result.field]: result.error });
          focusFieldById(`svc-${result.field}`);
        }
        setStatus({ type: "error", text: result.error });
        return;
      }

      const saved = result.data!;
      const updatedRow: AdminServiceRow = {
        id: saved.id,
        category_id: draft.category_id,
        title: saved.title,
        group_label: isConsultas ? draft.group_label.trim() || null : null,
        price_cents: saved.price_cents,
        price_note: isJogoAnual ? draft.price_note.trim() || null : null,
        duration_label:
          mode === "consultas" ? draft.duration_label.trim() || null : null,
        short_description: draft.short_description.trim() || null,
        full_description:
          mode === "consultas" ? draft.full_description.trim() || null : null,
        example_text:
          mode === "consultas" ? draft.example_text.trim() || null : null,
        positions: finalPositions,
        note_text: mode === "consultas" ? draft.note_text.trim() || null : null,
        cta_label: mode === "consultas" ? draft.cta_label.trim() || null : null,
        whatsapp_message: saved.whatsapp_message,
        image_url: null,
        is_active: draft.is_active,
        sort_order: saved.sort_order,
        updated_at: saved.updated_at,
      };

      setServices((prev) => {
        const exists = prev.some((s) => s.id === saved.id);
        const next = exists
          ? prev.map((s) => (s.id === saved.id ? updatedRow : s))
          : [...prev, updatedRow];
        return [...next].sort((a, b) => a.sort_order - b.sort_order);
      });

      clearSessionDraft(draftKey);
      setDraft(null);
      setRestoredDraftNotice(false);
      setNewPointInput("");
      setStatus({
        type: "success",
        text: result.message || "Salvo e publicado no site.",
      });
      router.refresh();
    });
  }

  function applyToggleActive(
    service: AdminServiceRow,
    nextActive: boolean,
    allowUndo = true,
  ) {
    setStatus({ type: "saving", text: "Atualizando visibilidade..." });
    startTransition(async () => {
      const result = await toggleServiceActiveAction(service.id, nextActive);
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      const freshUpdatedAt = result.data?.updated_at ?? service.updated_at;
      setServices((prev) =>
        prev.map((s) =>
          s.id === service.id
            ? { ...s, is_active: nextActive, updated_at: freshUpdatedAt }
            : s,
        ),
      );
      setStatus({ type: "idle" });
      if (allowUndo) {
        setUndoToast({
          id: Date.now(),
          message: nextActive
            ? `“${service.title}” voltou a aparecer no site.`
            : `“${service.title}” foi ocultado do site.`,
          onUndo: () =>
            applyToggleActive(
              { ...service, is_active: nextActive, updated_at: freshUpdatedAt },
              !nextActive,
              false,
            ),
        });
      }
      router.refresh();
    });
  }

  function handleMove(
    categoryId: string,
    indexInCategory: number,
    direction: -1 | 1,
  ) {
    if (isPending) return;
    const catList = services
      .filter((s) => s.category_id === categoryId)
      .sort((a, b) => a.sort_order - b.sort_order);

    const targetIdx = indexInCategory + direction;
    if (targetIdx < 0 || targetIdx >= catList.length) return;

    const reordered = [...catList];
    const [moved] = reordered.splice(indexInCategory, 1);
    reordered.splice(targetIdx, 0, moved);

    const orderedIds = reordered.map((s) => s.id);
    const orderMap = new Map(orderedIds.map((id, i) => [id, i + 1]));

    setServices((prev) =>
      prev
        .map((s) =>
          orderMap.has(s.id) ? { ...s, sort_order: orderMap.get(s.id)! } : s,
        )
        .sort((a, b) => a.sort_order - b.sort_order),
    );

    setStatus({ type: "saving", text: "Salvando nova ordem..." });
    startTransition(async () => {
      const result = await reorderServicesAction(orderedIds);
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        router.refresh();
        return;
      }
      setStatus({
        type: "success",
        text: "Ordem atualizada no site.",
      });
      router.refresh();
    });
  }

  function handleConfirmDelete() {
    if (!deleteTarget || isPending) return;
    const target = deleteTarget;
    setStatus({ type: "saving", text: `Excluindo “${target.title}”...` });

    startTransition(async () => {
      const result = await deleteServiceAction(target.id);
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        setDeleteTarget(null);
        return;
      }

      setServices((prev) => {
        const remaining = prev.filter((s) => s.id !== target.id);
        let order = 1;
        return remaining.map((s) =>
          s.category_id === target.category_id
            ? { ...s, sort_order: order++ }
            : s,
        );
      });
      if (draft?.id === target.id) {
        closeEditor();
      }
      setDeleteTarget(null);
      setStatus({
        type: "success",
        text: `“${target.title}” excluído do catálogo.`,
      });
      router.refresh();
    });
  }

  const pricePreview = draft ? parsePriceToCentsStrict(draft.price_text) : null;
  const autoWaPreview = draft
    ? buildAutomaticWhatsAppMessage({
        title: draft.title || "esta consulta",
        kind: getKindForSlug(draft.category_slug),
        priceCents: pricePreview?.ok ? pricePreview.cents : 0,
        durationLabel: draft.duration_label,
      })
    : "";

  const isEditingJogoAnual = draft?.category_slug === "jogo-anual";
  const isEditingConsultas = draft?.category_slug === "consultas";

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          primaryCategory && !draft ? (
            <button
              type="button"
              onClick={openNew}
              className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
            >
              <Plus className="h-4 w-4 text-[#b39de6]" />
              <span>{newButtonLabel}</span>
            </button>
          ) : undefined
        }
      />

      <StatusBanner
        status={status}
        onDismiss={() => setStatus({ type: "idle" })}
      />

      {restoredDraftNotice && draft && (
        <div className="flex items-center justify-between gap-3 rounded-[8px] border border-[#b39de6]/55 bg-[#211833]/75 px-4 py-3 text-sm text-[#f1eef6]">
          <span>
            ✦ Rascunho não salvo recuperado automaticamente. Revise e toque em{" "}
            <strong>Salvar alterações</strong>.
          </span>
          <button
            type="button"
            onClick={closeEditor}
            className="shrink-0 font-label text-xs tracking-[0.12em] text-[#b39de6] uppercase underline"
          >
            Descartar
          </button>
        </div>
      )}

      {/* Create / Edit Form Card */}
      {draft && (
        <section
          aria-label={draft.id ? "Editar item" : "Criar novo item"}
          className="rounded-[8px] border border-[#b39de6]/65 bg-[#111016] p-5 outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)] sm:p-7"
        >
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-[rgba(215,211,222,0.18)] pb-4">
            <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase sm:text-2xl">
              {draft.id ? `Editar: ${draft.title}` : newButtonLabel}
            </h2>
            <button
              type="button"
              onClick={closeEditor}
              aria-label="Fechar formulário"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] text-[#f1eef6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSave}
            className="space-y-5"
            noValidate
          >
            <div className="admin-desktop-mode-stack grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="svc-title" className={ADMIN_LABEL_CLASS}>
                  Título *
                </label>
                <input
                  id="svc-title"
                  type="text"
                  required
                  value={draft.title}
                  onChange={(e) => updateDraft("title", e.target.value)}
                  placeholder={
                    mode === "metodos"
                      ? "Ex: Método da Lua"
                      : "Ex: Pergunta aprofundada"
                  }
                  className={`${ADMIN_INPUT_CLASS} mt-2`}
                />
                <FieldError message={fieldErrors.title} />
              </div>

              <div>
                <label htmlFor="svc-price_text" className={ADMIN_LABEL_CLASS}>
                  Valor em reais (R$) *
                </label>
                <div className="relative mt-2">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-label text-sm font-semibold text-[#b39de6]"
                  >
                    R$
                  </span>
                  <input
                    id="svc-price_text"
                    type="text"
                    inputMode="numeric"
                    required
                    value={draft.price_text}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace") {
                        const target = e.currentTarget;
                        const hasRangeSelection =
                          target.selectionStart !== null &&
                          target.selectionEnd !== null &&
                          target.selectionStart !== target.selectionEnd;
                        if (!hasRangeSelection) {
                          e.preventDefault();
                          const currentCents = parseBankMaskInputToCents(
                            draft.price_text,
                          );
                          const nextCents = Math.floor(currentCents / 10);
                          updateDraft(
                            "price_text",
                            formatBankCentsMask(nextCents),
                          );
                        }
                      }
                    }}
                    onChange={(e) => {
                      const cents = parseBankMaskInputToCents(e.target.value);
                      updateDraft("price_text", formatBankCentsMask(cents));
                    }}
                    placeholder="0,00"
                    className={`${ADMIN_INPUT_CLASS} price-numerals pl-11`}
                  />
                </div>
                {fieldErrors.price_text ? (
                  <FieldError message={fieldErrors.price_text} />
                ) : pricePreview?.ok ? (
                  <p className="mt-1.5 text-sm text-[#c6c1ce]">
                    Aparecerá no site como:{" "}
                    <strong
                      data-testid="price-live-preview"
                      className="text-[#f1eef6]"
                    >
                      {pricePreview.formatted}
                    </strong>
                  </p>
                ) : (
                  <p className="mt-1.5 text-sm text-[#a7a1b3]">
                    Digite os números direto com os centavos (ex: 1500 vira
                    15,00).
                  </p>
                )}
              </div>

              {/* Group selector ONLY for Consultas (existing groups + create new) */}
              {isEditingConsultas && (
                <div>
                  <label htmlFor="svc-group_label" className={ADMIN_LABEL_CLASS}>
                    Grupo no índice
                  </label>
                  {!creatingNewGroup ? (
                    <select
                      id="svc-group_label"
                      value={
                        existingGroups.includes(draft.group_label)
                          ? draft.group_label
                          : ""
                      }
                      onChange={(e) => {
                        if (e.target.value === NEW_GROUP_SENTINEL) {
                          setCreatingNewGroup(true);
                          updateDraft("group_label", "");
                        } else {
                          updateDraft("group_label", e.target.value);
                        }
                      }}
                      className={`${ADMIN_INPUT_CLASS} mt-2`}
                    >
                      <option value="">Sem grupo</option>
                      {existingGroups.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                      <option value={NEW_GROUP_SENTINEL}>
                        + Criar novo grupo...
                      </option>
                    </select>
                  ) : (
                    <div className="mt-2 flex gap-2">
                      <input
                        id="svc-group_label"
                        type="text"
                        value={draft.group_label}
                        onChange={(e) =>
                          updateDraft("group_label", e.target.value)
                        }
                        placeholder="Nome do novo grupo"
                        className={ADMIN_INPUT_CLASS}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCreatingNewGroup(false);
                          updateDraft("group_label", existingGroups[0] ?? "");
                        }}
                        aria-label="Voltar para lista de grupos"
                        className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] text-[#e4e1ea]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Duration for Consultas / Jogo Anual */}
              {mode === "consultas" && (
                <div>
                  <label htmlFor="svc-duration_label" className={ADMIN_LABEL_CLASS}>
                    Duração (opcional)
                  </label>
                  <input
                    id="svc-duration_label"
                    type="text"
                    value={draft.duration_label}
                    onChange={(e) =>
                      updateDraft("duration_label", e.target.value)
                    }
                    placeholder="Ex: 1h30"
                    className={`${ADMIN_INPUT_CLASS} mt-2`}
                  />
                </div>
              )}

              {/* price_note ONLY for Jogo Anual */}
              {isEditingJogoAnual && (
                <div>
                  <label htmlFor="svc-price_note" className={ADMIN_LABEL_CLASS}>
                    Legenda ao lado do preço
                  </label>
                  <input
                    id="svc-price_note"
                    type="text"
                    value={draft.price_note}
                    onChange={(e) => updateDraft("price_note", e.target.value)}
                    placeholder="Ex: uma leitura ampla do ano"
                    className={`${ADMIN_INPUT_CLASS} mt-2`}
                  />
                </div>
              )}
            </div>

            {/* Descriptions */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="svc-short_description"
                  className={ADMIN_LABEL_CLASS}
                >
                  {mode === "metodos"
                    ? "Descrição do método *"
                    : "Resumo curto do cartão (opcional)"}
                </label>
                <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                  {draft.short_description.length}/1000
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#c6c1ce]">
                {mode === "metodos"
                  ? "Aparece direto na frente do cartão do método na página inicial."
                  : "Aparece na frente do cartão antes de abrir “Saiba mais”. Deixe breve ou em branco."}
              </p>
              <textarea
                id="svc-short_description"
                rows={3}
                maxLength={1000}
                value={draft.short_description}
                onChange={(e) =>
                  updateDraft("short_description", e.target.value)
                }
                placeholder="Texto curto exibido no cartão."
                className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
              />
            </div>

            {mode === "consultas" && (
              <>
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="svc-full_description"
                      className={ADMIN_LABEL_CLASS}
                    >
                      {isEditingJogoAnual
                        ? "Texto principal do Jogo Anual"
                        : "Texto completo do “Saiba mais”"}
                    </label>
                    <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                      {draft.full_description.length}/5000
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#c6c1ce]">
                    {isEditingJogoAnual
                      ? "Aparece na caixa de destaque do Jogo Anual na página inicial."
                      : "Aparece apenas quando a pessoa toca em “Saiba mais”. Separe parágrafos deixando uma linha em branco."}
                  </p>
                  <textarea
                    id="svc-full_description"
                    rows={5}
                    maxLength={5000}
                    value={draft.full_description}
                    onChange={(e) =>
                      updateDraft("full_description", e.target.value)
                    }
                    placeholder="Separe parágrafos deixando uma linha em branco."
                    className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
                  />
                </div>

                {!isEditingJogoAnual && (
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="svc-example_text"
                        className={ADMIN_LABEL_CLASS}
                      >
                        Exemplo prático (opcional — “Saiba mais”)
                      </label>
                      <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                        {draft.example_text.length}/3000
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#c6c1ce]">
                      Aparece em destaque dentro do “Saiba mais” para ilustrar
                      como a leitura funciona.
                    </p>
                    <textarea
                      id="svc-example_text"
                      rows={3}
                      maxLength={3000}
                      value={draft.example_text}
                      onChange={(e) =>
                        updateDraft("example_text", e.target.value)
                      }
                      placeholder="Ex: Imagine que você pergunte..."
                      className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
                    />
                  </div>
                )}
              </>
            )}

            {/* Interactive list of points (✦) — much easier than raw multiline on mobile */}
            <div>
              <span className={ADMIN_LABEL_CLASS}>
                {mode === "metodos"
                  ? "Posições / pontos da tiragem (✦)"
                  : "Pontos investigados (✦ — opcional)"}
              </span>

              {draft.positions.length > 0 && (
                <div className="mt-2.5 space-y-2">
                  {draft.positions.map((point, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xs text-[#b39de6]"
                      >
                        ✦
                      </span>
                      <input
                        type="text"
                        aria-label={`Ponto ${idx + 1}`}
                        value={point}
                        onChange={(e) => updatePoint(idx, e.target.value)}
                        className={ADMIN_INPUT_CLASS}
                      />
                      <button
                        type="button"
                        onClick={() => removePoint(idx)}
                        aria-label={`Remover ponto ${idx + 1}`}
                        className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-rose-400/40 bg-rose-950/35 text-rose-200 hover:bg-rose-950/65"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-2.5 flex gap-2">
                <input
                  id="svc-new-point"
                  type="text"
                  value={newPointInput}
                  onChange={(e) => setNewPointInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addPoint();
                    }
                  }}
                  placeholder="Adicionar um ponto (ex: Tendências futuras)"
                  className={ADMIN_INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={addPoint}
                  className={`${ADMIN_BTN_SECONDARY} shrink-0`}
                >
                  <Plus className="h-4 w-4 text-[#b39de6]" />
                  <span>Adicionar</span>
                </button>
              </div>
            </div>

            {mode === "consultas" && !isEditingJogoAnual && (
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="svc-note_text" className={ADMIN_LABEL_CLASS}>
                    Observação de rodapé (opcional — “Saiba mais”)
                  </label>
                  <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                    {draft.note_text.length}/1500
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#c6c1ce]">
                  Aparece no final do “Saiba mais” como aviso ou observação
                  importante.
                </p>
                <textarea
                  id="svc-note_text"
                  rows={3}
                  maxLength={1500}
                  value={draft.note_text}
                  onChange={(e) => updateDraft("note_text", e.target.value)}
                  placeholder="Ex: observação de limites da leitura."
                  className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
                />
              </div>
            )}

            {isEditingJogoAnual && (
              <div>
                <label htmlFor="svc-cta_label" className={ADMIN_LABEL_CLASS}>
                  Texto do botão (opcional)
                </label>
                <input
                  id="svc-cta_label"
                  type="text"
                  value={draft.cta_label}
                  onChange={(e) => updateDraft("cta_label", e.target.value)}
                  placeholder="Quero meu Jogo Anual"
                  className={`${ADMIN_INPUT_CLASS} mt-2`}
                />
              </div>
            )}

            {/* Automatic vs Custom WhatsApp Message Box */}
            <div className="rounded-[8px] border border-[rgba(215,211,222,0.24)] bg-[#0c0b10] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 font-label text-xs font-semibold tracking-[0.15em] text-[#e4e1ea] uppercase">
                  <MessageCircle className="h-4 w-4 text-[#b39de6]" />
                  <span>Mensagem do botão WhatsApp</span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    if (draft.use_custom_whatsapp) {
                      updateDraft("use_custom_whatsapp", false);
                      updateDraft("whatsapp_message", "");
                    } else {
                      updateDraft("use_custom_whatsapp", true);
                      if (!draft.whatsapp_message.trim()) {
                        updateDraft("whatsapp_message", autoWaPreview);
                      }
                    }
                  }}
                  className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.12em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                >
                  {draft.use_custom_whatsapp ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5 text-[#b39de6]" />
                      <span>Voltar para automática</span>
                    </>
                  ) : (
                    <span>Personalizar mensagem</span>
                  )}
                </button>
              </div>

              {!draft.use_custom_whatsapp ? (
                <div className="mt-3 space-y-2">
                  <p className="text-sm text-[#b39de6]">
                    ✦ Modo automático ativo — atualiza o preço e o nome sozinho
                    sempre que você editar.
                  </p>
                  <p
                    data-testid="wa-auto-preview"
                    className="rounded-[6px] border border-[rgba(215,211,222,0.16)] bg-[#111016] px-3.5 py-2.5 text-sm leading-relaxed text-[#e4e1ea]"
                  >
                    “{autoWaPreview}”
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <label htmlFor="svc-whatsapp_message" className="sr-only">
                    Mensagem personalizada do WhatsApp
                  </label>
                  <textarea
                    id="svc-whatsapp_message"
                    rows={3}
                    maxLength={500}
                    value={draft.whatsapp_message}
                    onChange={(e) =>
                      updateDraft("whatsapp_message", e.target.value)
                    }
                    placeholder="Escreva a mensagem que a cliente vai enviar..."
                    className={ADMIN_TEXTAREA_CLASS}
                  />
                  <p className="text-right text-xs tabular-nums text-[#a7a1b3]">
                    {draft.whatsapp_message.length}/500
                  </p>
                  <FieldError message={fieldErrors.whatsapp_message} />
                </div>
              )}
            </div>

            {/* Visibility toggle */}
            <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-base text-[#f1eef6]">
              <input
                type="checkbox"
                checked={draft.is_active}
                onChange={(e) => updateDraft("is_active", e.target.checked)}
                className="h-5 w-5 accent-[#b39de6]"
              />
              <span>Mostrar este item no site público</span>
            </label>

            <div className="flex flex-col-reverse gap-3 border-t border-[rgba(215,211,222,0.18)] pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={isPending}
                onClick={closeEditor}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isPending}
                className={ADMIN_BTN_PRIMARY}
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                    <span>Salvando...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 text-[#b39de6]" />
                    <span>Salvar alterações</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Services Lists */}
      {categories.map((category) => {
        const list = services
          .filter((s) => s.category_id === category.id)
          .sort((a, b) => a.sort_order - b.sort_order);
        const isJogoAnualCat = category.slug === "jogo-anual";

        return (
          <section key={category.id} className="space-y-4">
            <div>
              <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
                {category.name}
                {category.subtitle ? ` ${category.subtitle}` : ""}
              </h2>
              <p className="text-sm text-[#c6c1ce]">
                {list.filter((s) => s.is_active).length} visíveis de{" "}
                {list.length} cadastrados
              </p>
            </div>

            {list.length === 0 ? (
              <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-6 text-center text-base text-[#c6c1ce]">
                Nenhum item cadastrado nesta seção ainda.
              </div>
            ) : (
              <div className="space-y-3">
                {list.map((service, idx) => (
                  <article
                    key={service.id}
                    className={`rounded-[8px] border p-4.5 transition-colors sm:p-5 ${
                      service.is_active
                        ? "border-[rgba(215,211,222,0.26)] bg-[#111016]"
                        : "border-[rgba(215,211,222,0.14)] bg-[#0c0b10] opacity-80"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {service.group_label && (
                            <span className="rounded-[4px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] px-2 py-0.5 font-label text-[11px] tracking-[0.12em] text-[#e4e1ea] uppercase">
                              {service.group_label}
                            </span>
                          )}
                          {service.duration_label && (
                            <span className="rounded-[4px] border border-[#8a6ec4]/50 bg-[#211833] px-2 py-0.5 font-label text-[11px] tracking-[0.12em] text-[#e4e1ea] uppercase">
                              {service.duration_label}
                            </span>
                          )}
                          <span
                            className={`rounded-[4px] px-2 py-0.5 font-label text-[11px] tracking-[0.12em] uppercase ${
                              service.is_active
                                ? "bg-emerald-950/60 text-emerald-200"
                                : "bg-zinc-800 text-zinc-300"
                            }`}
                          >
                            {service.is_active ? "Visível" : "Oculto"}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl leading-snug text-[#f1eef6]">
                          {service.title}
                        </h3>

                        <p className="price-numerals mt-1 text-2xl font-semibold text-[#f1eef6]">
                          {formatPriceBRL(service.price_cents)}
                          {isJogoAnualCat && service.price_note && (
                            <span className="ml-2 font-body text-sm font-normal text-[#c6c1ce]">
                              — {service.price_note}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {list.length > 1 && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isPending || idx === 0}
                              onClick={() => handleMove(category.id, idx, -1)}
                              aria-label={`Subir ${service.title}`}
                              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#e4e1ea] hover:border-[#b39de6] disabled:opacity-30"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={isPending || idx === list.length - 1}
                              onClick={() => handleMove(category.id, idx, 1)}
                              aria-label={`Descer ${service.title}`}
                              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#e4e1ea] hover:border-[#b39de6] disabled:opacity-30"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => {
                            if (service.is_active) {
                              setHideTarget(service);
                            } else {
                              applyToggleActive(service, true);
                            }
                          }}
                          aria-label={
                            service.is_active
                              ? `Ocultar ${service.title}`
                              : `Mostrar ${service.title}`
                          }
                          className={ADMIN_BTN_SECONDARY}
                        >
                          {service.is_active ? (
                            <>
                              <EyeOff className="h-4 w-4 text-[#b39de6]" />
                              <span>Ocultar</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4 text-emerald-300" />
                              <span>Mostrar</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => openEdit(service)}
                          className={ADMIN_BTN_PRIMARY}
                        >
                          <Pencil className="h-4 w-4 text-[#b39de6]" />
                          <span>Editar</span>
                        </button>

                        {!isJogoAnualCat && (
                          <button
                            type="button"
                            disabled={isPending}
                            onClick={() => setDeleteTarget(service)}
                            aria-label={`Excluir ${service.title}`}
                            className={ADMIN_BTN_DANGER}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        );
      })}

      <UnsavedChangesBar
        dirty={isDirty}
        saving={isPending}
        onSave={() => formRef.current?.requestSubmit()}
        onDiscard={closeEditor}
      />

      <UndoToast
        toast={undoToast}
        busy={isPending}
        onClose={() => setUndoToast(null)}
      />

      <AdminConfirmDialog
        open={Boolean(deleteTarget)}
        title={deleteTarget ? `Excluir “${deleteTarget.title}”?` : "Excluir item?"}
        description={
          deleteTarget
            ? `Tem certeza que deseja excluir “${deleteTarget.title}”? Ele será removido do site público imediatamente.`
            : ""
        }
        confirmLabel="Confirmar exclusão"
        busyLabel="Excluindo..."
        busy={isPending}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <AdminConfirmDialog
        open={Boolean(hideTarget)}
        title={hideTarget ? `Ocultar “${hideTarget.title}”?` : "Ocultar item?"}
        description={
          hideTarget
            ? `“${hideTarget.title}” deixará de aparecer no site público até você tocar em Mostrar novamente.`
            : ""
        }
        confirmLabel="Confirmar ocultar"
        busyLabel="Ocultando..."
        busy={isPending}
        onCancel={() => setHideTarget(null)}
        onConfirm={() => {
          if (!hideTarget) return;
          const target = hideTarget;
          setHideTarget(null);
          applyToggleActive(target, false);
        }}
      />
    </div>
  );
}
