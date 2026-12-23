export type NormalizeSuccess<T> = { ok: true } & T;
export type NormalizeFailure = { ok: false; error: string };
export type NormalizeResult<T> = NormalizeSuccess<T> | NormalizeFailure;

function formatBrlCents(priceCents: number): string {
  const safeCents = Number.isFinite(priceCents) ? Math.max(0, priceCents) : 0;
  const hasCents = Math.round(safeCents) % 100 !== 0;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(safeCents / 100);
}

const RESERVED_INSTAGRAM_SEGMENTS = new Set([
  "p",
  "reel",
  "reels",
  "stories",
  "explore",
  "accounts",
  "direct",
  "about",
  "developer",
  "legal",
  "privacy",
  "terms",
  "tv",
  "channel",
]);

/**
 * Cleans user text: trims outer spaces, collapses repeated inline spaces,
 * and optionally preserves clean paragraph breaks for multiline text.
 */
export function cleanText(
  raw: string | null | undefined,
  options: { multiline?: boolean } = {},
): string {
  if (!raw) return "";
  const unified = raw.replace(/\u00A0/g, " ").replace(/\r\n?/g, "\n");

  if (!options.multiline) {
    return unified.replace(/\s+/g, " ").trim();
  }

  return unified
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Accent-insensitive, case-insensitive, whitespace-normalized key for anti-duplicate checks.
 */
export function comparisonKey(raw: string | null | undefined): string {
  return cleanText(raw)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Server-safe URL slug generator (never shown to end user).
 */
export function slugify(raw: string): string {
  const base = cleanText(raw)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "item";
}

/**
 * Normalizes any Instagram input:
 * - "maryanacartomancia"
 * - "@maryanacartomancia" / "@@maryanacartomancia"
 * - "  @MaryanaCartomancia  "
 * - "https://www.instagram.com/maryanacartomancia/?igsh=xyz"
 * - "instagram.com/maryanacartomancia"
 */
export function normalizeInstagram(
  raw: string,
): NormalizeResult<{ username: string; handle: string; url: string }> {
  const trimmed = cleanText(raw);
  if (!trimmed) {
    return { ok: false, error: "Informe o usuário do Instagram." };
  }

  let candidate = trimmed;

  // Handle pasted full or partial URLs
  const looksLikeUrl =
    /^https?:\/\//i.test(candidate) ||
    /^(www\.)?(instagram\.com|instagr\.am)\//i.test(candidate) ||
    candidate.includes("instagram.com/") ||
    candidate.includes("instagr.am/");

  if (looksLikeUrl) {
    try {
      const withProtocol = /^https?:\/\//i.test(candidate)
        ? candidate
        : `https://${candidate.replace(/^\/+/, "")}`;
      const parsed = new URL(withProtocol);
      const host = parsed.hostname.toLowerCase();
      if (!host.endsWith("instagram.com") && !host.endsWith("instagr.am")) {
        return {
          ok: false,
          error: "Esse link não parece ser de um perfil do Instagram.",
        };
      }
      const segments = parsed.pathname
        .split("/")
        .map((s) => s.trim())
        .filter(Boolean);

      if (segments.length === 0) {
        return {
          ok: false,
          error: "O link colado não contém o nome de usuário do perfil.",
        };
      }

      const first = segments[0].toLowerCase();
      if (RESERVED_INSTAGRAM_SEGMENTS.has(first)) {
        return {
          ok: false,
          error:
            "Cole o link do perfil (não de um post ou reels) ou digite apenas o @.",
        };
      }
      candidate = segments[0];
    } catch {
      return {
        ok: false,
        error: "Link do Instagram inválido. Digite apenas o usuário (sem espaços).",
      };
    }
  }

  // Remove any leading @ characters and trailing slashes/query fragments
  candidate = candidate
    .replace(/^@+/, "")
    .replace(/[/?#].*$/, "")
    .trim()
    .toLowerCase();

  if (!candidate) {
    return { ok: false, error: "Informe o usuário do Instagram." };
  }
  if (candidate.length > 30) {
    return {
      ok: false,
      error: "O usuário do Instagram pode ter no máximo 30 caracteres.",
    };
  }
  if (/\s/.test(candidate)) {
    return {
      ok: false,
      error: "O usuário do Instagram não pode conter espaços.",
    };
  }
  if (!/^[a-z0-9._]+$/.test(candidate)) {
    return {
      ok: false,
      error:
        "Use apenas letras sem acento, números, ponto (.) e underline (_).",
    };
  }
  if (candidate.startsWith(".") || candidate.endsWith(".")) {
    return {
      ok: false,
      error: "O usuário do Instagram não pode começar nem terminar com ponto.",
    };
  }
  if (candidate.includes("..")) {
    return {
      ok: false,
      error: "O usuário do Instagram não pode ter dois pontos seguidos (..).",
    };
  }

  return {
    ok: true,
    username: candidate,
    handle: `@${candidate}`,
    url: `https://www.instagram.com/${candidate}/`,
  };
}

/**
 * Normalizes any Brazilian WhatsApp input:
 * - "+55 53 98121-0783", "(53) 8121-0783", "5381210783", "5553981210783"
 * - Pasted wa.me / api.whatsapp.com URLs
 * Automatically inserts the 9th digit for 10-digit Brazilian mobile numbers (starts with 6-9),
 * preserves 10-digit landlines (starts with 2-5), and validates DDD 11-99.
 */
export function normalizeWhatsApp(
  raw: string,
): NormalizeResult<{
  waMe: string;
  display: string;
  nationalInput: string;
  ddd: string;
  isLandline: boolean;
  addedNine: boolean;
}> {
  const trimmed = cleanText(raw);
  if (!trimmed) {
    return { ok: false, error: "Informe o número de WhatsApp com DDD." };
  }

  let digitsSource = trimmed;

  // Reject WhatsApp group invite links explicitly
  if (/chat\.whatsapp\.com/i.test(trimmed)) {
    return {
      ok: false,
      error:
        "Cole o número ou link direto de conversa (não link de grupo do WhatsApp).",
    };
  }

  // Extract phone from pasted wa.me or api.whatsapp.com URLs
  if (
    /wa\.me\//i.test(trimmed) ||
    /whatsapp\.com\//i.test(trimmed) ||
    /^https?:\/\//i.test(trimmed)
  ) {
    try {
      const withProtocol = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed.replace(/^\/+/, "")}`;
      const parsed = new URL(withProtocol);
      const host = parsed.hostname.toLowerCase();
      if (!host.endsWith("wa.me") && !host.endsWith("whatsapp.com")) {
        return {
          ok: false,
          error: "Esse link não parece ser um link de WhatsApp.",
        };
      }
      const phoneParam = parsed.searchParams.get("phone");
      if (phoneParam) {
        digitsSource = phoneParam;
      } else {
        const pathPart = parsed.pathname.replace(/^\/+/, "").split("/")[0] || "";
        digitsSource = pathPart;
      }
    } catch {
      return {
        ok: false,
        error: "Link do WhatsApp inválido. Digite DDD + número.",
      };
    }
  }

  let digits = digitsSource.replace(/\D/g, "");

  // Strip international prefix 00 if present
  if (digits.startsWith("0055")) {
    digits = digits.slice(2);
  }

  // Strip Brazilian country code 55 when provided with 10 or 11 national digits
  if (
    digits.startsWith("55") &&
    (digits.length === 12 || digits.length === 13)
  ) {
    digits = digits.slice(2);
  }

  // Strip trunk prefix 0 only when clearly a 3-digit trunk+DDD (e.g., 053981210783 or (053) 8121-0783),
  // NOT when the user typed an invalid 2-digit DDD like "05 98121-0783" or "(05) ...".
  const looksLikeTwoDigitZeroDdd = /^\(?0\d\)?[\s-]/.test(digitsSource.trim());
  if (
    digits.startsWith("0") &&
    !looksLikeTwoDigitZeroDdd &&
    (digits.length === 11 || digits.length === 12)
  ) {
    digits = digits.slice(1);
  }

  if (digits.length < 10) {
    return {
      ok: false,
      error:
        "Número muito curto. Digite o DDD e o número completo (ex: 53 98121-0783).",
    };
  }

  if (digits.length > 11) {
    return {
      ok: false,
      error:
        "Número com dígitos demais. Confira o DDD e o telefone (ex: 53 98121-0783).",
    };
  }

  const ddd = digits.slice(0, 2);
  const dddNum = Number.parseInt(ddd, 10);
  if (!Number.isFinite(dddNum) || dddNum < 11 || dddNum > 99) {
    return {
      ok: false,
      error: "DDD inválido. Use um DDD brasileiro entre 11 e 99.",
    };
  }

  const subscriber = digits.slice(2);

  if (digits.length === 11) {
    if (!subscriber.startsWith("9") || subscriber[1] === "0") {
      return {
        ok: false,
        error:
          "Número de celular com 11 dígitos precisa começar com 9 após o DDD.",
      };
    }
    const formattedSub = `${subscriber.slice(0, 5)}-${subscriber.slice(5)}`;
    return {
      ok: true,
      waMe: `55${ddd}${subscriber}`,
      display: `+55 ${ddd} ${formattedSub}`,
      nationalInput: `(${ddd}) ${formattedSub}`,
      ddd,
      isLandline: false,
      addedNine: false,
    };
  }

  // 10 digits: mobile missing the 9th digit (starts with 6-9) OR landline (starts with 2-5)
  const firstSub = subscriber[0];
  if (["6", "7", "8", "9"].includes(firstSub)) {
    const withNine = `9${subscriber}`;
    const formattedSub = `${withNine.slice(0, 5)}-${withNine.slice(5)}`;
    return {
      ok: true,
      waMe: `55${ddd}${withNine}`,
      display: `+55 ${ddd} ${formattedSub}`,
      nationalInput: `(${ddd}) ${formattedSub}`,
      ddd,
      isLandline: false,
      addedNine: true,
    };
  }

  if (["2", "3", "4", "5"].includes(firstSub)) {
    const formattedSub = `${subscriber.slice(0, 4)}-${subscriber.slice(4)}`;
    return {
      ok: true,
      waMe: `55${ddd}${subscriber}`,
      display: `+55 ${ddd} ${formattedSub}`,
      nationalInput: `(${ddd}) ${formattedSub}`,
      ddd,
      isLandline: true,
      addedNine: false,
    };
  }

  return {
    ok: false,
    error: "Número de telefone inválido. Confira os dígitos após o DDD.",
  };
}

const MAX_PRICE_CENTS = 5_000_000; // R$ 50.000,00 safety ceiling against typos

/**
 * Pure string-to-integer cents parser (ZERO float arithmetic).
 * Accepts: "35", "35,00", "35.00", "R$107", "R$ 107", "1.200,50", "1.200"
 * Rejects: empty, invalid chars, zero, negative, absurd values (> R$ 50.000).
 */
export function parsePriceToCentsStrict(
  raw: string,
): NormalizeResult<{ cents: number; formatted: string }> {
  const cleaned = cleanText(raw)
    .replace(/^r\$\s*/i, "")
    .replace(/\s+/g, "");

  if (!cleaned) {
    return { ok: false, error: "Informe o valor em reais (ex: 35 ou 35,00)." };
  }

  if (cleaned.startsWith("-")) {
    return { ok: false, error: "O valor não pode ser negativo." };
  }

  if (!/^[\d.,]+$/.test(cleaned)) {
    return {
      ok: false,
      error: "Use apenas números, vírgula ou ponto (ex: 35,00 ou 1.200,50).",
    };
  }

  let wholeStr = "";
  let fracStr = "00";

  if (/^\d+$/.test(cleaned)) {
    wholeStr = cleaned;
  } else if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(cleaned)) {
    // Brazilian thousands with optional comma decimals: 1.200,50 or 1.200
    const [intPart, decPart = ""] = cleaned.split(",");
    wholeStr = intPart.replace(/\./g, "");
    fracStr = decPart.padEnd(2, "0");
  } else if (/^\d+,\d{1,2}$/.test(cleaned)) {
    // Brazilian comma decimal: 35,00 or 35,5
    const [intPart, decPart] = cleaned.split(",");
    wholeStr = intPart;
    fracStr = decPart.padEnd(2, "0");
  } else if (/^\d+\.\d{1,2}$/.test(cleaned)) {
    // Dot decimal: 35.00 or 35.5
    const [intPart, decPart] = cleaned.split(".");
    wholeStr = intPart;
    fracStr = decPart.padEnd(2, "0");
  } else {
    return {
      ok: false,
      error: "Formato de preço inválido. Use exemplos como 35, 35,00 ou 1.200,50.",
    };
  }

  // Strip leading zeros safely before converting
  const normalizedWhole = wholeStr.replace(/^0+/, "") || "0";
  if (normalizedWhole.length > 7) {
    return {
      ok: false,
      error: "Valor muito alto. Confira se não digitou dígitos a mais.",
    };
  }

  const wholeInt = Number.parseInt(normalizedWhole, 10);
  const fracInt = Number.parseInt(fracStr, 10);
  const cents = wholeInt * 100 + fracInt;

  if (!Number.isSafeInteger(cents) || cents <= 0) {
    return {
      ok: false,
      error: "O valor precisa ser maior que zero (ex: 35,00).",
    };
  }

  if (cents > MAX_PRICE_CENTS) {
    return {
      ok: false,
      error: "Valor acima do limite permitido (R$ 50.000). Confira o preço.",
    };
  }

  return {
    ok: true,
    cents,
    formatted: formatBrlCents(cents),
  };
}

export type ServiceMessageKind =
  | "consulta"
  | "jogo-anual"
  | "metodo"
  | "servico";

/**
 * Generates an always up-to-date automatic WhatsApp scheduling message
 * using the current title, kind, optional duration and formatted price.
 */
export function buildAutomaticWhatsAppMessage(params: {
  title: string;
  kind?: ServiceMessageKind;
  priceCents: number;
  durationLabel?: string | null;
}): string {
  const title = cleanText(params.title) || "esta consulta";
  const duration = cleanText(params.durationLabel);
  const priceText = formatBrlCents(params.priceCents).replace(/\u00A0/g, " ");
  const kind = params.kind ?? "consulta";

  const durationSuffix = duration ? ` de ${duration}` : "";

  if (kind === "metodo") {
    return `Oi! Vim pelo site e quero agendar o método ${title}${durationSuffix} (${priceText}). Pode me passar os próximos passos?`;
  }

  if (kind === "jogo-anual") {
    return `Oi! Vim pelo site e quero agendar o ${title}${durationSuffix} (${priceText}). Pode me passar os próximos passos?`;
  }

  return `Oi! Vim pelo site e quero agendar ${title}${durationSuffix} (${priceText}). Pode me passar os próximos passos?`;
}

/**
 * Detects whether an existing stored whatsapp_message follows the automatic/seeded
 * template so editing price/title defaults cleanly to automatic mode instead of
 * trapping an old embedded price.
 */
export function isAutomaticOrSeededWhatsAppMessage(
  message: string | null | undefined,
): boolean {
  const trimmed = cleanText(message);
  if (!trimmed) return true;
  return (
    /^oi!\s*vim pelo site e quero agendar\b/i.test(trimmed) &&
    /pode me passar os próximos passos\??$/i.test(trimmed)
  );
}

/**
 * Resolves the final WhatsApp message for public links:
 * uses custom message if set, otherwise generates the fresh automatic message.
 */
export function resolveServiceWhatsAppMessage(params: {
  whatsappMessage?: string | null;
  title: string;
  kind?: ServiceMessageKind;
  priceCents: number;
  durationLabel?: string | null;
}): string {
  const custom = cleanText(params.whatsappMessage);
  if (custom) return custom;
  return buildAutomaticWhatsAppMessage({
    title: params.title,
    kind: params.kind,
    priceCents: params.priceCents,
    durationLabel: params.durationLabel,
  });
}

/**
 * Bank-style cents mask formatter:
 * - Converts integer cents (e.g. 1500 -> "15,00", 120050 -> "1.200,50", 5 -> "0,05")
 */
export function formatBankCentsMask(cents: number): string {
  const safe = Number.isFinite(cents)
    ? Math.max(0, Math.min(MAX_PRICE_CENTS, Math.trunc(cents)))
    : 0;
  const whole = Math.floor(safe / 100);
  const frac = String(safe % 100).padStart(2, "0");
  const wholeFormatted = whole
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${wholeFormatted},${frac}`;
}

/**
 * Extracts raw digits for bank-style cents input (right-to-left entry: "1500" -> 1500 cents -> "15,00").
 */
export function parseBankMaskInputToCents(raw: string): number {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  if (!digits) return 0;
  const capped = digits.slice(0, 7);
  const parsed = Number.parseInt(capped, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0) return 0;
  return Math.min(parsed, MAX_PRICE_CENTS);
}

/**
 * Live Brazilian phone input mask for national input (when typing digits).
 * Preserves pasted URLs or explicit +55 strings so normalizeWhatsApp can parse them cleanly.
 */
export function formatBrazilianPhoneMask(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/wa\.me|whatsapp\.com|^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("55") && (digits.length === 12 || digits.length === 13)) {
    digits = digits.slice(2);
  }
  digits = digits.slice(0, 11);

  if (digits.length <= 2) return digits;
  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
