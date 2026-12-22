export const DEFAULT_WHATSAPP_WA_ME = "5553981210783";

export function buildWhatsAppUrl(
  message?: string | null,
  phoneWaMe: string = DEFAULT_WHATSAPP_WA_ME,
): string {
  const digits = phoneWaMe.replace(/\D/g, "") || DEFAULT_WHATSAPP_WA_ME;
  const base = `https://wa.me/${digits}`;
  const trimmed = message?.trim();

  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base;
}

export function formatPriceBRL(priceCents: number): string {
  const safeCents = Number.isFinite(priceCents) ? Math.max(0, priceCents) : 0;
  const hasCents = Math.round(safeCents) % 100 !== 0;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(safeCents / 100);
}
