import type { Metadata } from "next";
import "./globals.css";

import {
  Inter,
  Cormorant_Garamond,
  Press_Start_2P,
  Charm,
  Chivo_Mono
} from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

const press_start_2p = Press_Start_2P({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-press-start-2p",
});

const charm = Charm({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-charm",
});

const chivo_mono = Chivo_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-chivo-mono",
});

export const metadata: Metadata = {
  title: "Arthur Mota",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${cormorant.variable} ${press_start_2p.variable} ${charm.variable} ${chivo_mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}