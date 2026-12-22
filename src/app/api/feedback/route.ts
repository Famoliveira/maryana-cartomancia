import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const feedbackSchema = z.object({
  rating: z
    .number({ message: "Escolha uma nota de 1 a 5 estrelas." })
    .int("A nota deve ser um número inteiro.")
    .min(1, "Escolha pelo menos 1 estrela.")
    .max(5, "A nota máxima é 5 estrelas."),
  comment: z
    .string({ message: "Escreva seu comentário." })
    .trim()
    .min(10, "Seu comentário precisa ter pelo menos 10 caracteres.")
    .max(800, "Seu comentário pode ter no máximo 800 caracteres."),
  author_name_private: z
    .string()
    .trim()
    .max(120, "O nome pode ter no máximo 120 caracteres.")
    .optional()
    .nullable(),
  service_tag: z
    .string()
    .trim()
    .max(80, "A identificação do serviço pode ter no máximo 80 caracteres.")
    .optional()
    .nullable(),
  website: z.string().optional().nullable(),
});

// shortcut: in-memory per-instance rate limit; move to Upstash/Postgres if traffic scales across multiple regions.
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, fresh);
      }
    }
  }

  const existing = rateLimitStore.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Não foi possível ler os dados enviados." },
      { status: 400 },
    );
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message ?? "Verifique os campos preenchidos.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Silent accept when honeypot is populated by bots.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip, Date.now())) {
    return NextResponse.json(
      {
        error:
          "Você enviou vários feedbacks recentemente. Aguarde um pouco antes de enviar outro.",
      },
      { status: 429 },
    );
  }

  try {
    const supabaseAdmin = createAdminClient();
    const { error } = await supabaseAdmin.from("feedbacks").insert({
      rating: parsed.data.rating,
      comment: parsed.data.comment,
      author_name_private: parsed.data.author_name_private || null,
      service_tag: parsed.data.service_tag || null,
      status: "pending",
    });

    if (error) {
      return NextResponse.json(
        { error: "Não foi possível salvar seu feedback agora. Tente novamente." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Feedback enviado com sucesso para aprovação.",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "O envio de feedbacks está temporariamente indisponível. Tente novamente em breve.",
      },
      { status: 503 },
    );
  }
}
