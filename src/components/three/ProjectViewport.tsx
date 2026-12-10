"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { ShaderModeSwitch } from "@/components/ui-custom/ShaderModeSwitch";

const RickCanvas = dynamic(
  () =>
    import("@react-three/fiber").then(async ({ Canvas }) => {
      const [{ OrbitControls }, { LivingVertexSculpture }] = await Promise.all([
        import("@react-three/drei"),
        import("./LivingVertexSculpture"),
      ]);
      return function InlineRickCanvas() {
        return (
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0.12, 0.04, 1.52], fov: 35 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.95} />
            <directionalLight position={[4, 6, 5]} intensity={1.55} />
            <directionalLight position={[-4, 2, 3]} intensity={0.65} color="#8fe3b2" />
            <directionalLight position={[0, -3, -4]} intensity={0.45} color="#c5e8f2" />
            <React.Suspense fallback={null}>
              <LivingVertexSculpture standalone />
            </React.Suspense>
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              enableDamping
              dampingFactor={0.08}
              autoRotate={false}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 1.75}
            />
          </Canvas>
        );
      };
    }),
  { ssr: false },
);

export function ProjectViewport() {
  return (
    <div className="apple-card relative aspect-square w-full cursor-grab overflow-hidden rounded-[32px] active:cursor-grabbing">
      <RickCanvas />
      <div className="pointer-events-none absolute left-5 top-4 font-mono text-[10px] uppercase tracking-widest text-fg-muted">
        Drag to orbit · 360°
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <ShaderModeSwitch />
      </div>
    </div>
  );
}
