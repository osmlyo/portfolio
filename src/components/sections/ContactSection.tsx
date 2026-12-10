"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, Mail, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const EMAIL_USER = "nurtenosmanova242";
const EMAIL_DOMAIN = "gmail.com";

export function ContactSection() {
  const t = useTranslations("contact");
  const locale = useLocale();

  const trackRef = React.useRef<HTMLDivElement>(null);
  const [dragX, setDragX] = React.useState(0);
  const [maxDrag, setMaxDrag] = React.useState(260);
  const [dragging, setDragging] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);
  const startXRef = React.useRef(0);
  const lastHapticStep = React.useRef(0);

  const measureMaxDrag = React.useCallback(() => {
    if (!trackRef.current) return 260;
    const thumbSize = 56;
    const padding = 12;
    const max = Math.max(trackRef.current.clientWidth - thumbSize - padding, 110);
    setMaxDrag(max);
    return max;
  }, []);

  React.useEffect(() => {
    measureMaxDrag();
    window.addEventListener("resize", measureMaxDrag);
    return () => window.removeEventListener("resize", measureMaxDrag);
  }, [measureMaxDrag]);

  const triggerHaptic = (ms: number) => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(ms);
      } catch {
        // ignore unsupported browsers
      }
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (unlocked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const max = measureMaxDrag();
    const rect = trackRef.current?.getBoundingClientRect();
    if (rect) {
      const clickOffset = Math.min(Math.max(e.clientX - rect.left - 34, 0), max);
      setDragX(clickOffset);
      startXRef.current = e.clientX - clickOffset;
    } else {
      startXRef.current = e.clientX - dragX;
    }
    lastHapticStep.current = 0;
    setDragging(true);
    triggerHaptic(6);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || unlocked) return;
    const next = Math.min(Math.max(e.clientX - startXRef.current, 0), maxDrag);
    setDragX(next);

    const pct = maxDrag > 0 ? next / maxDrag : 0;
    const step = Math.floor(pct * 5);
    if (step > lastHapticStep.current) {
      lastHapticStep.current = step;
      triggerHaptic(8);
    }
  };

  const finishDrag = () => {
    if (!dragging || unlocked) return;
    setDragging(false);
    if (dragX >= maxDrag * 0.68) {
      setDragX(maxDrag);
      setUnlocked(true);
      triggerHaptic(28);
    } else {
      setDragX(0);
    }
  };

  const resetSlider = () => {
    setUnlocked(false);
    setDragX(0);
  };

  const progress = maxDrag > 0 ? Math.min(dragX / maxDrag, 1) : 0;
  const fullEmail = `${EMAIL_USER}@${EMAIL_DOMAIN}`;
  const rumbleX = dragging && progress > 0.15 ? Math.sin(dragX * 0.9) * (1.2 + progress * 2.2) : 0;
  const rumbleY = dragging && progress > 0.15 ? Math.cos(dragX * 1.1) * (0.8 + progress * 1.4) : 0;

  return (
    <section id="contact" className="relative z-10 overflow-x-hidden py-24 sm:py-36">
      {/* Tall, Ultra-Tight, Slow Editorial Marquee */}
      <div
        aria-hidden="true"
        className="mb-20 overflow-hidden py-8"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="animate-marquee items-center gap-6">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-6">
              {[0, 1, 2].map((rep) => (
                <React.Fragment key={rep}>
                  <span className="marquee-poster text-[clamp(4.4rem,10.5vw,9.4rem)] text-fg">
                    {locale === "az" ? "GƏLİN BİRLİKDƏ YARADAQ" : "LET’S CREATE TOGETHER"}
                  </span>
                  <span className="marquee-poster text-[clamp(4.4rem,10.5vw,9.4rem)] text-accent">
                    {locale === "az" ? "3D PERSONAJ & GAME ARTIST" : "3D CHARACTER & GAME ARTIST"}
                  </span>
                  <span
                    className="marquee-poster text-[clamp(4.4rem,10.5vw,9.4rem)] text-transparent"
                    style={{ WebkitTextStroke: "1.5px var(--fg)" }}
                  >
                    OSMLYO 3D
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Pure Minimal Tactile Swipe-to-Email Centerpiece */}
      <div className="mx-auto max-w-[720px] px-6 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span>
              {locale === "az" ? "Frilans üçün açıq" : "Available for freelance"}
            </span>
          </div>

          <h2 className="font-poster text-h1 mt-6 text-fg">{t("headline")}</h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-fg-muted">
            {t("subtitle")}
          </p>

          {/* Tactile Mobile-Friendly Swipe to Email with Glow & Rumble */}
          <div className="mx-auto mt-12 flex w-full max-w-md flex-col items-center gap-4">
            {!unlocked ? (
              <div className="relative w-full">
                {/* Ambient pulsing yellow aura glow around slider */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-full bg-cta-yellow/35 blur-xl transition-opacity duration-200"
                  style={{ opacity: 0.28 + progress * 0.72 }}
                />

                <div
                  ref={trackRef}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={finishDrag}
                  onPointerCancel={finishDrag}
                  role="slider"
                  tabIndex={0}
                  aria-label={
                    locale === "az"
                      ? "E-poçtu açmaq üçün sağa sürüşdürün"
                      : "Swipe right to unlock email"
                  }
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress * 100)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
                      e.preventDefault();
                      setUnlocked(true);
                      triggerHaptic(25);
                    }
                  }}
                  style={{
                    transform: `translate3d(${rumbleX.toFixed(1)}px, ${rumbleY.toFixed(1)}px, 0)`,
                    boxShadow: dragging
                      ? `0 0 ${18 + progress * 28}px color-mix(in oklch, var(--cta-yellow) 60%, transparent)`
                      : undefined,
                  }}
                  className="relative flex h-[68px] w-full touch-none cursor-grab select-none items-center overflow-hidden rounded-full border border-cta-yellow/60 bg-surface p-1.5 shadow-inner active:cursor-grabbing"
                >
                  {/* Luminous yellow progress fill trail */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-1.5 left-1.5 rounded-full bg-gradient-to-r from-cta-yellow/30 to-cta-yellow/60"
                    style={{
                      width: `${Math.max(56 + dragX, 56)}px`,
                      transition: dragging ? "none" : "width 320ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />

                  {/* Centered swipe label (email stays hidden until swiped) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center pl-10 text-sm font-medium text-fg-muted"
                    style={{ opacity: Math.max(1 - progress * 1.5, 0) }}
                  >
                    {locale === "az"
                      ? "E-poçt üçün sürüşdürün →"
                      : "Swipe to reveal email →"}
                  </span>

                  {/* Glowing Yellow Thumb */}
                  <div
                    style={{
                      transform: `translate3d(${dragX}px, 0, 0) scale(${dragging ? 1.06 : 1})`,
                      transition: dragging
                        ? "none"
                        : "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)",
                      boxShadow: `0 0 ${12 + progress * 24}px color-mix(in oklch, var(--cta-yellow) 75%, transparent)`,
                    }}
                    className="relative z-10 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-cta-yellow text-cta-yellow-fg shadow-lg"
                  >
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-full bg-cta-yellow/35 blur-xl"
                />
                <div className="relative flex h-[68px] w-full items-center gap-1.5 rounded-full border border-cta-yellow/60 bg-surface p-1.5 shadow-inner">
                  <a
                    href={`mailto:${fullEmail}`}
                    className="flex h-full min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-cta-yellow px-4 text-[13px] font-semibold text-cta-yellow-fg shadow-md transition-all hover:brightness-105 sm:px-5 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{fullEmail}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={resetSlider}
                    aria-label={locale === "az" ? "Yenidən bağla" : "Lock again"}
                    className="flex h-[54px] w-[54px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-elevated text-fg-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <p className="text-xs text-fg-muted">
              {unlocked
                ? locale === "az"
                  ? "E-poçt göndərmək üçün klikləyin"
                  : "Click to send an email"
                : locale === "az"
                  ? "Sürüşdürün → klikləyin → yazın"
                  : "Swipe → click → send"}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
