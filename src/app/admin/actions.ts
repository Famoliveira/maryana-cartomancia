"use server";

import { redirect } from "next/navigation";
import { requireAdminAction } from "@/lib/admin/auth";
import { revalidatePublicAndAdmin } from "@/lib/admin/revalidate";
import {
  aboutSettingsSchema,
  changePasswordSchema,
  contactsSettingsSchema,
  faqItemSaveSchema,
  feedbackModerationSchema,
  feedbackTagSchema,
  heroSettingsSchema,
  loginSchema,
  sealedCategorySaveSchema,
  sectionsSettingsSchema,
  serviceSaveSchema,
  uuidSchema,
} from "@/lib/admin/schemas";
import {
  comparisonKey,
  normalizeInstagram,
  normalizeWhatsApp,
  parsePriceToCentsStrict,
} from "@/lib/normalize";
import { createClient } from "@/lib/supabase/server";

export type ActionErrorCode =
  | "SESSION_EXPIRED"
  | "FORBIDDEN"
  | "CONFLICT"
  | "DUPLICATE"
  | "VALIDATION"
  | "SERVER";

export type ActionResult<T = undefined> =
  | { ok: true; message?: string; data?: T }
  | {
      ok: false;
      error: string;
      code?: ActionErrorCode;
      field?: string;
      status?: number;
      forbidden?: boolean;
    };

const CONFLICT_MESSAGE =
  "Este conteúdo foi alterado em outra aba ou aparelho enquanto você editava. Recarregue a página antes de salvar para não perder nenhuma alteração.";

function mapAuthErrorToPt(message: string): string {
  const lower = message.toLowerCase();
  if (
    lower.includes("invalid login credentials") ||
    lower.includes("invalid credentials")
  ) {
    return "E-mail ou senha incorretos. Confira seus dados e tente novamente.";
  }
  if (lower.includes("email not confirmed")) {
    return "Este e-mail ainda não foi confirmado.";
  }
  if (lower.includes("too many requests") || lower.includes("rate limit")) {
    return "Muitas tentativas em sequência. Aguarde alguns instantes e tente de novo.";
  }
  if (lower.includes("same password") || lower.includes("different from the old")) {
    return "A nova senha precisa ser diferente da senha atual.";
  }
  if (lower.includes("password should be at least")) {
    return "A senha precisa ter pelo menos 8 caracteres.";
  }
  return "Não foi possível concluir agora. Tente novamente em instantes.";
}

export async function loginAdminAction(input: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Preencha e-mail e senha.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return {
      ok: false,
      code: "VALIDATION",
      error: mapAuthErrorToPt(error?.message ?? ""),
    };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (!adminRow) {
    return {
      ok: false,
      code: "FORBIDDEN",
      status: 403,
      forbidden: true,
      error:
        "Acesso negado. Esta conta não está autorizada como administradora do painel.",
    };
  }

  return { ok: true };
}

export async function logoutAdminAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function changePasswordAction(input: {
  newPassword: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = changePasswordSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Verifique a nova senha.",
    };
  }

  const { error } = await auth.supabase.auth.updateUser({
    password: parsed.data.newPassword,
  });

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: mapAuthErrorToPt(error.message),
    };
  }

  return {
    ok: true,
    message: "Senha atualizada com sucesso.",
  };
}

export async function saveServiceAction(rawInput: unknown): Promise<
  ActionResult<{
    id: string;
    title: string;
    price_cents: number;
    whatsapp_message: string | null;
    sort_order: number;
    updated_at: string;
  }>
> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = serviceSaveSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error:
        parsed.error.issues[0]?.message || "Verifique os campos preenchidos.",
    };
  }

  const priceRes = parsePriceToCentsStrict(parsed.data.price_text);
  if (!priceRes.ok) {
    return {
      ok: false,
      code: "VALIDATION",
      field: "price_text",
      error: priceRes.error,
    };
  }

  const {
    id,
    category_id,
    title,
    group_label,
    price_note,
    duration_label,
    short_description,
    full_description,
    example_text,
    positions_list,
    note_text,
    cta_label,
    use_custom_whatsapp,
    whatsapp_message,
    is_active,
    expected_updated_at,
  } = parsed.data;

  // Anti-duplicate title check inside same category (accent-insensitive)
  const { data: siblings } = await auth.supabase
    .from("services")
    .select("id, title, sort_order")
    .eq("category_id", category_id);

  const targetKey = comparisonKey(title);
  const duplicate = (siblings ?? []).find(
    (item) => item.id !== id && comparisonKey(item.title) === targetKey,
  );
  if (duplicate) {
    return {
      ok: false,
      code: "DUPLICATE",
      field: "title",
      error: `Já existe um item chamado “${duplicate.title}” nesta seção. Escolha um nome diferente.`,
    };
  }

  if (use_custom_whatsapp && !whatsapp_message) {
    return {
      ok: false,
      code: "VALIDATION",
      field: "whatsapp_message",
      error:
        "Digite a mensagem personalizada do WhatsApp ou volte para a mensagem automática.",
    };
  }

  // Automatic mode ALWAYS stores null so the public site builds fresh text with current price/title
  const finalWhatsappMessage = use_custom_whatsapp ? whatsapp_message : null;

  if (id) {
    let query = auth.supabase
      .from("services")
      .update({
        title,
        group_label,
        price_cents: priceRes.cents,
        price_note,
        duration_label,
        short_description,
        full_description,
        example_text,
        positions_list,
        note_text,
        cta_label,
        whatsapp_message: finalWhatsappMessage,
        is_active,
      })
      .eq("id", id);

    if (expected_updated_at) {
      query = query.eq("updated_at", expected_updated_at);
    }

    const { data: updatedRows, error } = await query.select(
      "id, title, price_cents, whatsapp_message, sort_order, updated_at",
    );

    if (error) {
      return {
        ok: false,
        code: "SERVER",
        error: "Não foi possível salvar este serviço. Tente novamente.",
      };
    }

    if (!updatedRows || updatedRows.length === 0) {
      return {
        ok: false,
        code: "CONFLICT",
        error: CONFLICT_MESSAGE,
      };
    }

    revalidatePublicAndAdmin();
    return {
      ok: true,
      data: updatedRows[0],
      message: "Alterações salvas e publicadas no site.",
    };
  }

  const maxSort = (siblings ?? []).reduce(
    (max, item) => Math.max(max, item.sort_order),
    0,
  );

  const { data: inserted, error } = await auth.supabase
    .from("services")
    .insert({
      category_id,
      title,
      group_label,
      price_cents: priceRes.cents,
      price_note,
      duration_label,
      short_description,
      full_description,
      example_text,
      positions_list,
      note_text,
      cta_label,
      whatsapp_message: finalWhatsappMessage,
      is_active,
      sort_order: maxSort + 1,
    })
    .select("id, title, price_cents, whatsapp_message, sort_order, updated_at")
    .single();

  if (error || !inserted) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível criar este serviço. Tente novamente.",
    };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: inserted,
    message: "Novo item adicionado ao catálogo e publicado no site.",
  };
}

export async function toggleServiceActiveAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult<{ updated_at: string }>> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const idCheck = uuidSchema.safeParse(id);
  if (!idCheck.success) {
    return { ok: false, code: "VALIDATION", error: "Serviço inválido." };
  }

  const { data, error } = await auth.supabase
    .from("services")
    .update({ is_active: Boolean(isActive) })
    .eq("id", idCheck.data)
    .select("updated_at")
    .single();

  if (error || !data) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível alterar a visibilidade agora.",
    };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: { updated_at: data.updated_at },
    message: isActive ? "Serviço visível no site." : "Serviço ocultado do site.",
  };
}

export async function reorderServicesAction(
  orderedIds: string[],
): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    return { ok: false, code: "VALIDATION", error: "Ordem inválida." };
  }

  for (const id of orderedIds) {
    if (!uuidSchema.safeParse(id).success) {
      return {
        ok: false,
        code: "VALIDATION",
        error: "Identificador de serviço inválido.",
      };
    }
  }

  for (let index = 0; index < orderedIds.length; index++) {
    const { error } = await auth.supabase
      .from("services")
      .update({ sort_order: index + 1 })
      .eq("id", orderedIds[index]);

    if (error) {
      return {
        ok: false,
        code: "SERVER",
        error: "Não foi possível salvar a nova ordem.",
      };
    }
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    message: "Ordem atualizada no site.",
  };
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const idCheck = uuidSchema.safeParse(id);
  if (!idCheck.success) {
    return { ok: false, code: "VALIDATION", error: "Serviço inválido." };
  }

  const { data: target } = await auth.supabase
    .from("services")
    .select("category_id")
    .eq("id", idCheck.data)
    .maybeSingle();

  const { error } = await auth.supabase
    .from("services")
    .delete()
    .eq("id", idCheck.data);

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível excluir este serviço.",
    };
  }

  // Compact remaining items in the same category back to 1..N
  if (target?.category_id) {
    const { data: remaining } = await auth.supabase
      .from("services")
      .select("id")
      .eq("category_id", target.category_id)
      .order("sort_order", { ascending: true });

    for (let i = 0; i < (remaining ?? []).length; i++) {
      await auth.supabase
        .from("services")
        .update({ sort_order: i + 1 })
        .eq("id", remaining![i].id);
    }
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    message: "Serviço excluído com sucesso.",
  };
}

