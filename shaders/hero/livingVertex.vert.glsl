uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform float uMorph;

varying vec3 vNormal;
varying vec3 vViewPos;
varying vec3 vWorldPos;
varying float vDisplacement;

float harmonicWave(vec3 p, float t) {
  float w1 = sin(p.x * 2.6 + t * 0.9) * cos(p.y * 2.4 - t * 0.7);
  float w2 = sin(p.z * 3.1 + t * 0.6) * 0.5;
  float w3 = cos((p.x + p.y + p.z) * 2.0 + t * 0.5) * 0.35;
  return (w1 + w2 + w3) * 0.14;
}

void main() {
  vec3 pos = position;
  float wave = harmonicWave(pos, uTime) * (0.65 + uMorph * 0.85);
  float pointerPull = (pos.x * uPointer.x + pos.y * uPointer.y) * 0.08;
  float disp = wave + pointerPull;

  pos += normal * disp;

  vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
  vec4 mvPosition = viewMatrix * worldPosition;

  vNormal = normalize(normalMatrix * normal);
  vViewPos = -mvPosition.xyz;
  vWorldPos = worldPosition.xyz;
  vDisplacement = disp;

  gl_Position = projectionMatrix * mvPosition;
}
