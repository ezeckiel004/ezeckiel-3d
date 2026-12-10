import type { Metadata, Viewport } from "next";
import "../globals.css";
import "../lang.css";
import { dict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: dict.en.meta.title,
  description: dict.en.meta.description,
  openGraph: {
    title: dict.en.meta.title,
    description: dict.en.meta.description,
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export default function EnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