export async function updateSealedCategoryAction(
  rawInput: unknown,
): Promise<ActionResult<{ updated_at: string }>> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = sealedCategorySaveSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error:
        parsed.error.issues[0]?.message ||
        "Verifique os dados da página selada.",
    };
  }

  const { id, name, coming_soon_note, status, expected_updated_at } =
    parsed.data;

  // Anti-duplicate check among categories
  const { data: existingCats } = await auth.supabase
    .from("service_categories")
    .select("id, name");
  const dup = (existingCats ?? []).find(
    (c) => c.id !== id && comparisonKey(c.name) === comparisonKey(name),
  );
  if (dup) {
    return {
      ok: false,
      code: "DUPLICATE",
      field: "name",
      error: `Já existe uma seção chamada “${dup.name}”.`,
    };
  }

  // Keep existing coming_soon_note intact when changing status to active/hidden
  const updatePayload: {
    name: string;
    status: "coming_soon" | "active" | "hidden";
    coming_soon_note?: string | null;
  } = { name, status };

  if (status === "coming_soon") {
    updatePayload.coming_soon_note = coming_soon_note;
  }

  let query = auth.supabase
    .from("service_categories")
    .update(updatePayload)
    .eq("id", id);

  if (expected_updated_at) {
    query = query.eq("updated_at", expected_updated_at);
  }

  const { data: rows, error } = await query.select("updated_at");

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível atualizar esta página.",
    };
  }

  if (!rows || rows.length === 0) {
    return { ok: false, code: "CONFLICT", error: CONFLICT_MESSAGE };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: { updated_at: rows[0].updated_at },
    message: `“${name}” atualizado no site.`,
  };
}

export async function reorderSealedCategoriesAction(
  orderedIds: string[],
): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    return { ok: false, code: "VALIDATION", error: "Ordem inválida." };
  }

  for (const id of orderedIds) {
    if (!uuidSchema.safeParse(id).success) {
      return { ok: false, code: "VALIDATION", error: "Identificador inválido." };
    }
  }

  // Sealed chapters start after consultas(1), jogo-anual(2), metodos(3)
  for (let index = 0; index < orderedIds.length; index++) {
    const { error } = await auth.supabase
      .from("service_categories")
      .update({ sort_order: index + 4 })
      .eq("id", orderedIds[index]);

    if (error) {
      return {
        ok: false,
        code: "SERVER",
        error: "Não foi possível atualizar a ordem das páginas.",
      };
    }
  }

  revalidatePublicAndAdmin();
  return { ok: true, message: "Ordem das páginas atualizada." };
}

export async function saveContactsSettingsAction(rawInput: unknown): Promise<
  ActionResult<{
    updated_at: string;
    whatsapp_display: string;
    whatsapp_wa_me: string;
    instagram_pro_handle: string;
    instagram_pro_url: string;
    instagram_personal_handle: string;
    instagram_personal_url: string;
  }>
> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = contactsSettingsSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Verifique os contatos.",
    };
  }

  const wa = normalizeWhatsApp(parsed.data.whatsapp_raw);
  if (!wa.ok) {
    return {
      ok: false,
      code: "VALIDATION",
      field: "whatsapp_raw",
      error: wa.error,
    };
  }

  const igPro = normalizeInstagram(parsed.data.instagram_pro_raw);
  if (!igPro.ok) {
    return {
      ok: false,
      code: "VALIDATION",
      field: "instagram_pro_raw",
      error: `Instagram profissional: ${igPro.error}`,
    };
  }

  const igPers = normalizeInstagram(parsed.data.instagram_personal_raw);
  if (!igPers.ok) {
    return {
      ok: false,
      code: "VALIDATION",
      field: "instagram_personal_raw",
      error: `Instagram pessoal: ${igPers.error}`,
    };
  }

  let query = auth.supabase
    .from("site_settings")
    .update({
      brand_name: parsed.data.brand_name,
      brand_subtitle: parsed.data.brand_subtitle,
      whatsapp_display: wa.display,
      whatsapp_wa_me: wa.waMe,
      instagram_pro_handle: igPro.handle,
      instagram_pro_url: igPro.url,
      instagram_personal_handle: igPers.handle,
      instagram_personal_url: igPers.url,
    })
    .eq("id", 1);

  if (parsed.data.expected_updated_at) {
    query = query.eq("updated_at", parsed.data.expected_updated_at);
  }

  const { data: rows, error } = await query.select("updated_at");
  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível salvar os contatos agora.",
    };
  }
  if (!rows || rows.length === 0) {
    return { ok: false, code: "CONFLICT", error: CONFLICT_MESSAGE };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: {
      updated_at: rows[0].updated_at,
      whatsapp_display: wa.display,
      whatsapp_wa_me: wa.waMe,
      instagram_pro_handle: igPro.handle,
      instagram_pro_url: igPro.url,
      instagram_personal_handle: igPers.handle,
      instagram_personal_url: igPers.url,
    },
    message: "Contatos e redes salvos e publicados no site.",
  };
}

