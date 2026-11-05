import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import BudgetModal from "./budget-modal";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kaio Silva — Sites únicos. Marcas memoráveis.",
  description: "Sites feitos do zero para marcas que querem ir além. Estratégia, design e desenvolvimento com personalidade por Kaio Silva.",
  applicationName: "Kaio Silva",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      {/* Browser extensions may add attributes to body before hydration. */}
      <body className={manrope.variable} suppressHydrationWarning><SmoothScroll>{children}</SmoothScroll><BudgetModal /></body>
    </html>
  );
}
