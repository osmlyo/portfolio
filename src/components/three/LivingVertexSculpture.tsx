"use client";

import * as React from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { usePortfolioStore } from "@/stores/usePortfolioStore";

interface LivingVertexSculptureProps {
  variant?: "living-bust" | "cyber-torus" | "orbital-rig";
  standalone?: boolean;
}

export function LivingVertexSculpture(_props: LivingVertexSculptureProps) {
  const { scene } = useGLTF("/models/rick.glb");
  const shaderMode = usePortfolioStore((s) => s.shaderMode);

  const clayMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c6d4cc",
        roughness: 0.62,
        metalness: 0.04,
      }),
    [],
  );

  const wireMat = React.useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#1f8a5b",
        roughness: 0.5,
        wireframe: true,
      }),
    [],
  );

  // Normalize height to 2.85 units and center Rick's HEAD at (0, 0, 0)
  const { normalized, originals } = React.useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.85 / maxDim;

    // Position the upper ~82% of the model (Rick's head) at y = 0
    const headY = box.min.y + size.y * 0.80;
    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -headY * scale,
      -center.z * scale,
    );

    const origMap = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        origMap.set(child, child.material);
      }
    });

    return { normalized: clone, originals: origMap };
  }, [scene]);

  React.useEffect(() => {
    return () => {
      clayMat.dispose();
      wireMat.dispose();
    };
  }, [clayMat, wireMat]);

  React.useEffect(() => {
    originals.forEach((origMat, mesh) => {
      if (shaderMode === "clay") {
        mesh.material = clayMat;
      } else if (shaderMode === "wireframe") {
        mesh.material = wireMat;
      } else {
        mesh.material = origMat;
      }
    });
  }, [shaderMode, originals, clayMat, wireMat]);

  return <primitive object={normalized} />;
}

useGLTF.preload("/models/rick.glb");
