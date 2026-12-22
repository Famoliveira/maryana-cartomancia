"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { LunarChapterMark, PentagramStar } from "@/components/ornaments";
import { Reveal } from "@/components/site/Reveal";
import type { PublicFeedback } from "@/types/database";

const RATING_LABELS: Record<number, string> = {
  1: "1 de 5 — Experiência abaixo do esperado",
  2: "2 de 5 — Pode melhorar",
  3: "3 de 5 — Boa experiência",
  4: "4 de 5 — Ótima consulta",
  5: "5 de 5 — Excelente, recomendo muito",
};

type FeedbacksSectionProps = {
  roman: string;
  lede: string;
  emptyText: string;
  helperText: string;
  feedbacks: PublicFeedback[];
};

export function FeedbacksSection({
  roman,
  lede,
  emptyText,
  helperText,
  feedbacks,
}: FeedbacksSectionProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [authorNamePrivate, setAuthorNamePrivate] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const displayRating = hoverRating ?? rating;
  const trimmedLength = comment.trim().length;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (rating < 1 || rating > 5) {
      setError("Escolha de 1 a 5 estrelas antes de enviar seu feedback.");
      return;
    }

    if (trimmedLength < 10) {
      setError("Escreva pelo menos 10 caracteres no seu comentário.");
      return;
    }

    if (trimmedLength > 800) {
      setError("O comentário pode ter no máximo 800 caracteres.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
          author_name_private: authorNamePrivate.trim() || undefined,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(
          data.error ||
            "Não foi possível enviar seu feedback agora. Tente novamente.",
        );
        return;
      }

      setSubmitted(true);
      setAuthorNamePrivate("");
      setComment("");
      setWebsite("");
      setRating(0);
      setHoverRating(null);
    } catch {
      setError(
        "Falha de conexão ao enviar seu feedback. Verifique sua internet e tente novamente.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="feedbacks"
      data-hide-floating-wa="true"
      className="scroll-mt-[76px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[84px] lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} />
          <h2 className="font-display text-[2.15rem] leading-tight text-[#f2f1f6] sm:text-[2.75rem]">
            Feedbacks
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-xl text-center text-[1.03rem] leading-[1.72] text-[#c4c2cc] sm:text-[1.1rem]">
              {lede}
            </p>
          )}
        </Reveal>

        {/* Public approved anonymous feedbacks list */}
        <div className="mt-10 sm:mt-12">
          {feedbacks.length === 0 ? (
            <Reveal delayMs={60}>
              <div className="mx-auto max-w-2xl rounded-2xl border border-white/12 bg-[#08080b] px-6 py-10 text-center">
                <div className="mb-3.5 flex items-center justify-center gap-2 opacity-65">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <PentagramStar
                      key={star}
                      filled={false}
                      className="h-6 w-6"
                    />
                  ))}
                </div>
                <p className="font-display text-[1.35rem] text-[#e2e0ea]">
                  {emptyText}
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {feedbacks.map((fb, index) => {
                const stars = Math.min(5, Math.max(1, fb.rating ?? 5));
                return (
                  <Reveal
                    key={
                      fb.id ?? `${fb.comment?.slice(0, 16)}-${fb.approved_at}`
                    }
                    delayMs={(index % 3) * 65}
                  >
                    <article className="flex h-full flex-col justify-between rounded-xl border border-white/14 bg-gradient-to-b from-[#0e0d14] to-[#08080b] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b39de6]/45">
                      <div>
                        <div
                          className="flex items-center gap-1.5"
                          aria-label={`Avaliação ${stars} de 5 estrelas`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <PentagramStar
                              key={star}
                              filled={star <= stars}
                              className="h-5 w-5"
                            />
                          ))}
                        </div>

                        <p className="prose-left mt-4 text-[1.03rem] leading-[1.72] text-[#dad8e0]">
                          “{fb.comment}”
                        </p>
                      </div>

                      {fb.service_tag && (
                        <p className="mt-4 border-t border-white/[0.08] pt-3 font-label text-xs tracking-[0.16em] text-[#c8b6f5] uppercase">
                          {fb.service_tag}
                        </p>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>

        {/* Submission form */}
        <Reveal delayMs={80}>
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e0c16] to-[#08070c] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.5)] sm:mt-12 sm:p-8">
            <h3 className="text-center font-display text-[1.75rem] text-[#f2f1f6] sm:text-[1.95rem]">
              Deixe seu feedback
            </h3>

            {submitted ? (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#b39de6]/40 bg-[#b39de6]/12 p-6 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#d5c7f7]" />
                <p className="mt-3 font-display text-2xl text-[#f2f1f6]">
                  Obrigada pelo seu feedback!
                </p>
                <p className="mx-auto mt-2.5 max-w-md text-center text-base leading-relaxed text-[#dad8e0]">
                  Seu relato foi recebido com carinho e seguirá para a aprovação
                  da Maryana antes de aparecer anonimamente no site.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border border-white/18 px-5 py-2.5 font-label text-xs font-medium tracking-[0.15em] text-[#ededf2] uppercase transition-colors hover:border-[#b39de6]/70 hover:text-white"
                >
                  Enviar outro feedback
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="prose-left mt-6 space-y-6"
                noValidate
              >
                {/* Pentagram rating selector (starts at 0 — none selected) */}
                <div>
                  <span className="block font-label text-[13px] font-medium tracking-[0.14em] text-[#eceaf2] uppercase">
                    Sua avaliação *
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Avaliação de 1 a 5 estrelas"
                    className="mt-3 flex items-center gap-2"
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setHoverRating(null);
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((value) => {
                      const isFilled = value <= displayRating;
                      const isSelected = value === rating;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          aria-label={`${value} ${value === 1 ? "estrela" : "estrelas"}`}
                          onClick={() => {
                            setRating(value);
                            setHoverRating(null);
                            setError((prev) =>
                              prev?.includes("estrelas") ? null : prev,
                            );
                          }}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") setHoverRating(value);
                          }}
                          className={`inline-flex h-12 w-12 cursor-pointer touch-manipulation select-none items-center justify-center rounded-xl border transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 active:scale-95 ${
                            isFilled
                              ? "border-[#b39de6]/45 bg-[#b39de6]/10 drop-shadow-[0_0_10px_rgba(179,157,230,0.32)]"
                              : "border-white/10 bg-white/[0.02] hover:border-white/25"
                          }`}
                        >
                          <PentagramStar
                            filled={isFilled}
                            className="h-8 w-8 transition-transform duration-200"
                          />
                        </button>
                      );
                    })}
                  </div>
                  <p
                    className={`mt-2 text-sm transition-colors duration-200 ${
                      displayRating > 0 ? "text-[#d5c7f7]" : "text-[#c0bec8]"
                    }`}
                  >
                    {displayRating > 0
                      ? RATING_LABELS[displayRating]
                      : "Toque nas estrelas para avaliar."}
                  </p>
                </div>

                {/* Optional private name */}
                <div>
                  <label
                    htmlFor="feedback-author-private"
                    className="block font-label text-[13px] font-medium tracking-[0.14em] text-[#eceaf2] uppercase"
                  >
                    Seu nome{" "}
                    <span className="font-body text-sm tracking-normal text-[#c0bec8] normal-case">
                      (opcional e privado)
                    </span>
                  </label>
                  <input
                    id="feedback-author-private"
                    name="author_name_private"
                    type="text"
                    maxLength={120}
                    value={authorNamePrivate}
                    onChange={(e) => setAuthorNamePrivate(e.target.value)}
                    placeholder="Como você prefere ser identificada(o) apenas pela Maryana"
                    className="mt-2 min-h-12 w-full rounded-lg border border-white/16 bg-[#050508] px-4 py-3 text-base text-[#f2f1f6] placeholder:text-[#9c99a8] transition-colors focus:border-[#b39de6]/80"
                  />
                  <p className="mt-2 text-sm leading-relaxed text-[#bcbac4]">
                    Visível somente para a Maryana na moderação interna — nunca
                    é exibido no site.
                  </p>
                </div>

                {/* Required comment */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="feedback-comment"
                      className="block font-label text-[13px] font-medium tracking-[0.14em] text-[#eceaf2] uppercase"
                    >
                      Seu comentário *
                    </label>
                    <span
                      className={`text-sm ${
                        trimmedLength > 800
                          ? "text-rose-300"
                          : "text-[#bcbac4]"
                      }`}
                    >
                      {trimmedLength}/800
                    </span>
                  </div>
                  <textarea
                    id="feedback-comment"
                    name="comment"
                    required
                    rows={4}
                    maxLength={800}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Conte como foi sua experiência na consulta..."
                    className="mt-2 w-full resize-y rounded-lg border border-white/16 bg-[#050508] px-4 py-3 text-base leading-relaxed text-[#f2f1f6] placeholder:text-[#9c99a8] transition-colors focus:border-[#b39de6]/80"
                  />
                </div>

                {/* Honeypot anti-bot field */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="feedback-website">Website</label>
                  <input
                    id="feedback-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-400/40 bg-rose-950/40 px-4 py-3.5 text-sm leading-relaxed text-rose-100"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-12 w-full cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-lg border border-[#e8e8e8]/50 bg-gradient-to-b from-[#211c2e] to-[#12101a] px-6 py-3.5 font-label text-[13px] font-medium tracking-[0.16em] text-[#f2f1f6] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6] hover:text-white active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#c8b6f5]" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#c8b6f5]" />
                      <span>Enviar feedback</span>
                    </>
                  )}
                </button>

                {helperText && (
                  <p className="text-center text-sm leading-relaxed text-[#bcbac4]">
                    {helperText}
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
