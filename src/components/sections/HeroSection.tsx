"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { ScrambleText } from "@/components/motion/ScrambleText";

const AVATAR_URL =
  "https://cdnb.artstation.com/p/users/avatars/013/798/659/large/8d4a89b6000ba971ff099cbc1689a65a.jpg?1791953801";

const HERO_IMAGE =
  "https://cdnb.artstation.com/p/assets/images/images/103/204/699/large/nurten-osmanova-asset.webp?1791953089";

function ArtStationLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
      aria-hidden="true"
    >
      <path d="M1.77 16.88 3.55 20a2.1 2.1 0 0 0 1.88 1.15h11.67l-2.46-4.27H1.77Zm20.46.02a2.1 2.1 0 0 0-.33-1.08L15.05 3.9A2.1 2.1 0 0 0 13.18 2.8H9.52l10.56 18.3 1.81-3.14c.36-.62.34-1.06.34-1.06ZM12.78 13.45 8.15 5.42 3.51 13.45h9.27Z" />
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section id="hero" className="p-0 sm:px-4 sm:pb-6 sm:pt-4">
      {/* Full-screen edge-to-edge on mobile (zero gaps), framed rounded banner on desktop */}
      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1520px] flex-col justify-between overflow-hidden rounded-none border-0 bg-black text-white sm:min-h-[93dvh] sm:rounded-[32px] sm:border sm:border-border/60">
        <Image
          src={HERO_IMAGE}
          alt="Nurten Osmanova — 1980s Retro Motel 3D Environment"
          fill
          priority
          sizes="100vw"
          className="scale-[1.08] object-cover object-center"
        />

        {/* Balanced readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/32 via-black/16 to-black/72"
        />

        {/* Center Stack: Avatar + Scramble Title + Logo-Only Tactile Social Bar */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-24 pb-8 text-center">
          <div className="relative mb-5 h-20 w-20 overflow-hidden rounded-full border-2 border-white/95 shadow-2xl">
            <Image
              src={AVATAR_URL}
              alt="Nurten Osmanova"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>

          <h1 className="font-poster text-[clamp(2.5rem,7.8vw,6.8rem)] font-bold text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
            <ScrambleText phrases={["NURTEN OSMANOVA", "OSMLYO 3D"]} />
          </h1>

          <p className="mt-3 text-sm font-medium tracking-wide text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-base">
            {t("subline")}
          </p>

          {/* Logo-Only Tactile Social Strip (matching busybee3d.art) */}
          <div className="mt-7 inline-flex h-12 items-center gap-7 rounded-2xl border border-white/15 bg-black/75 px-8 shadow-xl backdrop-blur-md">
            <a
              href="https://osmlyo.artstation.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ArtStation"
              className="text-white transition-transform hover:scale-115 hover:text-accent"
            >
              <ArtStationLogo />
            </a>
            <a
              href="https://www.linkedin.com/in/nurten-osmanova/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white transition-transform hover:scale-115 hover:text-accent"
            >
              <LinkedInLogo />
            </a>
            <a
              href="mailto:nurtenosmanova242@gmail.com"
              aria-label="Email"
              className="text-white transition-transform hover:scale-115 hover:text-accent"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Ultra-Tall, Tight, Slow Kinetic Marquee */}
        <div
          aria-hidden="true"
          className="relative z-10 overflow-hidden pb-5 pt-6"
        >
          <div className="animate-marquee items-center gap-6">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-6">
                <span className="marquee-poster text-[clamp(5.2rem,12.5vw,11.2rem)] text-white">
                  3D CHARACTER &amp; GAME ARTIST
                </span>
                <span className="marquee-poster text-[clamp(5.2rem,12.5vw,11.2rem)] text-accent">
                  OSMLYO 3D
                </span>
                <span className="marquee-poster text-[clamp(5.2rem,12.5vw,11.2rem)] text-white">
                  BLENDER · ENVIRONMENT ART · HARD SURFACE
                </span>
                <span className="marquee-poster text-[clamp(5.2rem,12.5vw,11.2rem)] text-accent">
                  STYLIZED 3D &amp; LOOKDEV
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
