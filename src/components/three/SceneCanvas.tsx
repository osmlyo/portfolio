"use client";

import * as React from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { LivingVertexSculpture } from "./LivingVertexSculpture";
import { usePortfolioStore } from "@/stores/usePortfolioStore";

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export function SceneCanvas() {
  const quality = usePortfolioStore((s) => s.quality);
  const setQuality = usePortfolioStore((s) => s.setQuality);
  const webglSupported = usePortfolioStore((s) => s.webglSupported);
  const setWebglSupported = usePortfolioStore((s) => s.setWebglSupported);
  const contextLost = usePortfolioStore((s) => s.contextLost);
  const setContextLost = usePortfolioStore((s) => s.setContextLost);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  React.useEffect(() => {
    setWebglSupported(detectWebGL());
  }, [setWebglSupported]);

  if (!webglSupported || contextLost) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[12%] top-[20%] h-[380px] w-[380px] rounded-full bg-accent-soft blur-[90px]" />
      </div>
    );
  }

  const dpr: [number, number] =
    quality === "high" ? [1, 1.75] : quality === "medium" ? [1, 1.4] : [1, 1.15];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    >
      <Canvas
        dpr={dpr}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{ position: [0, 0.08, 4.9], fov: 40, near: 0.1, far: 100 }}
        gl={{ antialias: quality !== "low", alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          dom.addEventListener("webglcontextrestored", () => {
            setContextLost(false);
          });
        }}
      >
        <PerformanceMonitor
          onDecline={() => {
            if (quality === "high") setQuality("medium");
            else if (quality === "medium") setQuality("low");
          }}
        />
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 5]} intensity={1.35} />
        <directionalLight position={[-4, 2, 3]} intensity={0.55} color="#8fe3b2" />
        <directionalLight position={[0, -3, -3]} intensity={0.4} color="#c5e8f2" />
        <LivingVertexSculpture />
      </Canvas>
    </div>
  );
}