export async function saveHeroSettingsAction(
  rawInput: unknown,
): Promise<ActionResult<{ updated_at: string }>> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = heroSettingsSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Verifique o texto de boas-vindas.",
    };
  }

  const { expected_updated_at, ...payload } = parsed.data;
  let query = auth.supabase.from("site_settings").update(payload).eq("id", 1);
  if (expected_updated_at) {
    query = query.eq("updated_at", expected_updated_at);
  }

  const { data: rows, error } = await query.select("updated_at");
  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível salvar as boas-vindas agora.",
    };
  }
  if (!rows || rows.length === 0) {
    return { ok: false, code: "CONFLICT", error: CONFLICT_MESSAGE };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: { updated_at: rows[0].updated_at },
    message: "Boas-vindas salvas e publicadas no site.",
  };
}

export async function saveAboutSettingsAction(
  rawInput: unknown,
): Promise<ActionResult<{ updated_at: string }>> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = aboutSettingsSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Revise os blocos do Sobre.",
    };
  }

  const { expected_updated_at, ...payload } = parsed.data;
  let query = auth.supabase.from("site_settings").update(payload).eq("id", 1);
  if (expected_updated_at) {
    query = query.eq("updated_at", expected_updated_at);
  }

  const { data: rows, error } = await query.select("updated_at");
  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível salvar a seção Sobre agora.",
    };
  }
  if (!rows || rows.length === 0) {
    return { ok: false, code: "CONFLICT", error: CONFLICT_MESSAGE };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: { updated_at: rows[0].updated_at },
    message: "Seção Sobre salva e publicada no site.",
  };
}

export async function saveSectionsSettingsAction(
  rawInput: unknown,
): Promise<ActionResult<{ updated_at: string }>> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = sectionsSettingsSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Revise os textos das seções.",
    };
  }

  const { expected_updated_at, ...payload } = parsed.data;
  let query = auth.supabase.from("site_settings").update(payload).eq("id", 1);
  if (expected_updated_at) {
    query = query.eq("updated_at", expected_updated_at);
  }

  const { data: rows, error } = await query.select("updated_at");
  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível salvar os textos das seções agora.",
    };
  }
  if (!rows || rows.length === 0) {
    return { ok: false, code: "CONFLICT", error: CONFLICT_MESSAGE };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: { updated_at: rows[0].updated_at },
    message: "Textos das seções salvos e publicados no site.",
  };
}

export async function saveFaqItemAction(rawInput: unknown): Promise<
  ActionResult<{
    id: string;
    question: string;
    answer: string;
    is_active: boolean;
    sort_order: number;
    updated_at: string;
  }>
> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = faqItemSaveSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      field: String(parsed.error.issues[0]?.path[0] ?? ""),
      error: parsed.error.issues[0]?.message || "Verifique a pergunta e a resposta.",
    };
  }

  const { id, question, answer, is_active, expected_updated_at } = parsed.data;

  const { data: allFaq } = await auth.supabase
    .from("faq_items")
    .select("id, question, sort_order");

  const dup = (allFaq ?? []).find(
    (item) =>
      item.id !== id && comparisonKey(item.question) === comparisonKey(question),
  );
  if (dup) {
    return {
      ok: false,
      code: "DUPLICATE",
      field: "question",
      error: "Já existe uma pergunta igual nas dúvidas frequentes.",
    };
  }

  if (id) {
    let query = auth.supabase
      .from("faq_items")
      .update({ question, answer, is_active })
      .eq("id", id);

    if (expected_updated_at) {
      query = query.eq("updated_at", expected_updated_at);
    }

    const { data: rows, error } = await query.select(
      "id, question, answer, is_active, sort_order, updated_at",
    );

    if (error) {
      return {
        ok: false,
        code: "SERVER",
        error: "Não foi possível salvar esta pergunta.",
      };
    }
    if (!rows || rows.length === 0) {
      return { ok: false, code: "CONFLICT", error: CONFLICT_MESSAGE };
    }

    revalidatePublicAndAdmin();
    return {
      ok: true,
      data: rows[0],
      message: "Pergunta atualizada no site.",
    };
  }

  const maxSort = (allFaq ?? []).reduce(
    (max, item) => Math.max(max, item.sort_order),
    0,
  );
  const { data: inserted, error } = await auth.supabase
    .from("faq_items")
    .insert({
      question,
      answer,
      is_active,
      sort_order: maxSort + 1,
    })
    .select("id, question, answer, is_active, sort_order, updated_at")
    .single();

  if (error || !inserted) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível adicionar esta pergunta.",
    };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: inserted,
    message: "Nova pergunta publicada nas dúvidas frequentes.",
  };
}

