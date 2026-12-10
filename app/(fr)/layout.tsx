import type { Metadata, Viewport } from "next";
import "../globals.css";
import "../lang.css";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: dict.fr.meta.title,
  description: dict.fr.meta.description,
  openGraph: {
    title: dict.fr.meta.title,
    description: dict.fr.meta.description,
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export default function FrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
