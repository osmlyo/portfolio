uniform float uTime;
uniform float uMode; // 0 = Final Porcelain & Emerald, 1 = Soft Sage Clay, 2 = Botanical Wireframe
uniform float uIsLight;

varying vec3 vNormal;
varying vec3 vViewPos;
varying vec3 vWorldPos;
varying float vDisplacement;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewPos);
  vec3 L1 = normalize(vec3(2.4, 3.2, 2.8));
  vec3 L2 = normalize(vec3(-2.4, -1.0, 2.0));

  float ndotl1 = max(dot(N, L1), 0.0);
  float ndotl2 = max(dot(N, L2), 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 H = normalize(L1 + V);
  float spec = pow(max(dot(N, H), 0.0), 48.0);

  // Mode 0: Apple-inspired Luminous Porcelain White + Fresh Botanical Green
  vec3 porcelainLight = mix(vec3(0.89, 0.96, 0.92), vec3(0.99, 1.0, 0.995), ndotl1 * 0.7 + 0.3);
  vec3 porcelainDark = mix(vec3(0.11, 0.18, 0.15), vec3(0.22, 0.36, 0.29), ndotl1);
  vec3 base = mix(porcelainDark, porcelainLight, uIsLight);

  vec3 freshMint = vec3(0.45, 0.84, 0.66);
  vec3 botanicalEmerald = vec3(0.14, 0.62, 0.42);
  vec3 rimTint = mix(freshMint, botanicalEmerald, smoothstep(-0.14, 0.18, vDisplacement));

  vec3 finalColor = mix(base, rimTint, fresnel * 0.58)
    + freshMint * ndotl2 * 0.16
    + vec3(1.0) * spec * 0.55;

  // Mode 1: Clean Studio Ceramic Sage Clay
  float clayDiff = ndotl1 * 0.72 + 0.28;
  float cavity = smoothstep(-0.20, 0.18, vDisplacement);
  vec3 clayTone = mix(vec3(0.70, 0.79, 0.74), vec3(0.84, 0.90, 0.86), cavity) * clayDiff;
  vec3 clayColor = clayTone + vec3(0.96, 0.99, 0.97) * fresnel * 0.22 + vec3(1.0) * spec * 0.14;

  // Mode 2: Minimal Botanical Wireframe
  vec3 wireBg = mix(vec3(0.09, 0.14, 0.12), vec3(0.95, 0.99, 0.97), uIsLight);
  vec3 wireColor = mix(wireBg, botanicalEmerald, 0.45 + fresnel * 0.5);

  vec3 outColor = finalColor;
  if (uMode > 0.5 && uMode < 1.5) {
    outColor = clayColor;
  } else if (uMode >= 1.5) {
    outColor = wireColor;
  }

  gl_FragColor = vec4(outColor, 1.0);
}
