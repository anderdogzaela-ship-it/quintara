import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quintara — Consciousness and Esoteric Knowledge Platform",
  description:
    "Personalized esoteric education powered by numerology, astrology, and an AI oracle. Launching 8.8.2026.",
  keywords: ["consciousness", "numerology", "astrology", "esoteric", "AI oracle", "life path"],
  openGraph: {
    title: "Quintara — Your Path is Written in the Stars",
    description: "100 lessons across 20 sacred domains, personalized by your cosmic profile.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
