import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fara Ailen Mesa | Asistente Administrativa",
  description:
    "Profesional con experiencia en gestión administrativa, coordinación operativa, control de stock y atención al cliente. Disponible en CABA, Argentina.",
  keywords: [
    "asistente administrativa",
    "administración",
    "coordinación operativa",
    "CABA",
    "Argentina",
  ],
  openGraph: {
    title: "Fara Ailen Mesa | Asistente Administrativa",
    description:
      "Experiencia en gestión administrativa, coordinación operativa y atención al cliente.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
