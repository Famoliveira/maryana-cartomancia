import { z } from "zod";
import { cleanText } from "@/lib/normalize";

export const loginSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
  password: z.string().min(1, "Informe sua senha."),
});

export const changePasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "A nova senha precisa ter pelo menos 8 caracteres.")
      .max(128, "Senha muito longa."),
    confirmPassword: z.string().min(1, "Confirme a nova senha."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "As senhas não conferem.",
    path: ["confirmPassword"],
  });

export function formatCentsForInput(priceCents: number): string {
  const safe = Number.isFinite(priceCents) ? Math.max(0, priceCents) : 0;
  return (safe / 100).toFixed(2).replace(".", ",");
}

const optionalInline = (max: number) =>
  z
    .string()
    .optional()
    .default("")
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= max, `Máximo de ${max} caracteres.`)
    .transform((v) => (v.length > 0 ? v : null));

const optionalMultiline = (max: number) =>
  z
    .string()
    .optional()
    .default("")
    .transform((v) => cleanText(v, { multiline: true }))
    .refine((v) => v.length <= max, `Máximo de ${max} caracteres.`)
    .transform((v) => (v.length > 0 ? v : null));

export const serviceSaveSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid("Seção inválida."),
  title: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "O título precisa ter pelo menos 2 caracteres.")
    .refine((v) => v.length <= 120, "O título pode ter no máximo 120 caracteres."),
  group_label: optionalInline(60),
  price_text: z.string().trim().min(1, "Informe o valor em reais."),
  price_note: optionalInline(120),
  duration_label: optionalInline(40),
  short_description: optionalMultiline(1000),
  full_description: optionalMultiline(5000),
  example_text: optionalMultiline(3000),
  positions_list: z
    .array(z.string().transform((v) => cleanText(v)))
    .transform((arr) => arr.filter(Boolean))
    .refine((arr) => arr.length <= 30, "Máximo de 30 pontos investigados.")
    .refine(
      (arr) => arr.every((item) => item.length <= 240),
      "Cada ponto investigado pode ter no máximo 240 caracteres.",
    ),
  note_text: optionalMultiline(1500),
  cta_label: optionalInline(60),
  use_custom_whatsapp: z.boolean().default(false),
  whatsapp_message: optionalInline(500),
  is_active: z.boolean(),
  expected_updated_at: z.string().optional(),
});

export const sealedCategorySaveSchema = z.object({
  id: z.string().uuid("Capítulo inválido."),
  name: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "O título precisa ter pelo menos 2 caracteres.")
    .refine((v) => v.length <= 80, "O título pode ter no máximo 80 caracteres."),
  coming_soon_note: optionalMultiline(400),
  status: z.enum(["coming_soon", "active", "hidden"]),
  expected_updated_at: z.string().optional(),
});

export const contactsSettingsSchema = z.object({
  brand_name: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "Informe o nome da marca.")
    .refine((v) => v.length <= 120, "Máximo de 120 caracteres."),
  brand_subtitle: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "Informe o subtítulo.")
    .refine((v) => v.length <= 120, "Máximo de 120 caracteres."),
  whatsapp_raw: z.string().trim().min(1, "Informe o número de WhatsApp."),
  instagram_pro_raw: z
    .string()
    .trim()
    .min(1, "Informe o Instagram profissional."),
  instagram_personal_raw: z
    .string()
    .trim()
    .min(1, "Informe o Instagram pessoal."),
  expected_updated_at: z.string().optional(),
});

export const heroSettingsSchema = z.object({
  hero_intro: z
    .string()
    .transform((v) => cleanText(v, { multiline: true }))
    .refine((v) => v.length >= 10, "Informe o texto de boas-vindas.")
    .refine((v) => v.length <= 5000, "Máximo de 5000 caracteres."),
  hero_cta_primary: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "Informe o texto do botão principal.")
    .refine((v) => v.length <= 80, "Máximo de 80 caracteres."),
  hero_cta_secondary: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "Informe o texto do botão secundário.")
    .refine((v) => v.length <= 80, "Máximo de 80 caracteres."),
  hero_wa_message: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 400, "Máximo de 400 caracteres."),
  expected_updated_at: z.string().optional(),
});

const aboutBlockSchema = z.object({
  heading: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 1, "Informe o subtítulo do bloco.")
    .refine((v) => v.length <= 140, "Subtítulo muito longo."),
  paragraphs: z
    .array(
      z
        .string()
        .transform((v) => cleanText(v))
        .refine((v) => v.length <= 2500, "Parágrafo muito longo."),
    )
    .transform((arr) => arr.filter(Boolean))
    .refine((arr) => arr.length >= 1, "Escreva ao menos um parágrafo neste bloco.")
    .refine((arr) => arr.length <= 10, "Máximo de 10 parágrafos por bloco."),
});

export const aboutSettingsSchema = z.object({
  about_title: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "Informe o título da seção Sobre.")
    .refine((v) => v.length <= 140, "Máximo de 140 caracteres."),
  about_blocks: z
    .array(aboutBlockSchema)
    .min(1, "Mantenha ao menos um bloco no Sobre.")
    .max(8, "Máximo de 8 blocos."),
  expected_updated_at: z.string().optional(),
});

export const sectionsSettingsSchema = z.object({
  consultas_lede: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 800, "Máximo de 800 caracteres."),
  metodos_lede: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 800, "Máximo de 800 caracteres."),
  faq_reminder_title: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 120, "Máximo de 120 caracteres."),
  faq_reminder_body: z
    .string()
    .transform((v) => cleanText(v, { multiline: true }))
    .refine((v) => v.length <= 2500, "Máximo de 2500 caracteres."),
  feedbacks_lede: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 600, "Máximo de 600 caracteres."),
  feedbacks_empty_text: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 200, "Máximo de 200 caracteres."),
  feedbacks_helper_text: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 500, "Máximo de 500 caracteres."),
  contact_title: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 2, "Informe o título do contato.")
    .refine((v) => v.length <= 120, "Máximo de 120 caracteres."),
  contact_body: z
    .string()
    .transform((v) => cleanText(v, { multiline: true }))
    .refine((v) => v.length <= 1000, "Máximo de 1000 caracteres."),
  contact_wa_message: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 400, "Máximo de 400 caracteres."),
  floating_wa_message: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length <= 400, "Máximo de 400 caracteres."),
  expected_updated_at: z.string().optional(),
});

export const faqItemSaveSchema = z.object({
  id: z.string().uuid().optional(),
  question: z
    .string()
    .transform((v) => cleanText(v))
    .refine((v) => v.length >= 4, "Escreva a pergunta completa.")
    .refine((v) => v.length <= 240, "Máximo de 240 caracteres na pergunta."),
  answer: z
    .string()
    .transform((v) => cleanText(v, { multiline: true }))
    .refine((v) => v.length >= 8, "Escreva a resposta completa.")
    .refine((v) => v.length <= 5000, "Máximo de 5000 caracteres na resposta."),
  is_active: z.boolean(),
  expected_updated_at: z.string().optional(),
});

export const feedbackModerationSchema = z.object({
  id: z.string().uuid("Feedback inválido."),
  status: z.enum(["pending", "approved", "rejected"]),
});

export const feedbackTagSchema = z.object({
  id: z.string().uuid("Feedback inválido."),
  service_tag: optionalInline(80),
});

export const uuidSchema = z.string().uuid("Identificador inválido.");
