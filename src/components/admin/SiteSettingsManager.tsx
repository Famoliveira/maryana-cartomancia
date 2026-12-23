"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Bold,
  ExternalLink,
  Eye,
  Heading3,
  List,
  Loader2,
  Lock,
  MessageCircle,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteFaqItemAction,
  reorderFaqItemsAction,
  saveAboutSettingsAction,
  saveContactsSettingsAction,
  saveFaqItemAction,
  saveHeroSettingsAction,
  saveSectionsSettingsAction,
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
  UnsavedChangesBar,
  type StatusBannerState,
} from "@/components/admin/AdminUi";
import {
  clearSessionDraft,
  focusFieldById,
  readSessionDraft,
  useBeforeUnloadGuard,
  writeSessionDraft,
} from "@/components/admin/useSessionDraft";
import {
  formatBrazilianPhoneMask,
  normalizeInstagram,
  normalizeWhatsApp,
} from "@/lib/normalize";
import { RichMarkdownText } from "@/lib/text-format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { AboutBlock, FaqItem, SiteSettings } from "@/types/database";

type SiteSettingsManagerProps = {
  initialSettings: SiteSettings & { parsedAboutBlocks: AboutBlock[] };
  initialFaqItems: FaqItem[];
};

type GroupTab = "contatos" | "hero" | "sobre" | "faq" | "secoes";

type ContactsDraft = {
  brand_name: string;
  brand_subtitle: string;
  whatsapp_raw: string;
  instagram_pro_raw: string;
  instagram_personal_raw: string;
};

type HeroDraft = {
  hero_intro: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  hero_wa_message: string;
};

type AboutDraft = {
  about_title: string;
  about_blocks: Array<{ heading: string; body: string }>;
};

type SectionsDraft = {
  consultas_lede: string;
  metodos_lede: string;
  faq_reminder_title: string;
  faq_reminder_body: string;
  feedbacks_lede: string;
  feedbacks_empty_text: string;
  feedbacks_helper_text: string;
  contact_title: string;
  contact_body: string;
  contact_wa_message: string;
  floating_wa_message: string;
};

type FaqEditDraft = {
  id?: string;
  question: string;
  answer: string;
  is_active: boolean;
  expected_updated_at?: string;
};

function sanitizeInstagramInput(value: string): string {
  if (/^https?:|instagram\.com|instagr\.am/i.test(value.trim())) {
    return value;
  }
  return value.replace(/^@+/, "");
}

function stripLeadingAt(handle: string): string {
  return handle.trim().replace(/^@+/, "");
}

function stripCountry55(display: string, waMe: string): string {
  const fromWa = waMe.replace(/\D/g, "");
  if (fromWa.startsWith("55") && fromWa.length >= 12) {
    const res = normalizeWhatsApp(fromWa);
    if (res.ok) return res.nationalInput;
  }
  return display.replace(/^\+?55\s*/, "").trim();
}

