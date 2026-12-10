"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Mail } from "lucide-react";
import { ScrambleText } from "@/components/motion/ScrambleText";

const AVATAR_URL =
  "https://cdnb.artstation.com/p/users/avatars/013/798/659/large/8d4a89b6000ba971ff099cbc1689a65a.jpg?1791953801";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="border-t border-border/70 px-6 py-20">
      <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
        <div className="relative h-12 w-12 overflow-hidden rounded-full border border-border">
          <Image
            src={AVATAR_URL}
            alt="Nurten Osmanova"
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>

        <p className="font-poster mt-4 text-2xl font-bold text-fg">
          <ScrambleText phrases={["NURTEN OSMANOVA", "OSMLYO 3D"]} />
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-fg-muted">
          <a
            href="https://osmlyo.artstation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            <span>ArtStation</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/nurten-osmanova/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="mailto:nurtenosmanova242@gmail.com"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <Link
            href={`/${locale}/legal`}
            className="transition-colors hover:text-accent"
          >
            {t("legal")}
          </Link>
        </div>

        <div className="my-8 h-px w-full max-w-md bg-border/80" />

        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
          3D CHARACTER &amp; GAME ARTIST
        </p>
        <p className="mt-2 text-xs text-fg-muted">
          © {new Date().getFullYear()} {t("rights")}
        </p>
      </div>
    </footer>
  );
}
