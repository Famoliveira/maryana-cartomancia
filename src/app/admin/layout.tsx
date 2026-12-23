import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Painel do Grimório — Maryana d’Quitéria",
  description: "Área administrativa restrita.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <div className="folio-dark min-h-dvh">{children}</div>;
}
