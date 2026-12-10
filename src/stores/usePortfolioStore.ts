"use client";

import { create } from "zustand";

export type ShaderMode = "final" | "clay" | "wireframe";
export type QualityTier = "high" | "medium" | "low";
export type ThemeMode = "dark" | "light";
export type SectionId = "hero" | "about" | "work" | "education" | "skills" | "contact";

interface PortfolioState {
  shaderMode: ShaderMode;
  quality: QualityTier;
  theme: ThemeMode;
  reducedMotion: boolean;
  activeSection: SectionId;
  scrollProgress: number;
  pointer: { x: number; y: number };
  commandOpen: boolean;
  webglSupported: boolean;
  contextLost: boolean;
  activeProjectSlug: string | null;

  setShaderMode: (mode: ShaderMode) => void;
  setQuality: (quality: QualityTier) => void;
  setTheme: (theme: ThemeMode) => void;
  setReducedMotion: (reduced: boolean) => void;
  setActiveSection: (section: SectionId) => void;
  setScrollProgress: (progress: number) => void;
  setPointer: (x: number, y: number) => void;
  setCommandOpen: (open: boolean) => void;
  setWebglSupported: (supported: boolean) => void;
  setContextLost: (lost: boolean) => void;
  setActiveProjectSlug: (slug: string | null) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  shaderMode: "final",
  quality: "high",
  theme: "light",
  reducedMotion: false,
  activeSection: "hero",
  scrollProgress: 0,
  pointer: { x: 0, y: 0 },
  commandOpen: false,
  webglSupported: true,
  contextLost: false,
  activeProjectSlug: null,

  setShaderMode: (shaderMode) => set({ shaderMode }),
  setQuality: (quality) => set({ quality }),
  setTheme: (theme) => set({ theme }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setPointer: (x, y) => set({ pointer: { x, y } }),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setContextLost: (contextLost) => set({ contextLost }),
  setActiveProjectSlug: (activeProjectSlug) => set({ activeProjectSlug }),
}));
