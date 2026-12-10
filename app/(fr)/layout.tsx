import type { Metadata, Viewport } from "next";
import "../globals.css";
import "../lang.css";
import "../theme.css";
import { dict } from "@/lib/i18n";
import { themeScript } from "@/lib/theme";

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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080b" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function FrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
