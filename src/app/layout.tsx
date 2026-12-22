import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  Cinzel,
  Cormorant_Garamond,
  Diphylleia,
  IM_Fell_English_SC,
  Splash,
} from "next/font/google";
import "./globals.css";

const imFellEnglishSc = IM_Fell_English_SC({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-im-fell",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
});

const cinzel = Cinzel({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const diphylleia = Diphylleia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-diphylleia",
  display: "swap",
});

const splash = Splash({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-splash",
  display: "swap",
});

const SITE_TITLE = "Maryana d’Quitéria — Cartomancia & Oráculos";
const SITE_DESCRIPTION =
  "Consultas de cartomancia, Jogo Anual 2027, métodos temáticos e orientação com oráculos por Maryana d’Quitéria (@maryanacartomancia).";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "pt_BR",
    type: "website",
    siteName: "Maryana d’Quitéria",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={[
        imFellEnglishSc.variable,
        cormorantGaramond.variable,
        bodoniModa.variable,
        cinzel.variable,
        diphylleia.variable,
        splash.variable,
        "dark scroll-smooth",
      ].join(" ")}
    >
      <body className="min-h-dvh bg-[#050505] font-body text-[#dad8e0] antialiased selection:bg-[#b39de6]/25 selection:text-[#f2f1f6]">
        {children}
      </body>
    </html>
  );
}
