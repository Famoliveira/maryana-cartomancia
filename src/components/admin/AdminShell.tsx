"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  ExternalLink,
  FileText,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MessageSquareHeart,
  Sparkles,
  X,
} from "lucide-react";
import { logoutAdminAction } from "@/app/admin/actions";
import { AdminConfirmDialog } from "@/components/admin/AdminUi";
import { MonogramMQ } from "@/components/ornaments";

type AdminShellProps = {
  adminEmail: string;
  pendingFeedbackCount: number;
  children: ReactNode;
};

type NavItem = {
  href: string;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
  badge?: number;
};

export function AdminShell({
  adminEmail,
  pendingFeedbackCount,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [moreOpen, setMoreOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [pendingNavHref, setPendingNavHref] = useState<string | null>(null);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const navItems: NavItem[] = [
    {
      href: "/admin",
      label: "Visão Geral",
      shortLabel: "Início",
      icon: LayoutDashboard,
    },
    {
      href: "/admin/consultas",
      label: "Consultas & Anual",
      shortLabel: "Consultas",
      icon: BookOpen,
    },
    {
      href: "/admin/metodos",
      label: "Métodos Temáticos",
      shortLabel: "Métodos",
      icon: Sparkles,
    },
    {
      href: "/admin/feedbacks",
      label: "Feedbacks",
      shortLabel: "Feedbacks",
      icon: MessageSquareHeart,
      badge: pendingFeedbackCount,
    },
    {
      href: "/admin/seladas",
      label: "Páginas Seladas",
      shortLabel: "Seladas",
      icon: Lock,
    },
    {
      href: "/admin/textos",
      label: "Textos e Contatos",
      shortLabel: "Textos",
      icon: FileText,
    },
    {
      href: "/admin/conta",
      label: "Conta e Senha",
      shortLabel: "Conta",
      icon: KeyRound,
    },
  ];

  const primaryBottomItems = navItems.slice(0, 4);
  const secondaryItems = navItems.slice(4);

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin" || pathname === "/admin/"
      : pathname.startsWith(href);

  const isSecondaryActive = secondaryItems.some((item) => isActive(item.href));

  function hasUnsavedChanges(): boolean {
    return (
      typeof document !== "undefined" &&
      document.documentElement.dataset.adminDirty === "true"
    );
  }

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    if (isActive(href)) {
      setMoreOpen(false);
      return;
    }
    if (hasUnsavedChanges()) {
      event.preventDefault();
      setMoreOpen(false);
      setPendingNavHref(href);
      return;
    }
    setMoreOpen(false);
  }

  function requestLogout() {
    if (hasUnsavedChanges()) {
      setMoreOpen(false);
      setConfirmLogoutOpen(true);
      return;
    }
    executeLogout();
  }

  function executeLogout() {
    setConfirmLogoutOpen(false);
    setLoggingOut(true);
    if (typeof document !== "undefined") {
      delete document.documentElement.dataset.adminDirty;
    }
    void logoutAdminAction();
  }

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#08080a] text-[#d7d3de]">
      {/* Fixed Grimoire Top Header */}
      <header className="sticky top-0 z-40 border-b-4 border-double border-[rgba(215,211,222,0.28)] bg-[rgba(8,8,10,0.96)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/admin"
            onClick={(e) => handleNavClick(e, "/admin")}
            className="flex min-w-0 items-center gap-2.5 touch-manipulation"
          >
            <MonogramMQ className="h-9 w-9 shrink-0" />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-logo text-base text-[#f1eef6] sm:text-lg">
                Painel do Grimório
              </p>
              <p className="truncate font-cormorant text-xs tracking-[0.16em] text-[#c6c1ce] uppercase">
                Maryana d’Quitéria
              </p>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#111016] px-3 py-2 font-label text-[11px] font-medium tracking-[0.14em] text-[#e4e1ea] uppercase transition-colors hover:border-[#b39de6] hover:text-[#f1eef6]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#b39de6]" />
              <span className="hidden sm:inline">Ver site</span>
            </Link>

            <button
              type="button"
              disabled={loggingOut}
              onClick={requestLogout}
              aria-label="Sair do painel"
              className="inline-flex min-h-11 cursor-pointer touch-manipulation items-center gap-1.5 rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] px-3 py-2 font-label text-[11px] font-medium tracking-[0.14em] text-[#e4e1ea] uppercase transition-colors hover:border-rose-400/60 hover:text-rose-100 disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5 text-[#b39de6]" />
              <span className="hidden sm:inline">
                {loggingOut ? "Saindo..." : "Sair"}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="admin-desktop-mode-sidebar hidden w-64 shrink-0 border-r border-[rgba(215,211,222,0.16)] bg-[#0b0a0f] lg:block">
          <div className="sticky top-16 flex h-[calc(100dvh-4rem)] flex-col justify-between p-4">
            <nav aria-label="Navegação administrativa" className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex min-h-12 items-center justify-between gap-2.5 rounded-[6px] border px-3.5 py-2.5 font-label text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? "border-[#b39de6]/70 bg-[#211833] text-[#f1eef6]"
                        : "border-transparent text-[#c6c1ce] hover:border-[rgba(215,211,222,0.2)] hover:bg-[#111016] hover:text-[#f1eef6]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#b39de6]" : "text-[#a7a1b3]"
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-[#b39de6] px-1.5 py-0.5 text-[11px] font-bold text-[#08080a]">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="rounded-[8px] border border-[rgba(215,211,222,0.18)] bg-[#111016] p-3.5 text-sm">
              <p className="font-label text-[11px] tracking-[0.16em] text-[#b39de6] uppercase">
                Sessão ativa
              </p>
              <p className="mt-1 truncate text-sm text-[#e4e1ea]" title={adminEmail}>
                {adminEmail}
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content Area (safe bottom clearance for mobile thumb bar) */}
        <main className="admin-desktop-mode-main min-w-0 flex-1 px-4 pt-6 pb-28 sm:px-6 sm:pt-8 lg:px-10 lg:pb-14">
          <div className="mx-auto max-w-4xl min-w-0">{children}</div>
        </main>
      </div>

      {/* Mobile Fixed Thumb Bottom Navigation (>=48px tap targets, zero overflow at 360px) */}
      <nav
        aria-label="Menu rápido inferior"
        className="admin-desktop-mode-bottomnav fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(215,211,222,0.26)] bg-[rgba(11,10,15,0.98)] pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-5">
          {primaryBottomItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-center transition-colors touch-manipulation ${
                  active ? "text-[#f1eef6]" : "text-[#a7a1b3] hover:text-[#e4e1ea]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 top-0 h-[2px] bg-[#b39de6]"
                  />
                )}
                <span className="relative">
                  <Icon
                    className={`h-5 w-5 ${active ? "text-[#b39de6]" : ""}`}
                  />
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b39de6] px-1 text-[10px] font-bold text-[#08080a]">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span className="truncate font-label text-[10px] font-medium tracking-[0.06em] uppercase">
                  {item.shortLabel}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-label="Mais seções do painel"
            className={`relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 px-1 py-2 text-center transition-colors touch-manipulation ${
              moreOpen || isSecondaryActive
                ? "text-[#f1eef6]"
                : "text-[#a7a1b3] hover:text-[#e4e1ea]"
            }`}
          >
            {(moreOpen || isSecondaryActive) && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 top-0 h-[2px] bg-[#b39de6]"
              />
            )}
            {moreOpen ? (
              <X className="h-5 w-5 text-[#b39de6]" />
            ) : (
              <Menu
                className={`h-5 w-5 ${isSecondaryActive ? "text-[#b39de6]" : ""}`}
              />
            )}
            <span className="font-label text-[10px] font-medium tracking-[0.06em] uppercase">
              Mais
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile "Mais" Thumb Sheet */}
      {moreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Outras seções do painel"
          className="fixed inset-0 z-50 flex items-end"
        >
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMoreOpen(false)}
            className="fixed inset-0 bg-black/75"
          />
          <div className="relative z-10 w-full rounded-t-[12px] border-t border-[rgba(215,211,222,0.34)] bg-[#111016] px-4 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-[0_-16px_50px_rgba(0,0,0,0.85)]">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-label text-xs font-semibold tracking-[0.18em] text-[#b39de6] uppercase">
                ✦ Mais seções
              </p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(215,211,222,0.28)] bg-[#17151f] text-[#f1eef6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2">
              {secondaryItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex min-h-12 items-center gap-3 rounded-[6px] border px-4 py-3 font-label text-xs font-semibold tracking-[0.15em] uppercase ${
                      active
                        ? "border-[#b39de6] bg-[#211833] text-[#f1eef6]"
                        : "border-[rgba(215,211,222,0.22)] bg-[#17151f] text-[#e4e1ea]"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#b39de6]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMoreOpen(false)}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-[rgba(215,211,222,0.26)] bg-[#08080a] px-3 py-2.5 font-label text-xs tracking-[0.12em] text-[#e4e1ea] uppercase"
                >
                  <ExternalLink className="h-4 w-4 text-[#b39de6]" />
                  <span>Ver site</span>
                </Link>

                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={requestLogout}
                  className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-rose-400/45 bg-rose-950/35 px-3 py-2.5 font-label text-xs tracking-[0.12em] text-rose-100 uppercase"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{loggingOut ? "Saindo..." : "Sair"}</span>
                </button>
              </div>
            </div>

            <p className="mt-4 truncate text-center text-sm text-[#a7a1b3]">
              Conectada como {adminEmail}
            </p>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        open={Boolean(pendingNavHref)}
        title="Sair sem salvar?"
        description="Você tem alterações não salvas nesta tela. Elas ainda não foram publicadas no site (seu rascunho continuará guardado neste aparelho)."
        confirmLabel="Sair sem salvar"
        onCancel={() => setPendingNavHref(null)}
        onConfirm={() => {
          const target = pendingNavHref;
          setPendingNavHref(null);
          if (typeof document !== "undefined") {
            delete document.documentElement.dataset.adminDirty;
          }
          if (target) router.push(target);
        }}
      />

      <AdminConfirmDialog
        open={confirmLogoutOpen}
        title="Sair sem salvar?"
        description="Você tem alterações não salvas nesta tela. Deseja encerrar a sessão mesmo assim?"
        confirmLabel="Sair mesmo assim"
        busyLabel="Saindo..."
        busy={loggingOut}
        onCancel={() => setConfirmLogoutOpen(false)}
        onConfirm={executeLogout}
      />
    </div>
  );
}
