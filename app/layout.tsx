import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kantchi Ezéckiel — Full Stack & Mobile Developer",
  description:
    "Kantchi Ezéckiel is a full stack and mobile developer in Cotonou, Bénin. NestJS, Laravel, Flutter and React.",
  openGraph: {
    title: "Kantchi Ezéckiel — Full Stack & Mobile Developer",
    description:
      "Full stack and mobile developer in Cotonou, Bénin. NestJS, Laravel, Flutter and React.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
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
