import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Verkstedhjelper",
  description: "Privat verkstedoversikt for biler, jobber, notater og bilder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no">
      <body className="min-h-screen bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
