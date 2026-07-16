import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zions Vision | Inteligência Artificial e Visão Computacional",
  description: "Ative analíticos de segurança em suas câmeras em minutos. Inteligência Artificial avançada para detecção de ameaças e coleta de dados em tempo real.",
  keywords: ["Inteligência Artificial", "Visão Computacional", "Segurança Eletrônica", "Analítico de Vídeo", "Câmeras de Segurança", "Prevenção de Perdas"],
  authors: [{ name: "Zions Vision" }],
  openGraph: {
    title: "Zions Vision | Inteligência Artificial e Visão Computacional",
    description: "Sistemas de Inteligência Artificial avançados para converter imagens de câmeras comuns em dados analíticos e de segurança preditiva.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zionsDark text-slate-100 selection:bg-zionsCyan selection:text-zionsDark">
        {children}
      </body>
    </html>
  );
}
