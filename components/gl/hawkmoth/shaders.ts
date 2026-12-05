export const surfaceVertex = /* glsl */ `
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const surfaceFragment = /* glsl */ `
uniform vec3 uTint;
uniform vec3 uLightDir;
uniform float uBrightness;
uniform float uNormalStrength;
uniform float uReveal;
varying vec3 vNormal;

void main() {
  vec3 n = normalize(vNormal);
  float diff = max(dot(n, normalize(uLightDir)), 0.0);
  vec3 color = clamp(diff * uBrightness + n * uNormalStrength + 0.5, 0.15, 0.995) * uTint;

  float height = n.y * 0.5 + 0.5;
  float visible = step(uReveal, height);
  float band = smoothstep(uReveal - 0.05, uReveal, height)
             - smoothstep(uReveal, uReveal + 0.05, height);
  color = mix(color, vec3(0.5, 0.8, 0.2), band);

  gl_FragColor = vec4(color, visible);
}`;

export const quadVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

export const asciiFragment = /* glsl */ `
uniform sampler2D tDiffuse;
uniform sampler2D tMouseTrail;
uniform sampler2D tAtlas;
uniform vec2 uResolution;
uniform float uGranularity;
uniform float uCharactersLimit;
uniform float uTime;
uniform bool uMatrix;
uniform vec3 uColor;
uniform vec3 uAccentColor;
uniform float uInkGain;
uniform bool uInvert;
varying vec2 vUv;

float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

void main() {
  vec2 division = uResolution / uGranularity;
  vec2 cell = 1.0 / division;
  vec2 uv = cell * (floor(vUv / cell) + 0.5);
  float trail = texture2D(tMouseTrail, vUv).r;

  if (uMatrix) {
    float column = fract(sin(uv.x) * 123456.789);
    uv.y = fract(uv.y + uTime * abs(column));
  }

  vec4 source = texture2D(tDiffuse, uv);
  float gray = luma(source.rgb);

  vec2 px = 1.0 / uResolution;
  float dx = luma(texture2D(tDiffuse, uv + vec2(px.x, 0.0)).rgb)
           - luma(texture2D(tDiffuse, uv - vec2(px.x, 0.0)).rgb);
  float dy = luma(texture2D(tDiffuse, uv + vec2(0.0, px.y)).rgb)
           - luma(texture2D(tDiffuse, uv - vec2(0.0, px.y)).rgb);
  float edge = smoothstep(0.01, 0.25, length(vec2(dx, dy)));

  float baseIndex = floor(gray * (uCharactersLimit - 1.0));
  float trailIndex = floor(trail * (uCharactersLimit - 1.0));
  float index = mix(baseIndex, trailIndex, step(0.1, trail) * edge);

  vec2 atlasUv = mod(vUv * (division / 16.0), 1.0 / 16.0);
  atlasUv.y -= 1.0 / 16.0;
  atlasUv += vec2(mod(index, 16.0), -floor(index / 16.0)) / 16.0;
  float glyph = texture2D(tAtlas, atlasUv).r;

  vec3 ink = uColor * glyph * min(gray * uInkGain, 1.0);
  float alpha = ink == vec3(0.0) ? 0.0 : source.a;
  vec3 tone = ink * alpha;
  if (uInvert) tone = 1.0 - tone;
  vec3 color = mix(tone, uAccentColor, trail * glyph * edge * alpha);

  gl_FragColor = vec4(color, 1.0);
}`;

export const trailFragment = /* glsl */ `
#define COUNT 40
#define PIXELS 80.0
uniform vec2 uTrail[COUNT];
uniform float uTrailStrength[COUNT];
uniform float uVelocity;
varying vec2 vUv;

void main() {
  vec2 uv = floor(vUv * PIXELS) / PIXELS;
  float total = 0.0;
  for (int i = 0; i < COUNT; i++) {
    float age = 1.0 - float(i) / float(COUNT);
    float radius = uVelocity * 0.025 * age;
    float blob = 1.0 - smoothstep(radius - 0.02, radius + 0.02, length(uv - uTrail[i]));
    total += blob * uTrailStrength[i] * age;
  }
  total = clamp(total, 0.0, 1.0);
  gl_FragColor = vec4(vec3(total), total * uVelocity);
}`;
