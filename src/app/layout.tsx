import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VELOX — Two worlds. One obsession.",
  description:
    "A single cinematic automotive universe. SUPERCAR luxury road machines and APEX Formula 1 racing, in one seamless interactive film about speed.",
};

export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-world="supercar">
      <head>
        {/* Map next/font variables onto the design-system font tokens */}
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--font-display:var(--font-bebas);--font-heading:var(--font-syne);--font-body:var(--font-inter);--font-data:var(--font-jetbrains);}`,
          }}
        />
      </head>
      <body
        className={`${bebas.variable} ${syne.variable} ${inter.variable} ${jetbrains.variable}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
