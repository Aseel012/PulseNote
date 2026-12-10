import type { Metadata, Viewport } from "next";
import { Figtree, JetBrains_Mono } from "next/font/google";
import { DownloadProvider } from "@/components/download-context";
import { SoundProvider } from "@/lib/sound";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PulseNote — voice notes, as Markdown",
  description:
    "PulseNote records your voice, structures it with the template you picked, and writes the Markdown to your repo or vault. Local-first, no account.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${mono.variable}`}>
      <body>
        <SoundProvider>
          <DownloadProvider>{children}</DownloadProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
