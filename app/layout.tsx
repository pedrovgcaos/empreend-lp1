import type { ReactNode } from "react";
import { Instrument_Serif, Inter } from "next/font/google";
import "./base.css";

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <head>
        {/* Versão em inglês (?lang=en) e seletor PT | EN: carrega antes do React, sem defer. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/hm-lang.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