export function SiteSettingsManager({
  initialSettings,
  initialFaqItems,
}: SiteSettingsManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<GroupTab>("contatos");
  const [settingsUpdatedAt, setSettingsUpdatedAt] = useState(
    initialSettings.updated_at,
  );
  const [status, setStatus] = useState<StatusBannerState>({ type: "idle" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isPending, startTransition] = useTransition();

  // Independent state per partial-save card
  const initialContacts: ContactsDraft = {
    brand_name: initialSettings.brand_name,
    brand_subtitle: initialSettings.brand_subtitle,
    whatsapp_raw: stripCountry55(
      initialSettings.whatsapp_display,
      initialSettings.whatsapp_wa_me,
    ),
    instagram_pro_raw: stripLeadingAt(initialSettings.instagram_pro_handle),
    instagram_personal_raw: stripLeadingAt(
      initialSettings.instagram_personal_handle,
    ),
  };
  const [savedContacts, setSavedContacts] = useState(initialContacts);
  const [contacts, setContacts] = useState(initialContacts);

  const initialHero: HeroDraft = {
    hero_intro: initialSettings.hero_intro,
    hero_cta_primary: initialSettings.hero_cta_primary,
    hero_cta_secondary: initialSettings.hero_cta_secondary,
    hero_wa_message: initialSettings.hero_wa_message,
  };
  const [savedHero, setSavedHero] = useState(initialHero);
  const [hero, setHero] = useState(initialHero);

  const initialAbout: AboutDraft = {
    about_title: initialSettings.about_title,
    about_blocks: initialSettings.parsedAboutBlocks.map((b) => ({
      heading: b.heading,
      body: b.paragraphs.join("\n\n"),
    })),
  };
  const [savedAbout, setSavedAbout] = useState(initialAbout);
  const [about, setAbout] = useState(initialAbout);

  const initialSections: SectionsDraft = {
    consultas_lede: initialSettings.consultas_lede,
    metodos_lede: initialSettings.metodos_lede,
    faq_reminder_title: initialSettings.faq_reminder_title,
    faq_reminder_body: initialSettings.faq_reminder_body,
    feedbacks_lede: initialSettings.feedbacks_lede,
    feedbacks_empty_text: initialSettings.feedbacks_empty_text,
    feedbacks_helper_text: initialSettings.feedbacks_helper_text,
    contact_title: initialSettings.contact_title,
    contact_body: initialSettings.contact_body,
    contact_wa_message: initialSettings.contact_wa_message,
    floating_wa_message: initialSettings.floating_wa_message,
  };
  const [savedSections, setSavedSections] = useState(initialSections);
  const [sections, setSections] = useState(initialSections);

  // FAQ state
  const [faqItems, setFaqItems] = useState<FaqItem[]>(initialFaqItems);
  const [faqDraft, setFaqDraft] = useState<FaqEditDraft | null>(null);
  const [faqPreviewOpen, setFaqPreviewOpen] = useState(false);
  const [faqDeleteTarget, setFaqDeleteTarget] = useState<FaqItem | null>(null);
  const faqAnswerRef = useRef<HTMLTextAreaElement>(null);

  function insertFaqFormatting(kind: "bold" | "heading" | "list") {
    if (!faqDraft) return;
    const textarea = faqAnswerRef.current;
    const value = faqDraft.answer;
    const start = textarea?.selectionStart ?? value.length;
    const end = textarea?.selectionEnd ?? value.length;
    const selected = value.slice(start, end);

    let replacement = "";
    let nextSelectionStart = start;
    let nextSelectionEnd = start;

    if (kind === "bold") {
      const inner = selected || "texto em destaque";
      replacement = `**${inner}**`;
      nextSelectionStart = start + 2;
      nextSelectionEnd = start + 2 + inner.length;
    } else if (kind === "heading") {
      const prefix = start > 0 && value[start - 1] !== "\n" ? "\n\n" : "";
      const inner = selected || "Subtítulo";
      replacement = `${prefix}### ${inner}\n`;
      nextSelectionStart = start + prefix.length + 4;
      nextSelectionEnd = nextSelectionStart + inner.length;
    } else {
      const prefix = start > 0 && value[start - 1] !== "\n" ? "\n" : "";
      if (selected) {
        const lines = selected
          .split("\n")
          .map((line) => (line.trim().startsWith("- ") ? line : `- ${line.trim()}`))
          .join("\n");
        replacement = `${prefix}${lines}`;
        nextSelectionStart = start + prefix.length;
        nextSelectionEnd = nextSelectionStart + lines.length;
      } else {
        const inner = "Item da lista";
        replacement = `${prefix}- ${inner}`;
        nextSelectionStart = start + prefix.length + 2;
        nextSelectionEnd = nextSelectionStart + inner.length;
      }
    }

    const nextAnswer =
      value.slice(0, start) + replacement + value.slice(end);
    setFaqDraft({ ...faqDraft, answer: nextAnswer });

    requestAnimationFrame(() => {
      if (!faqAnswerRef.current) return;
      faqAnswerRef.current.focus();
      faqAnswerRef.current.setSelectionRange(
        nextSelectionStart,
        nextSelectionEnd,
      );
    });
  }

  // Restore any session drafts on mount
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const c = readSessionDraft<ContactsDraft>("textos:contatos");
      if (c) setContacts(c);
      const h = readSessionDraft<HeroDraft>("textos:hero");
      if (h) setHero(h);
      const a = readSessionDraft<AboutDraft>("textos:sobre");
      if (a) setAbout(a);
      const s = readSessionDraft<SectionsDraft>("textos:secoes");
      if (s) setSections(s);
      const f = readSessionDraft<FaqEditDraft>("textos:faq");
      if (f) setFaqDraft(f);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const contactsDirty = JSON.stringify(contacts) !== JSON.stringify(savedContacts);
  const heroDirty = JSON.stringify(hero) !== JSON.stringify(savedHero);
  const aboutDirty = JSON.stringify(about) !== JSON.stringify(savedAbout);
  const sectionsDirty = JSON.stringify(sections) !== JSON.stringify(savedSections);
  const faqDirty = Boolean(faqDraft);

  const anyDirty =
    contactsDirty || heroDirty || aboutDirty || sectionsDirty || faqDirty;
  useBeforeUnloadGuard(anyDirty);

  useEffect(() => {
    if (contactsDirty) writeSessionDraft("textos:contatos", contacts);
    else clearSessionDraft("textos:contatos");
  }, [contactsDirty, contacts]);

  useEffect(() => {
    if (heroDirty) writeSessionDraft("textos:hero", hero);
    else clearSessionDraft("textos:hero");
  }, [heroDirty, hero]);

  useEffect(() => {
    if (aboutDirty) writeSessionDraft("textos:sobre", about);
    else clearSessionDraft("textos:sobre");
  }, [aboutDirty, about]);

  useEffect(() => {
    if (sectionsDirty) writeSessionDraft("textos:secoes", sections);
    else clearSessionDraft("textos:secoes");
  }, [sectionsDirty, sections]);

  useEffect(() => {
    if (faqDraft) writeSessionDraft("textos:faq", faqDraft);
    else clearSessionDraft("textos:faq");
  }, [faqDraft]);

  // Live previews for Contacts
  const waPreview = normalizeWhatsApp(contacts.whatsapp_raw);
  const igProPreview = normalizeInstagram(contacts.instagram_pro_raw);
  const igPersPreview = normalizeInstagram(contacts.instagram_personal_raw);

  function handleSaveContacts(event?: FormEvent) {
    event?.preventDefault();
    if (isPending) return;

    const errs: Record<string, string> = {};
    if (!waPreview.ok) errs.whatsapp_raw = waPreview.error;
    if (!igProPreview.ok) errs.instagram_pro_raw = igProPreview.error;
    if (!igPersPreview.ok) errs.instagram_personal_raw = igPersPreview.error;

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setStatus({ type: "error", text: Object.values(errs)[0] });
      focusFieldById(`st-${Object.keys(errs)[0]}`);
      return;
    }

    setFieldErrors({});
    setStatus({ type: "saving", text: "Salvando contatos e redes..." });

    startTransition(async () => {
      const result = await saveContactsSettingsAction({
        ...contacts,
        expected_updated_at: settingsUpdatedAt,
      });

      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
        } else {
          if (result.field) {
            setFieldErrors({ [result.field]: result.error });
            focusFieldById(`st-${result.field}`);
          }
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      const d = result.data!;
      setSettingsUpdatedAt(d.updated_at);
      const normalizedDraft: ContactsDraft = {
        brand_name: contacts.brand_name.trim(),
        brand_subtitle: contacts.brand_subtitle.trim(),
        whatsapp_raw: stripCountry55(d.whatsapp_display, d.whatsapp_wa_me),
        instagram_pro_raw: stripLeadingAt(d.instagram_pro_handle),
        instagram_personal_raw: stripLeadingAt(d.instagram_personal_handle),
      };
      setContacts(normalizedDraft);
      setSavedContacts(normalizedDraft);
      clearSessionDraft("textos:contatos");
      setStatus({
        type: "success",
        text: result.message || "Contatos salvos e publicados.",
      });
      router.refresh();
    });
  }

  function handleSaveHero(event?: FormEvent) {
    event?.preventDefault();
    if (isPending) return;
    setFieldErrors({});
    setStatus({ type: "saving", text: "Salvando boas-vindas..." });

    startTransition(async () => {
      const result = await saveHeroSettingsAction({
        ...hero,
        expected_updated_at: settingsUpdatedAt,
      });
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
        } else {
          if (result.field) {
            setFieldErrors({ [result.field]: result.error });
            focusFieldById(`st-${result.field}`);
          }
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      setSettingsUpdatedAt(result.data!.updated_at);
      setSavedHero(hero);
      clearSessionDraft("textos:hero");
      setStatus({
        type: "success",
        text: result.message || "Boas-vindas salvas.",
      });
      router.refresh();
    });
  }

  function handleSaveAbout(event?: FormEvent) {
    event?.preventDefault();
    if (isPending) return;
    setFieldErrors({});
    setStatus({ type: "saving", text: "Salvando seção Sobre..." });

    const formattedBlocks = about.about_blocks.map((block) => ({
      heading: block.heading.trim(),
      paragraphs: block.body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    }));

    startTransition(async () => {
      const result = await saveAboutSettingsAction({
        about_title: about.about_title,
        about_blocks: formattedBlocks,
        expected_updated_at: settingsUpdatedAt,
      });
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      setSettingsUpdatedAt(result.data!.updated_at);
      setSavedAbout(about);
      clearSessionDraft("textos:sobre");
      setStatus({
        type: "success",
        text: result.message || "Seção Sobre salva.",
      });
      router.refresh();
    });
  }

  function handleSaveSections(event?: FormEvent) {
    event?.preventDefault();
    if (isPending) return;
    setFieldErrors({});
    setStatus({ type: "saving", text: "Salvando textos das seções..." });

    startTransition(async () => {
      const result = await saveSectionsSettingsAction({
        ...sections,
        expected_updated_at: settingsUpdatedAt,
      });
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      setSettingsUpdatedAt(result.data!.updated_at);
      setSavedSections(sections);
      clearSessionDraft("textos:secoes");
      setStatus({
        type: "success",
        text: result.message || "Textos das seções salvos.",
      });
      router.refresh();
    });
  }

  function handleSaveFaq(event?: FormEvent) {
    event?.preventDefault();
    if (!faqDraft || isPending) return;

    setStatus({ type: "saving", text: "Salvando pergunta frequente..." });
    startTransition(async () => {
      const result = await saveFaqItemAction(faqDraft);
      if (!result.ok) {
        if (result.code === "SESSION_EXPIRED") {
          setStatus({ type: "session_expired", text: result.error });
        } else if (result.code === "CONFLICT") {
          setStatus({ type: "conflict", text: result.error });
        } else {
          setStatus({ type: "error", text: result.error });
        }
        return;
      }

      const saved = result.data!;
      setFaqItems((prev) => {
        const exists = prev.some((f) => f.id === saved.id);
        const next = exists
          ? prev.map((f) => (f.id === saved.id ? saved : f))
          : [...prev, saved];
        return [...next].sort((a, b) => a.sort_order - b.sort_order);
      });
      setFaqDraft(null);
      setFaqPreviewOpen(false);
      clearSessionDraft("textos:faq");
      setStatus({
        type: "success",
        text: result.message || "Pergunta salva.",
      });
      router.refresh();
    });
  }

  function handleMoveFaq(index: number, direction: -1 | 1) {
    if (isPending) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= faqItems.length) return;

    const reordered = [...faqItems];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    const orderedIds = reordered.map((f) => f.id);

    setFaqItems(reordered.map((f, i) => ({ ...f, sort_order: i + 1 })));
    setStatus({ type: "saving", text: "Salvando nova ordem do FAQ..." });
    startTransition(async () => {
      const result = await reorderFaqItemsAction(orderedIds);
      if (!result.ok) {
        setStatus(
          result.code === "SESSION_EXPIRED"
            ? { type: "session_expired", text: result.error }
            : { type: "error", text: result.error },
        );
        router.refresh();
        return;
      }
      setStatus({ type: "success", text: "Ordem das perguntas atualizada." });
      router.refresh();
    });
  }

  function handleConfirmDeleteFaq() {
    if (!faqDeleteTarget || isPending) return;
    const target = faqDeleteTarget;
    setStatus({ type: "saving", text: "Excluindo pergunta..." });
    startTransition(async () => {
      const result = await deleteFaqItemAction(target.id);
      if (!result.ok) {
        setStatus(
          result.code === "SESSION_EXPIRED"
            ? { type: "session_expired", text: result.error }
            : { type: "error", text: result.error },
        );
        setFaqDeleteTarget(null);
        return;
      }
      setFaqItems((prev) =>
        prev
          .filter((f) => f.id !== target.id)
          .map((f, idx) => ({ ...f, sort_order: idx + 1 })),
      );
      if (faqDraft?.id === target.id) setFaqDraft(null);
      setFaqDeleteTarget(null);
      setStatus({ type: "success", text: "Pergunta excluída com sucesso." });
      router.refresh();
    });
  }

  const tabs: Array<{ id: GroupTab; label: string; dirty: boolean }> = [
    { id: "contatos", label: "Contatos", dirty: contactsDirty },
    { id: "hero", label: "Boas-vindas", dirty: heroDirty },
    { id: "sobre", label: "Sobre", dirty: aboutDirty },
    { id: "faq", label: "Dúvidas (FAQ)", dirty: faqDirty },
    { id: "secoes", label: "Seções", dirty: sectionsDirty },
  ];

  const activeDirty =
    (activeTab === "contatos" && contactsDirty) ||
    (activeTab === "hero" && heroDirty) ||
    (activeTab === "sobre" && aboutDirty) ||
    (activeTab === "secoes" && sectionsDirty) ||
    (activeTab === "faq" && faqDirty);

  function saveCurrentTab() {
    if (activeTab === "contatos") handleSaveContacts();
    else if (activeTab === "hero") handleSaveHero();
    else if (activeTab === "sobre") handleSaveAbout();
    else if (activeTab === "secoes") handleSaveSections();
    else if (activeTab === "faq") handleSaveFaq();
  }

  function discardCurrentTab() {
    setFieldErrors({});
    if (activeTab === "contatos") {
      setContacts(savedContacts);
      clearSessionDraft("textos:contatos");
    } else if (activeTab === "hero") {
      setHero(savedHero);
      clearSessionDraft("textos:hero");
    } else if (activeTab === "sobre") {
      setAbout(savedAbout);
      clearSessionDraft("textos:sobre");
    } else if (activeTab === "secoes") {
      setSections(savedSections);
      clearSessionDraft("textos:secoes");
    } else if (activeTab === "faq") {
      setFaqDraft(null);
      clearSessionDraft("textos:faq");
    }
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Configurações editoriais"
        title="Textos e Contatos"
        description="Cada bloco salva de forma independente. Digite apenas o @ do Instagram ou o número com DDD do WhatsApp — o sistema formata e monta os links sozinho."
      />

      <StatusBanner
        status={status}
        onDismiss={() => setStatus({ type: "idle" })}
      />

      {/* Group Tabs (wrap cleanly on 360px with zero overflow) */}
      <div
        role="tablist"
        aria-label="Seções de textos"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setFieldErrors({});
              }}
              className={`relative min-h-11 flex-1 cursor-pointer touch-manipulation rounded-[6px] border px-3 py-2 font-label text-xs font-semibold tracking-[0.11em] uppercase transition-colors sm:flex-initial sm:px-4 ${
                active
                  ? "border-[#b39de6] bg-[#211833] text-[#f1eef6]"
                  : "border-[rgba(215,211,222,0.24)] bg-[#111016] text-[#c6c1ce] hover:border-[#b39de6]/60"
              }`}
            >
              <span>{tab.label}</span>
              {tab.dirty && (
                <span
                  aria-label="Alterações não salvas"
                  className="ml-1.5 inline-block h-2 w-2 rounded-full bg-[#b39de6] align-middle"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CONTATOS & REDES (1 input WhatsApp +55, 1 input Instagram @) */}
      {activeTab === "contatos" && (
        <form
          onSubmit={handleSaveContacts}
          className="space-y-5 rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 sm:p-7"
          noValidate
        >
          <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
            Identidade, WhatsApp e Instagram
          </h2>

          <div className="admin-desktop-mode-stack grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="st-brand_name" className={ADMIN_LABEL_CLASS}>
                Nome da marca *
              </label>
              <input
                id="st-brand_name"
                type="text"
                value={contacts.brand_name}
                onChange={(e) =>
                  setContacts({ ...contacts, brand_name: e.target.value })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
              <FieldError message={fieldErrors.brand_name} />
            </div>

            <div>
              <label htmlFor="st-brand_subtitle" className={ADMIN_LABEL_CLASS}>
                Subtítulo *
              </label>
              <input
                id="st-brand_subtitle"
                type="text"
                value={contacts.brand_subtitle}
                onChange={(e) =>
                  setContacts({ ...contacts, brand_subtitle: e.target.value })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
              <FieldError message={fieldErrors.brand_subtitle} />
            </div>
          </div>

          {/* WhatsApp single input with fixed +55 prefix + live preview + test button */}
          <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#0c0b10] p-4">
            <label htmlFor="st-whatsapp_raw" className={ADMIN_LABEL_CLASS}>
              WhatsApp de atendimento *
            </label>
            <p className="mt-1 text-sm text-[#c6c1ce]">
              Digite com DDD (pode colar formatado, sem o 9 ou até o link da
              conversa).
            </p>
            <div className="relative mt-2.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-label text-sm font-semibold text-[#b39de6]"
              >
                +55
              </span>
              <input
                id="st-whatsapp_raw"
                type="tel"
                inputMode="tel"
                value={contacts.whatsapp_raw}
                onChange={(e) =>
                  setContacts({
                    ...contacts,
                    whatsapp_raw: formatBrazilianPhoneMask(e.target.value),
                  })
                }
                placeholder="(53) 98121-0783"
                className={`${ADMIN_INPUT_CLASS} pl-14`}
              />
            </div>

            {fieldErrors.whatsapp_raw ? (
              <FieldError message={fieldErrors.whatsapp_raw} />
            ) : waPreview.ok ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[rgba(215,211,222,0.16)] bg-[#111016] px-3.5 py-2.5 text-sm">
                <div className="min-w-0">
                  <p className="text-[#f1eef6]">
                    Prévia: <strong>{waPreview.display}</strong>
                  </p>
                  {waPreview.addedNine && (
                    <p className="text-xs text-[#b39de6]">
                      ✦ Adicionamos o dígito 9 automaticamente para celular.
                    </p>
                  )}
                  {waPreview.isLandline && (
                    <p className="text-xs text-[#c6c1ce]">
                      Formatado como telefone fixo.
                    </p>
                  )}
                </div>
                <a
                  href={buildWhatsAppUrl("Oi! Testando o link do site.", waPreview.waMe)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.12em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#b39de6]" />
                  <span>Testar</span>
                </a>
              </div>
            ) : (
              <FieldError message={waPreview.error} />
            )}
          </div>

          {/* Instagram Pro single input with fixed @ prefix + preview + open profile */}
          <div className="admin-desktop-mode-stack grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#0c0b10] p-4">
              <label
                htmlFor="st-instagram_pro_raw"
                className={ADMIN_LABEL_CLASS}
              >
                Instagram profissional *
              </label>
              <p className="mt-1 text-sm text-[#c6c1ce]">
                Digite só o usuário ou cole o link do perfil.
              </p>
              <div className="relative mt-2.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-label text-base font-semibold text-[#b39de6]"
                >
                  @
                </span>
                <input
                  id="st-instagram_pro_raw"
                  type="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  value={contacts.instagram_pro_raw}
                  onChange={(e) =>
                    setContacts({
                      ...contacts,
                      instagram_pro_raw: sanitizeInstagramInput(e.target.value),
                    })
                  }
                  placeholder="maryanacartomancia"
                  className={`${ADMIN_INPUT_CLASS} pl-9`}
                />
              </div>
              {fieldErrors.instagram_pro_raw ? (
                <FieldError message={fieldErrors.instagram_pro_raw} />
              ) : igProPreview.ok ? (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-[6px] border border-[rgba(215,211,222,0.16)] bg-[#111016] px-3 py-2 text-sm">
                  <span className="truncate font-medium text-[#f1eef6]">
                    {igProPreview.handle}
                  </span>
                  <a
                    href={igProPreview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-[6px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] px-2.5 py-1 font-label text-[11px] font-semibold tracking-[0.1em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>Abrir</span>
                  </a>
                </div>
              ) : (
                <FieldError message={igProPreview.error} />
              )}
            </div>

            <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#0c0b10] p-4">
              <label
                htmlFor="st-instagram_personal_raw"
                className={ADMIN_LABEL_CLASS}
              >
                Instagram pessoal *
              </label>
              <p className="mt-1 text-sm text-[#c6c1ce]">
                Digite só o usuário ou cole o link do perfil.
              </p>
              <div className="relative mt-2.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-label text-base font-semibold text-[#b39de6]"
                >
                  @
                </span>
                <input
                  id="st-instagram_personal_raw"
                  type="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  value={contacts.instagram_personal_raw}
                  onChange={(e) =>
                    setContacts({
                      ...contacts,
                      instagram_personal_raw: sanitizeInstagramInput(
                        e.target.value,
                      ),
                    })
                  }
                  placeholder="maryanacenteno"
                  className={`${ADMIN_INPUT_CLASS} pl-9`}
                />
              </div>
              {fieldErrors.instagram_personal_raw ? (
                <FieldError message={fieldErrors.instagram_personal_raw} />
              ) : igPersPreview.ok ? (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-[6px] border border-[rgba(215,211,222,0.16)] bg-[#111016] px-3 py-2 text-sm">
                  <span className="truncate font-medium text-[#f1eef6]">
                    {igPersPreview.handle}
                  </span>
                  <a
                    href={igPersPreview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-[6px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] px-2.5 py-1 font-label text-[11px] font-semibold tracking-[0.1em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>Abrir</span>
                  </a>
                </div>
              ) : (
                <FieldError message={igPersPreview.error} />
              )}
            </div>
          </div>

          <div className="rounded-[6px] border border-[rgba(215,211,222,0.18)] bg-[#0c0b10] p-4">
            <p className="flex items-center gap-2 font-label text-xs font-semibold tracking-[0.14em] text-[#b39de6] uppercase">
              <Lock className="h-3.5 w-3.5" />
              <span>Retrato do topo (protegido)</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#c6c1ce]">
              A foto oficial do topo permanece protegida contra links quebrados.
            </p>
          </div>

          <div className="flex justify-end border-t border-[rgba(215,211,222,0.16)] pt-4">
            <button
              type="submit"
              disabled={isPending}
              className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 text-[#b39de6]" />
                  <span>Salvar contatos</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: BOAS-VINDAS (HERO) */}
      {activeTab === "hero" && (
        <form
          onSubmit={handleSaveHero}
          className="space-y-5 rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 sm:p-7"
          noValidate
        >
          <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
            Boas-vindas no topo do site
          </h2>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="st-hero_intro" className={ADMIN_LABEL_CLASS}>
                Texto de boas-vindas (separe parágrafos com linha em branco) *
              </label>
              <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                {hero.hero_intro.length}/5000
              </span>
            </div>
            <textarea
              id="st-hero_intro"
              rows={9}
              maxLength={5000}
              value={hero.hero_intro}
              onChange={(e) => setHero({ ...hero, hero_intro: e.target.value })}
              className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
            />
            <FieldError message={fieldErrors.hero_intro} />
          </div>

          <div className="admin-desktop-mode-stack grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="st-hero_cta_primary" className={ADMIN_LABEL_CLASS}>
                Botão principal *
              </label>
              <input
                id="st-hero_cta_primary"
                type="text"
                value={hero.hero_cta_primary}
                onChange={(e) =>
                  setHero({ ...hero, hero_cta_primary: e.target.value })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>

            <div>
              <label
                htmlFor="st-hero_cta_secondary"
                className={ADMIN_LABEL_CLASS}
              >
                Botão secundário (WhatsApp) *
              </label>
              <input
                id="st-hero_cta_secondary"
                type="text"
                value={hero.hero_cta_secondary}
                onChange={(e) =>
                  setHero({ ...hero, hero_cta_secondary: e.target.value })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="st-hero_wa_message" className={ADMIN_LABEL_CLASS}>
              Mensagem automática do botão WhatsApp do topo
            </label>
            <textarea
              id="st-hero_wa_message"
              rows={2}
              value={hero.hero_wa_message}
              onChange={(e) =>
                setHero({ ...hero, hero_wa_message: e.target.value })
              }
              className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
            />
          </div>

          <div className="flex justify-end border-t border-[rgba(215,211,222,0.16)] pt-4">
            <button
              type="submit"
              disabled={isPending}
              className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 text-[#b39de6]" />
                  <span>Salvar boas-vindas</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: SOBRE (Structured blocks, NEVER JSON) */}
      {activeTab === "sobre" && (
        <form
          onSubmit={handleSaveAbout}
          className="space-y-5 rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 sm:p-7"
          noValidate
        >
          <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
            Capítulo I — Sobre o seu trabalho
          </h2>

          <div>
            <label htmlFor="st-about_title" className={ADMIN_LABEL_CLASS}>
              Título principal *
            </label>
            <input
              id="st-about_title"
              type="text"
              value={about.about_title}
              onChange={(e) =>
                setAbout({ ...about, about_title: e.target.value })
              }
              className={`${ADMIN_INPUT_CLASS} mt-2`}
            />
          </div>

          <div className="space-y-5">
            {about.about_blocks.map((block, index) => (
              <div
                key={index}
                className="rounded-[6px] border border-[rgba(215,211,222,0.2)] bg-[#0c0b10] p-4 sm:p-5"
              >
                <p className="mb-3 font-label text-xs font-semibold tracking-[0.16em] text-[#b39de6] uppercase">
                  Bloco {index + 1}
                </p>

                <div>
                  <label
                    htmlFor={`about-h-${index}`}
                    className={ADMIN_LABEL_CLASS}
                  >
                    Subtítulo *
                  </label>
                  <input
                    id={`about-h-${index}`}
                    type="text"
                    value={block.heading}
                    onChange={(e) =>
                      setAbout({
                        ...about,
                        about_blocks: about.about_blocks.map((b, i) =>
                          i === index ? { ...b, heading: e.target.value } : b,
                        ),
                      })
                    }
                    className={`${ADMIN_INPUT_CLASS} mt-2`}
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor={`about-p-${index}`}
                      className={ADMIN_LABEL_CLASS}
                    >
                      Parágrafos (separe com linha em branco) *
                    </label>
                    <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                      {block.body.length}/5000
                    </span>
                  </div>
                  <textarea
                    id={`about-p-${index}`}
                    rows={6}
                    maxLength={5000}
                    value={block.body}
                    onChange={(e) =>
                      setAbout({
                        ...about,
                        about_blocks: about.about_blocks.map((b, i) =>
                          i === index ? { ...b, body: e.target.value } : b,
                        ),
                      })
                    }
                    className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end border-t border-[rgba(215,211,222,0.16)] pt-4">
            <button
              type="submit"
              disabled={isPending}
              className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 text-[#b39de6]" />
                  <span>Salvar seção Sobre</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* TAB 4: FAQ WITH LIVE PREVIEW */}
      {activeTab === "faq" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
                Perguntas Frequentes
              </h2>
              <p className="text-sm text-[#c6c1ce]">
                {faqItems.filter((f) => f.is_active).length} visíveis de{" "}
                {faqItems.length} perguntas
              </p>
            </div>
            {!faqDraft && (
              <button
                type="button"
                onClick={() => {
                  setFaqPreviewOpen(false);
                  setFaqDraft({ question: "", answer: "", is_active: true });
                }}
                className={ADMIN_BTN_PRIMARY}
              >
                <Plus className="h-4 w-4 text-[#b39de6]" />
                <span>Nova pergunta</span>
              </button>
            )}
          </div>

          {faqDraft && (
            <form
              onSubmit={handleSaveFaq}
              className="space-y-4 rounded-[8px] border border-[#b39de6]/65 bg-[#111016] p-5 sm:p-6"
              noValidate
            >
              <div className="flex items-center justify-between gap-2 border-b border-[rgba(215,211,222,0.16)] pb-3">
                <h3 className="font-display text-lg text-[#f1eef6] uppercase">
                  {faqDraft.id ? "Editar pergunta" : "Nova pergunta"}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setFaqDraft(null);
                    setFaqPreviewOpen(false);
                  }}
                  aria-label="Fechar editor"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#f1eef6]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div>
                <label htmlFor="faq-q" className={ADMIN_LABEL_CLASS}>
                  Pergunta *
                </label>
                <input
                  id="faq-q"
                  type="text"
                  value={faqDraft.question}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, question: e.target.value })
                  }
                  placeholder="Ex: Como funciona uma consulta?"
                  className={`${ADMIN_INPUT_CLASS} mt-2`}
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <label htmlFor="faq-a" className={ADMIN_LABEL_CLASS}>
                      Resposta *
                    </label>
                    <span className="text-xs tabular-nums text-[#a7a1b3]">
                      {faqDraft.answer.length}/5000
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFaqPreviewOpen((prev) => !prev)}
                    className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.12em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>
                      {faqPreviewOpen ? "Ocultar prévia" : "Ver prévia formatada"}
                    </span>
                  </button>
                </div>

                {/* Friendly formatting buttons — no raw Markdown memorization needed */}
                <div
                  role="toolbar"
                  aria-label="Formatação da resposta"
                  className="mt-2.5 flex flex-wrap gap-2"
                >
                  <button
                    type="button"
                    onClick={() => insertFaqFormatting("bold")}
                    className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.1em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                  >
                    <Bold className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>Negrito</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFaqFormatting("heading")}
                    className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.1em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                  >
                    <Heading3 className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>Subtítulo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => insertFaqFormatting("list")}
                    className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.1em] text-[#e4e1ea] uppercase hover:border-[#b39de6]"
                  >
                    <List className="h-3.5 w-3.5 text-[#b39de6]" />
                    <span>Item de lista</span>
                  </button>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-[#c6c1ce]">
                  Selecione um trecho e toque em Negrito, Subtítulo ou Item de
                  lista — ou deixe uma linha em branco para separar parágrafos.
                  Toque em “Ver prévia formatada” para conferir como fica no
                  site.
                </p>
                <textarea
                  ref={faqAnswerRef}
                  id="faq-a"
                  rows={7}
                  maxLength={5000}
                  value={faqDraft.answer}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, answer: e.target.value })
                  }
                  className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
                />
              </div>

              {faqPreviewOpen && (
                <div className="rounded-[8px] border border-[#2a2630]/35 bg-[#f3efe7] p-5 text-[#26232b]">
                  <p className="mb-2 font-label text-xs font-bold tracking-[0.16em] text-[#4e3675] uppercase">
                    Prévia como aparece no site
                  </p>
                  <p className="mb-3 font-display text-xl text-[#16141a]">
                    {faqDraft.question || "Sua pergunta aparecerá aqui"}
                  </p>
                  <RichMarkdownText
                    content={faqDraft.answer || "Digite a resposta acima."}
                    tone="light"
                    justifyDesktop
                  />
                </div>
              )}

              <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-base text-[#f1eef6]">
                <input
                  type="checkbox"
                  checked={faqDraft.is_active}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, is_active: e.target.checked })
                  }
                  className="h-5 w-5 accent-[#b39de6]"
                />
                <span>Mostrar pergunta no site público</span>
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-[rgba(215,211,222,0.16)] pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setFaqDraft(null);
                    setFaqPreviewOpen(false);
                  }}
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
                      <span>Salvar pergunta</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {faqItems.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-[8px] border border-[rgba(215,211,222,0.24)] bg-[#111016] p-4.5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-label text-xs font-bold text-[#b39de6]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`rounded-[4px] px-2 py-0.5 font-label text-[11px] uppercase ${
                          item.is_active
                            ? "bg-emerald-950/60 text-emerald-200"
                            : "bg-zinc-800 text-zinc-300"
                        }`}
                      >
                        {item.is_active ? "Visível" : "Oculta"}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg text-[#f1eef6]">
                      {item.question}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isPending || idx === 0}
                      onClick={() => handleMoveFaq(idx, -1)}
                      aria-label={`Subir pergunta ${idx + 1}`}
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#e4e1ea] disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={isPending || idx === faqItems.length - 1}
                      onClick={() => handleMoveFaq(idx, 1)}
                      aria-label={`Descer pergunta ${idx + 1}`}
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#17151f] text-[#e4e1ea] disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        setFaqPreviewOpen(false);
                        setFaqDraft({
                          id: item.id,
                          question: item.question,
                          answer: item.answer,
                          is_active: item.is_active,
                          expected_updated_at: item.updated_at,
                        });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={ADMIN_BTN_PRIMARY}
                    >
                      <Pencil className="h-4 w-4 text-[#b39de6]" />
                      <span>Editar</span>
                    </button>
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => setFaqDeleteTarget(item)}
                      aria-label={`Excluir pergunta ${idx + 1}`}
                      className={ADMIN_BTN_DANGER}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: SEÇÕES & RODAPÉ */}
      {activeTab === "secoes" && (
        <form
          onSubmit={handleSaveSections}
          className="space-y-5 rounded-[8px] border border-[rgba(215,211,222,0.28)] bg-[#111016] p-5 sm:p-7"
          noValidate
        >
          <h2 className="font-display text-xl tracking-[0.06em] text-[#f1eef6] uppercase">
            Introduções, Lembrete e Contato
          </h2>

          <div>
            <label htmlFor="st-consultas_lede" className={ADMIN_LABEL_CLASS}>
              Introdução — Consultas e valores
            </label>
            <textarea
              id="st-consultas_lede"
              rows={3}
              value={sections.consultas_lede}
              onChange={(e) =>
                setSections({ ...sections, consultas_lede: e.target.value })
              }
              className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
            />
          </div>

          <div>
            <label htmlFor="st-metodos_lede" className={ADMIN_LABEL_CLASS}>
              Introdução — Métodos temáticos
            </label>
            <textarea
              id="st-metodos_lede"
              rows={3}
              value={sections.metodos_lede}
              onChange={(e) =>
                setSections({ ...sections, metodos_lede: e.target.value })
              }
              className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
            />
          </div>

          <div className="space-y-4 border-t border-[rgba(215,211,222,0.16)] pt-5">
            <div>
              <label
                htmlFor="st-faq_reminder_title"
                className={ADMIN_LABEL_CLASS}
              >
                Título do lembrete final (após as dúvidas)
              </label>
              <input
                id="st-faq_reminder_title"
                type="text"
                value={sections.faq_reminder_title}
                onChange={(e) =>
                  setSections({
                    ...sections,
                    faq_reminder_title: e.target.value,
                  })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="st-faq_reminder_body"
                  className={ADMIN_LABEL_CLASS}
                >
                  Texto do lembrete final
                </label>
                <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                  {sections.faq_reminder_body.length}/2500
                </span>
              </div>
              <textarea
                id="st-faq_reminder_body"
                rows={4}
                maxLength={2500}
                value={sections.faq_reminder_body}
                onChange={(e) =>
                  setSections({
                    ...sections,
                    faq_reminder_body: e.target.value,
                  })
                }
                className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
              />
            </div>
          </div>

          <div className="space-y-4 border-t border-[rgba(215,211,222,0.16)] pt-5">
            <div>
              <label htmlFor="st-feedbacks_lede" className={ADMIN_LABEL_CLASS}>
                Introdução — Feedbacks
              </label>
              <textarea
                id="st-feedbacks_lede"
                rows={2}
                value={sections.feedbacks_lede}
                onChange={(e) =>
                  setSections({ ...sections, feedbacks_lede: e.target.value })
                }
                className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
              />
            </div>

            <div>
              <label
                htmlFor="st-feedbacks_empty_text"
                className={ADMIN_LABEL_CLASS}
              >
                Texto quando ainda não houver feedbacks aprovados
              </label>
              <input
                id="st-feedbacks_empty_text"
                type="text"
                value={sections.feedbacks_empty_text}
                onChange={(e) =>
                  setSections({
                    ...sections,
                    feedbacks_empty_text: e.target.value,
                  })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>

            <div>
              <label
                htmlFor="st-feedbacks_helper_text"
                className={ADMIN_LABEL_CLASS}
              >
                Aviso abaixo do formulário de feedbacks
              </label>
              <textarea
                id="st-feedbacks_helper_text"
                rows={2}
                value={sections.feedbacks_helper_text}
                onChange={(e) =>
                  setSections({
                    ...sections,
                    feedbacks_helper_text: e.target.value,
                  })
                }
                className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
              />
            </div>
          </div>

          <div className="space-y-4 border-t border-[rgba(215,211,222,0.16)] pt-5">
            <div>
              <label htmlFor="st-contact_title" className={ADMIN_LABEL_CLASS}>
                Título — Antes de agendar *
              </label>
              <input
                id="st-contact_title"
                type="text"
                value={sections.contact_title}
                onChange={(e) =>
                  setSections({ ...sections, contact_title: e.target.value })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="st-contact_body" className={ADMIN_LABEL_CLASS}>
                  Texto — Antes de agendar
                </label>
                <span className="shrink-0 text-xs tabular-nums text-[#a7a1b3]">
                  {sections.contact_body.length}/1000
                </span>
              </div>
              <textarea
                id="st-contact_body"
                rows={3}
                maxLength={1000}
                value={sections.contact_body}
                onChange={(e) =>
                  setSections({ ...sections, contact_body: e.target.value })
                }
                className={`${ADMIN_TEXTAREA_CLASS} mt-2`}
              />
            </div>

            <div>
              <label
                htmlFor="st-contact_wa_message"
                className={ADMIN_LABEL_CLASS}
              >
                Mensagem WhatsApp — Seção de contato
              </label>
              <input
                id="st-contact_wa_message"
                type="text"
                value={sections.contact_wa_message}
                onChange={(e) =>
                  setSections({
                    ...sections,
                    contact_wa_message: e.target.value,
                  })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>

            <div>
              <label
                htmlFor="st-floating_wa_message"
                className={ADMIN_LABEL_CLASS}
              >
                Mensagem WhatsApp — Botão flutuante no celular
              </label>
              <input
                id="st-floating_wa_message"
                type="text"
                value={sections.floating_wa_message}
                onChange={(e) =>
                  setSections({
                    ...sections,
                    floating_wa_message: e.target.value,
                  })
                }
                className={`${ADMIN_INPUT_CLASS} mt-2`}
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-[rgba(215,211,222,0.16)] pt-4">
            <button
              type="submit"
              disabled={isPending}
              className={`${ADMIN_BTN_PRIMARY} w-full sm:w-auto`}
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                  <span>Salvando...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 text-[#b39de6]" />
                  <span>Salvar textos das seções</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      <UnsavedChangesBar
        dirty={activeDirty}
        saving={isPending}
        onSave={saveCurrentTab}
        onDiscard={discardCurrentTab}
      />

      <AdminConfirmDialog
        open={Boolean(faqDeleteTarget)}
        title="Excluir esta pergunta?"
        description={
          faqDeleteTarget
            ? `Tem certeza que deseja excluir “${faqDeleteTarget.question}” das dúvidas frequentes?`
            : ""
        }
        busy={isPending}
        onCancel={() => setFaqDeleteTarget(null)}
        onConfirm={handleConfirmDeleteFaq}
      />
    </div>
  );
}
