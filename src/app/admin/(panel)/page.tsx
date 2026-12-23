import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  KeyRound,
  Lock,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import { BaroqueCorner } from "@/components/ornaments";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminOverviewStats } from "@/lib/admin/queries";

async function OverviewContent() {
  const { email, supabase } = await requireAdmin();
  const stats = await getAdminOverviewStats(supabase);

  const cards = [
    {
      href: "/admin/feedbacks",
      label: "Feedbacks pendentes",
      value: String(stats.feedbacksPending),
      detail: `${stats.feedbacksApproved} aprovados · ${stats.feedbacksRejected} rejeitados`,
      icon: MessageSquareHeart,
      highlight: stats.feedbacksPending > 0,
    },
    {
      href: "/admin/consultas",
      label: "Consultas & Jogo Anual",
      value: `${stats.consultasActive}/${stats.consultasTotal}`,
      detail: "Serviços ativos no catálogo",
      icon: BookOpen,
      highlight: false,
    },
    {
      href: "/admin/metodos",
      label: "Métodos temáticos",
      value: `${stats.metodosActive}/${stats.metodosTotal}`,
      detail: "Tiragens ativas na vitrine",
      icon: Sparkles,
      highlight: false,
    },
    {
      href: "/admin/seladas",
      label: "Páginas seladas",
      value: `${stats.sealedLocked} trancadas`,
      detail: `${stats.sealedOpen} abertas · ${stats.sealedHidden} ocultas`,
      icon: Lock,
      highlight: false,
    },
  ];

  const shortcuts = [
    {
      href: "/admin/consultas",
      title: "Atualizar preços e consultas",
      description:
        "Editar valores em R$, textos do “Saiba mais”, Jogo Anual 2027, ordem e visibilidade.",
      icon: BookOpen,
    },
    {
      href: "/admin/metodos",
      title: "Gerenciar métodos temáticos",
      description:
        "Criar, editar, reordenar ou ocultar tiragens específicas e suas posições.",
      icon: Sparkles,
    },
    {
      href: "/admin/feedbacks",
      title: "Moderar feedbacks recebidos",
      description:
        "Aprovar para exibir anonimamente no site, rejeitar ou excluir relatos.",
      icon: MessageSquareHeart,
    },
    {
      href: "/admin/seladas",
      title: "Páginas seladas do grimório",
      description:
        "Editar Perfumes, Banhos, Trabalhos Espirituais e Cursos ou alterar entre selada e aberta.",
      icon: Lock,
    },
    {
      href: "/admin/textos",
      title: "Textos, boas-vindas e contatos",
      description:
        "Atualizar WhatsApp, Instagram, texto de entrada, Sobre e mensagens de agendamento.",
      icon: FileText,
    },
    {
      href: "/admin/conta",
      title: "Conta e senha",
      description: `Sessão ativa (${email}). Trocar sua senha de acesso ao painel.`,
      icon: KeyRound,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Parchment Editorial Welcome Plate (light folio contrast accent) */}
      <section className="relative overflow-hidden rounded-[8px] border border-[#2a2630]/35 bg-[#f3efe7] p-6 text-[#26232b] outline outline-1 -outline-offset-[7px] outline-[#2a2630]/15 sm:p-8">
        <BaroqueCorner position="tl" size="sm" tone="light" />
        <BaroqueCorner position="tr" size="sm" tone="light" />
        <BaroqueCorner position="bl" size="sm" tone="light" />
        <BaroqueCorner position="br" size="sm" tone="light" />

        <div className="relative z-10">
          <p className="font-label text-xs font-bold tracking-[0.22em] text-[#4e3675] uppercase">
            ✦ Visão geral do grimório
          </p>
          <h1 className="mt-2 font-display text-[1.75rem] leading-tight tracking-[0.06em] text-[#16141a] uppercase sm:text-[2.2rem]">
            Bem-vinda ao painel
          </h1>
          <p className="mt-2.5 max-w-[58ch] text-base leading-relaxed text-[#26232b] sm:text-lg">
            Todas as alterações feitas aqui atualizam o site público
            automaticamente — preços, descrições, páginas seladas e aprovação de
            feedbacks.
          </p>
        </div>
      </section>

      {/* Live Counters */}
      <section aria-label="Resumo do conteúdo">
        <div className="admin-desktop-mode-stack grid grid-cols-1 gap-4 sm:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className={`group flex flex-col justify-between rounded-[8px] border p-5 transition-colors touch-manipulation ${
                  card.highlight
                    ? "border-[#b39de6] bg-[#211833]"
                    : "border-[rgba(215,211,222,0.26)] bg-[#111016] hover:border-[#b39de6]/65"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-xs font-semibold tracking-[0.16em] text-[#e4e1ea] uppercase">
                    {card.label}
                  </span>
                  <Icon className="h-5 w-5 text-[#b39de6]" />
                </div>

                <p className="price-numerals mt-3 text-[2.1rem] leading-none font-semibold text-[#f1eef6]">
                  {card.value}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[rgba(215,211,222,0.16)] pt-3 text-sm text-[#c6c1ce]">
                  <span>{card.detail}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#b39de6] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Shortcuts */}
      <section aria-label="Atalhos rápidos">
        <h2 className="mb-4 font-label text-xs font-semibold tracking-[0.2em] text-[#b39de6] uppercase">
          ✦ Atalhos rápidos
        </h2>
        <div className="admin-desktop-mode-stack grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start gap-3.5 rounded-[8px] border border-[rgba(215,211,222,0.22)] bg-[#111016] p-4.5 transition-colors hover:border-[#b39de6]/65 hover:bg-[#17151f] touch-manipulation"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.24)] bg-[#17151f] text-[#b39de6]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg leading-snug text-[#f1eef6] group-hover:text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#c6c1ce]">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[8px] border border-[rgba(215,211,222,0.2)] bg-[#111016] p-8 text-center text-[#c6c1ce]">
          Carregando resumo do painel...
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
