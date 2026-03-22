import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cosmic Encounter – Alien Selector",
  description: "Randomly select your alien race for Cosmic Encounter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${inter.className} min-h-screen stars`} style={{ background: '#0a0a1a' }}>
        {children}
      </body>
    </html>
  );
}
