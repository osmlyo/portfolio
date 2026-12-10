# 40 · Three.js & React Three Fiber

- **MUST** mount a single persistent `<Canvas>` in client-only `SceneRoot` (`dynamic(..., { ssr: false })`).
  - *Why:* Multiple WebGL contexts crash mobile Safari and waste VRAM.
- **MUST** use `frameloop="demand"` when idle and trigger `invalidate()` on scroll/pointer/animation ticks.
- **MUST NOT** allocate `new THREE.Vector3()`, geometries, or materials inside `useFrame`. Reuse module/ref instances.
- **MUST** dispose dynamically created geometries, materials, and textures on unmount.
- **MUST** keep GLSL shaders in `shaders/**/*.glsl` with typed uniforms; never inline large shader strings.
- **MUST** respect quality tiers (`high | medium | low`) and provide a CSS/SVG fallback when WebGL is unavailable or context is lost.
- **Good:** `const tmpVec = new THREE.Vector3(); useFrame(() => { tmpVec.set(x, y, z); mesh.position.lerp(tmpVec, 0.08); });`
- **Bad:** `useFrame(() => { mesh.position.lerp(new THREE.Vector3(x, y, z), 0.08); });`
