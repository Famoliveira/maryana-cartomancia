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
      className="scroll-mt-[80px] px-4 py-16 sm:px-6 sm:py-22 lg:scroll-mt-[88px] lg:px-8"
    >
      <div className="mx-auto max-w-5xl min-w-0">
        <Reveal className="mx-auto max-w-2xl text-center">
          <LunarChapterMark roman={roman} tone="dark" />
          <h2 className="font-display text-[1.95rem] leading-tight tracking-[0.08em] text-[#f1eef6] uppercase sm:text-[2.5rem]">
            Feedbacks
          </h2>
          {lede && (
            <p className="mx-auto mt-4 max-w-[54ch] text-center text-[1.08rem] leading-[1.72] text-[#c6c1ce] sm:text-[1.14rem]">
              {lede}
            </p>
          )}
        </Reveal>

        {/* Public approved anonymous feedbacks list */}
        <div className="mt-10 sm:mt-12">
          {feedbacks.length === 0 ? (
            <Reveal delayMs={60}>
              <div className="mx-auto max-w-2xl rounded-[8px] border border-[rgba(215,211,222,0.24)] bg-[#111016] px-6 py-10 text-center">
                <div className="mb-3.5 flex items-center justify-center gap-2 opacity-75">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <PentagramStar
                      key={star}
                      filled={false}
                      className="h-6 w-6"
                    />
                  ))}
                </div>
                <p className="font-display text-[1.35rem] text-[#e4e1ea]">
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
                    delayMs={(index % 3) * 60}
                  >
                    <article className="flex h-full min-w-0 flex-col justify-between rounded-[8px] border border-[rgba(215,211,222,0.26)] bg-[#111016] p-6 outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)] transition-colors duration-300 hover:border-[#b39de6]/55">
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

                        <p className="prose-reading mt-4 text-[1.08rem] leading-[1.72] text-[#d7d3de]">
                          “{fb.comment}”
                        </p>
                      </div>

                      {fb.service_tag && (
                        <p className="mt-4 border-t border-[rgba(215,211,222,0.16)] pt-3 font-label text-xs tracking-[0.16em] text-[#a7a1b3] uppercase">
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

        {/* Submission form plate */}
        <Reveal delayMs={70}>
          <div className="mx-auto mt-10 max-w-2xl rounded-[8px] border border-[rgba(215,211,222,0.3)] bg-[#111016] p-6 outline outline-1 -outline-offset-[6px] outline-[rgba(215,211,222,0.12)] sm:mt-12 sm:p-9">
            <h3 className="text-center font-display text-[1.55rem] tracking-[0.06em] text-[#f1eef6] uppercase sm:text-[1.78rem]">
              Deixe seu feedback
            </h3>

            {submitted ? (
              <div
                role="status"
                className="mt-6 rounded-[6px] border border-[#8a6ec4]/65 bg-[#17151f] p-6 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#b39de6]" />
                <p className="mt-3 font-display text-2xl text-[#f1eef6]">
                  Obrigada pelo seu feedback!
                </p>
                <p className="mx-auto mt-2.5 max-w-md text-center text-[1.08rem] leading-relaxed text-[#d7d3de]">
                  Seu relato foi recebido com carinho e seguirá para a aprovação
                  da Maryana antes de aparecer anonimamente no site.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.45)] bg-[#111016] px-5 py-2.5 font-label text-xs font-medium tracking-[0.16em] text-[#f1eef6] uppercase transition-colors hover:border-[#b39de6] hover:bg-[#211833]"
                >
                  Enviar outro feedback
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="prose-reading mt-6 space-y-6"
                noValidate
              >
                {/* Inverted pentagram rating selector (starts at 0) */}
                <div>
                  <span className="block font-label text-[13px] font-medium tracking-[0.16em] text-[#f1eef6] uppercase">
                    Sua avaliação *
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Avaliação de 1 a 5 estrelas"
                    className="mt-3 flex flex-wrap items-center gap-2"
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
                          className={`inline-flex h-12 w-12 cursor-pointer touch-manipulation select-none items-center justify-center rounded-[6px] border transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 active:scale-95 ${
                            isFilled
                              ? "border-[#b39de6] bg-[#211833]"
                              : "border-[rgba(215,211,222,0.24)] bg-[#17151f] hover:border-[#8a6ec4]"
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
                      displayRating > 0 ? "text-[#b39de6]" : "text-[#a7a1b3]"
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
                    className="block font-label text-[13px] font-medium tracking-[0.16em] text-[#f1eef6] uppercase"
                  >
                    Seu nome{" "}
                    <span className="font-body text-sm tracking-normal text-[#a7a1b3] normal-case">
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
                    className="mt-2 min-h-12 w-full rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#08080a] px-4 py-3 text-base text-[#f1eef6] placeholder:text-[#8d8799] transition-colors focus:border-[#b39de6]"
                  />
                  <p className="mt-2 text-sm leading-relaxed text-[#a7a1b3]">
                    Visível somente para a Maryana na moderação interna — nunca
                    é exibido no site.
                  </p>
                </div>

                {/* Required comment */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="feedback-comment"
                      className="block font-label text-[13px] font-medium tracking-[0.16em] text-[#f1eef6] uppercase"
                    >
                      Seu comentário *
                    </label>
                    <span
                      className={`text-sm ${
                        trimmedLength > 800
                          ? "text-rose-300"
                          : "text-[#a7a1b3]"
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
                    className="mt-2 w-full resize-y rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#08080a] px-4 py-3 text-base leading-relaxed text-[#f1eef6] placeholder:text-[#8d8799] transition-colors focus:border-[#b39de6]"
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
                    className="rounded-[6px] border border-rose-400/45 bg-rose-950/35 px-4 py-3.5 text-sm leading-relaxed text-rose-100"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-12 w-full cursor-pointer touch-manipulation items-center justify-center gap-2.5 rounded-[6px] border border-[rgba(215,211,222,0.5)] bg-[#17151f] px-6 py-3.5 font-label text-[13px] font-medium tracking-[0.18em] text-[#f1eef6] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b39de6] hover:bg-[#211833] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#b39de6]" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#b39de6]" />
                      <span>Enviar feedback</span>
                    </>
                  )}
                </button>

                {helperText && (
                  <p className="text-center text-sm leading-relaxed text-[#a7a1b3]">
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
