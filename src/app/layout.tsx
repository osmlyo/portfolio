import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { AgentationDevOverlay } from "@/components/layout/AgentationDevOverlay";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://osmlyo.vercel.app"),
  title: {
    default: "Nurten Osmanova — 3D Artist",
    template: "%s · Nurten Osmanova",
  },
  description:
    "Nurten Osmanova (osmlyo) — 3D Character & Environment Artist. Blender, Hard Surface, Lighting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${oswald.variable}`}
    >
      <body
        suppressHydrationWarning
        className="relative min-h-screen bg-bg font-sans text-fg antialiased selection:bg-accent-soft selection:text-accent"
      >
        {children}
        <AgentationDevOverlay />
      </body>
    </html>
  );
}
