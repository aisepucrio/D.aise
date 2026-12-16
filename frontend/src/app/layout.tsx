import type { Metadata } from "next";
import { Bruno_Ace, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "./providers";

const brunoAce = Bruno_Ace({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bruno-ace",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "D.aise",
  description: "Documentação a partir de repositórios",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`h-full ${brunoAce.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-full bg-background-app font-sans text-foreground antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
