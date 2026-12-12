export const auroraVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const auroraFragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uBaseColor;
  uniform vec3 uMidColor;
  uniform vec3 uGoldColor;
  uniform vec3 uRoseColor;
  uniform float uIntensity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.14;

    // Domain-warped silky liquid light waves
    vec2 p = vec2(uv.x * 3.4, uv.y * 2.2);
    p += uPointer * 0.22;

    vec2 q = vec2(
      fbm(p + vec2(0.0, t * 0.7)),
      fbm(p + vec2(5.2, -t * 0.55))
    );

    vec2 r = vec2(
      fbm(p + 2.4 * q + vec2(1.7, 9.2) + 0.35 * t),
      fbm(p + 2.4 * q + vec2(8.3, 2.8) - 0.28 * t)
    );

    float silk = fbm(p + 1.8 * r);
    float ribbonA = smoothstep(0.32, 0.78, sin(uv.x * 6.2831 + r.x * 3.6 + t) * 0.5 + 0.5);
    float ribbonB = smoothstep(0.45, 0.88, cos(uv.y * 4.5 - r.y * 3.1 - t * 0.8) * 0.5 + 0.5);

    // Soft vertical horizon envelope so light glows behind the pedestals
    float horizon = smoothstep(0.05, 0.48, uv.y) * (1.0 - smoothstep(0.56, 0.96, uv.y));
    float centerGlow = exp(-pow((uv.y - 0.44) * 2.8, 2.0));

    vec3 col = mix(uBaseColor, uMidColor, smoothstep(0.1, 0.7, uv.y) * 0.75 + silk * 0.25);
    col += uRoseColor * ribbonB * horizon * (0.28 + 0.22 * silk) * uIntensity;
    col += uGoldColor * ribbonA * centerGlow * (0.34 + 0.3 * silk) * uIntensity;

    // Delicate specular silk crest
    float crest = pow(max(0.0, ribbonA * ribbonB * silk), 2.4);
    col += vec3(1.0, 0.93, 0.82) * crest * horizon * 0.42 * uIntensity;

    // Subtle radial vignette around dome poles
    float vignette = smoothstep(0.0, 0.22, uv.y) * (1.0 - smoothstep(0.82, 1.0, uv.y));
    col = mix(uBaseColor * 0.85, col, 0.35 + 0.65 * vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const particleVertexShader = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aTint;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;

  varying float vAlpha;
  varying float vTint;

  void main() {
    vec3 pos = position;
    float t = uTime * aSpeed + aPhase;

    // Graceful helical floating drift
    pos.y = mod(pos.y + uTime * 0.08 * aSpeed, 4.4) - 0.1;
    pos.x += sin(t * 0.9) * 0.18 + uPointer.x * 0.12;
    pos.z += cos(t * 0.75) * 0.16 + uPointer.y * 0.08;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float twinkle = 0.55 + 0.45 * sin(uTime * 2.1 * aSpeed + aPhase * 6.2831);
    float heightFade = smoothstep(-0.05, 0.65, pos.y) * (1.0 - smoothstep(3.4, 4.3, pos.y));
    vAlpha = twinkle * heightFade;
    vTint = aTint;

    float size = aScale * (28.0 / max(1.2, -mvPosition.z)) * uPixelRatio;
    gl_PointSize = clamp(size, 1.5, 22.0);
  }
`;

export const particleFragmentShader = /* glsl */ `
  precision mediump float;

  varying float vAlpha;
  varying float vTint;

  uniform vec3 uColorA;
  uniform vec3 uColorB;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    // Soft glowing bokeh core + delicate halo
    float core = smoothstep(0.5, 0.0, d);
    float spark = pow(core, 2.6);
    float halo = pow(core, 1.2) * 0.35;

    vec3 col = mix(uColorA, uColorB, vTint);
    col += vec3(1.0, 0.96, 0.88) * spark * 0.65;

    gl_FragColor = vec4(col, (spark + halo) * vAlpha * 0.88);
  }
`;

export const causticVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const causticFragmentShader = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float angle = atan(p.y, p.x);
    float wave1 = sin(angle * 6.0 + uTime * 0.9 + r * 7.0) * 0.5 + 0.5;
    float wave2 = cos(angle * 4.0 - uTime * 0.65 - r * 5.0) * 0.5 + 0.5;
    float ring = smoothstep(0.18, 0.45, r) * (1.0 - smoothstep(0.55, 0.98, r));
    float caustic = pow(wave1 * wave2, 1.6) * ring;
    float center = (1.0 - smoothstep(0.0, 0.72, r)) * 0.35;

    float alpha = (caustic * 0.85 + center) * uOpacity;
    gl_FragColor = vec4(uColor * (1.1 + caustic * 0.8), alpha);
  }
`;
