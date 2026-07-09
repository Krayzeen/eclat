import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ÉCLAT — Portfolio Photographique",
  description:
    "Une séance photo au Jardin de Bercy. Portfolio narratif et immersif.",
  openGraph: {
    title: "ÉCLAT — Portfolio Photographique",
    description:
      "Une séance photo au Jardin de Bercy. Portfolio narratif et immersif.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-[#fafaf9] text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}