export async function reorderFaqItemsAction(
  orderedIds: string[],
): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    return { ok: false, code: "VALIDATION", error: "Ordem inválida." };
  }
  for (const id of orderedIds) {
    if (!uuidSchema.safeParse(id).success) {
      return { ok: false, code: "VALIDATION", error: "Identificador inválido." };
    }
  }

  for (let i = 0; i < orderedIds.length; i++) {
    const { error } = await auth.supabase
      .from("faq_items")
      .update({ sort_order: i + 1 })
      .eq("id", orderedIds[i]);
    if (error) {
      return {
        ok: false,
        code: "SERVER",
        error: "Não foi possível reordenar as perguntas.",
      };
    }
  }

  revalidatePublicAndAdmin();
  return { ok: true, message: "Ordem das perguntas atualizada." };
}

export async function deleteFaqItemAction(id: string): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const idCheck = uuidSchema.safeParse(id);
  if (!idCheck.success) {
    return { ok: false, code: "VALIDATION", error: "Pergunta inválida." };
  }

  const { error } = await auth.supabase
    .from("faq_items")
    .delete()
    .eq("id", idCheck.data);

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível excluir esta pergunta.",
    };
  }

  const { data: remaining } = await auth.supabase
    .from("faq_items")
    .select("id")
    .order("sort_order", { ascending: true });

  for (let i = 0; i < (remaining ?? []).length; i++) {
    await auth.supabase
      .from("faq_items")
      .update({ sort_order: i + 1 })
      .eq("id", remaining![i].id);
  }

  revalidatePublicAndAdmin();
  return { ok: true, message: "Pergunta excluída com sucesso." };
}

export async function moderateFeedbackAction(
  id: string,
  status: "pending" | "approved" | "rejected",
): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = feedbackModerationSchema.safeParse({ id, status });
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      error: "Dados de moderação inválidos.",
    };
  }

  const approvedAt =
    parsed.data.status === "approved" ? new Date().toISOString() : null;

  const { error } = await auth.supabase
    .from("feedbacks")
    .update({
      status: parsed.data.status,
      approved_at: approvedAt,
    })
    .eq("id", parsed.data.id);

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível atualizar o status do feedback.",
    };
  }

  revalidatePublicAndAdmin();
  const statusMsg =
    parsed.data.status === "approved"
      ? "Feedback aprovado e publicado anonimamente no site."
      : parsed.data.status === "rejected"
        ? "Feedback movido para rejeitados."
        : "Feedback movido para pendentes.";

  return { ok: true, message: statusMsg };
}

export async function updateFeedbackTagAction(
  id: string,
  serviceTag: string,
): Promise<ActionResult<{ service_tag: string | null }>> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = feedbackTagSchema.safeParse({ id, service_tag: serviceTag });
  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      error: "Etiqueta de consulta inválida.",
    };
  }

  const { error } = await auth.supabase
    .from("feedbacks")
    .update({ service_tag: parsed.data.service_tag })
    .eq("id", parsed.data.id);

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível atualizar a etiqueta do feedback.",
    };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    data: { service_tag: parsed.data.service_tag },
    message: parsed.data.service_tag
      ? `Etiqueta “${parsed.data.service_tag}” salva.`
      : "Etiqueta removida.",
  };
}

export async function deleteFeedbackAction(id: string): Promise<ActionResult> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const idCheck = uuidSchema.safeParse(id);
  if (!idCheck.success) {
    return { ok: false, code: "VALIDATION", error: "Feedback inválido." };
  }

  const { error } = await auth.supabase
    .from("feedbacks")
    .delete()
    .eq("id", idCheck.data);

  if (error) {
    return {
      ok: false,
      code: "SERVER",
      error: "Não foi possível excluir este feedback.",
    };
  }

  revalidatePublicAndAdmin();
  return {
    ok: true,
    message: "Feedback excluído permanentemente.",
  };
}
