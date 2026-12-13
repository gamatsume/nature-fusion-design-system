// Shinkai shaders. deep = the light's angle (uAngle) and strength (uGain) from the theme's Light tokens.
// Speeds, strengths and cell sizes are the effect's internal values.

export const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

export const FRAG_PHOTO = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform vec2 uRes;
uniform float uTime;
uniform float uRise;
uniform float uDpr;
uniform sampler2D uImg;
uniform vec2 uImgSize;
uniform vec3 uPage;   // the page's ground (the top edge blends into it)
uniform vec3 uWarm;   // warm color of the light motes

// the beam's place (share of x, top edge → bottom edge): the beam in the bundled photo
const float BEAM_TOP = 0.515;
const float BEAM_BOTTOM = 0.43;

float hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
             mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return v;
}

// the photo covers the field (sides cut when wider; when taller the bottom is cut, the surface stays at the top)
vec2 cover(vec2 uv){
  float ca = uRes.x / uRes.y, ia = uImgSize.x / uImgSize.y;
  vec2 s = ca > ia ? vec2(1.0, ia / ca) : vec2(ca / ia, 1.0);
  return vec2((1.0 - s.x) * 0.5, 0.0) + uv * s;
}

// warm light motes: out-of-focus round lights that sink slowly, sway and twinkle
float bokeh(vec2 px, float cell, float fall, float size, float density, float seed, float soft, float t){
  vec2 g = (px - vec2(sin(t * 0.07 + seed) * cell * 0.3, t * fall * cell)) / cell;
  vec2 id = floor(g);
  vec2 f = fract(g);
  float h = hash21(id + seed);
  if (h > density) return 0.0;
  vec2 pos = vec2(hash21(id + seed + 1.3), hash21(id + seed + 2.7)) * 0.6 + 0.2;
  float s = size * mix(0.6, 1.5, hash21(id + seed + 4.1)) * uDpr;
  float d = length((f - pos) * cell);
  float twinkle = 0.5 + 0.5 * sin(t * (0.3 + h * 0.9) + h * 50.0);
  return smoothstep(s, s * soft, d) * twinkle;
}

void main(){
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 px = uv * uRes;
  float t = uTime;
  float ia = uImgSize.x / uImgSize.y;

  // --- ripples: the photo bends a little, more near the surface
  float nearTop = 1.0 - smoothstep(0.0, 0.55, uv.y);
  vec2 q = uv * vec2(uRes.x / uRes.y, 1.0);
  vec2 w = vec2(fbm(q * vec2(2.5, 5.0) + vec2(t * 0.05, t * 0.03)),
                fbm(q * vec2(2.5, 5.0) + vec2(4.7 - t * 0.04, 1.3 + t * 0.02))) - 0.5;
  vec2 duv = uv + w * vec2(0.006, 0.01) * (0.35 + 1.3 * nearTop);
  vec2 tc = cover(duv);

  // --- the photo, edges softened a little
  vec3 base = mix(texture(uImg, tc).rgb, textureLod(uImg, tc, 1.5).rgb, 0.3);

  // --- glints: bright places twinkle, each on its own
  float lum = dot(base, vec3(0.299, 0.587, 0.114));
  float glint = smoothstep(0.2, 0.5, lum) * (1.0 - smoothstep(0.2, 0.5, tc.y));
  float flick = 0.55 + 0.9 * noise2(tc * vec2(90.0, 45.0) + vec2(t * 0.8, -t * 0.6));
  base *= 1.0 + glint * (flick - 1.0) * 0.9;

  // --- glow: three reduced copies of the photo spread light out from the bright places
  vec3 b1 = textureLod(uImg, tc, 3.0).rgb;
  vec3 b2 = textureLod(uImg, cover(duv + w * 0.03), 5.0).rgb;
  vec3 b3 = textureLod(uImg, cover(uv), 7.0).rgb;
  // only the bright places (dark water is not lifted)
  vec3 L = vec3(0.299, 0.587, 0.114);
  vec3 glow = b1 * smoothstep(0.1, 0.35, dot(b1, L)) * 0.9
            + b2 * smoothstep(0.07, 0.22, dot(b2, L)) * 1.3
            + b3 * smoothstep(0.06, 0.16, dot(b3, L)) * 1.2;

  // --- the beam: along the photo's beam, swaying slowly, breathing, with streaks flowing down
  float by = smoothstep(0.25, 1.0, tc.y);
  float bx = mix(BEAM_TOP, BEAM_BOTTOM, by) + sin(t * 0.13) * 0.006 + (fbm(vec2(tc.y * 3.0, t * 0.05)) - 0.5) * 0.025;
  float bw = mix(0.018, 0.11, by);
  float dx = (tc.x - bx) * ia;
  float shaft = exp(-dx * dx / (bw * bw))
              * smoothstep(0.2, 0.34, tc.y) * (1.0 - 0.6 * smoothstep(0.55, 1.0, tc.y));
  shaft *= 0.6 + 0.6 * fbm(vec2(tc.y * 2.0 - t * 0.1, t * 0.07));
  shaft *= 0.75 + 0.35 * noise2(vec2(dx * 35.0, tc.y * 3.0 - t * 0.15));
  vec3 beamTone = textureLod(uImg, vec2(0.48, 0.45), 6.0).rgb;
  beamTone = beamTone / max(max(beamTone.r, max(beamTone.g, beamTone.b)), 1e-3);

  // --- motes: large blurred ones in front, small ones behind
  float m = bokeh(px, 90.0 * uDpr, 0.05, 2.2, 0.28, 3.0, 0.15, t) * 0.7
          + bokeh(px, 46.0 * uDpr, 0.08, 1.2, 0.3, 11.0, 0.3, t)
          + bokeh(px, 170.0 * uDpr, 0.03, 6.0, 0.18, 29.0, 0.0, t) * 0.25;

  // --- a tall (portrait, SP) field: the band's text runs far up it, so the beam and the motes fade from the band down
  // (no lit pixel in the text boxes); 0 on a wide field (unchanged)
  float tall = 1.0 - smoothstep(0.8, 1.2, uRes.x / uRes.y);
  float band = tall * smoothstep(0.35, 0.6, uv.y);
  shaft *= 1.0 - 0.6 * band;
  m *= 1.0 - 0.85 * band;

  vec3 col = base + glow * 0.5 + beamTone * shaft * 0.12;
  col += uWarm * m * (0.18 + 0.9 * (shaft + glint * 2.0));

  // --- amount of light (--nf-rise): dark while melted, the light returns as the words form
  col *= mix(0.3, 1.0, uRise);
  // top edge: blends from the page's ground. Bottom: sunk a little under the band's text
  col = mix(uPage, col, smoothstep(0.0, 0.14, uv.y));
  // (tall field: sunk more, from higher up)
  col *= 1.0 - (0.35 + 0.15 * tall) * smoothstep(0.55 - 0.15 * tall, 1.0, uv.y);
  // film grain
  col += (hash21(px + fract(t * 7.0) * 113.0) - 0.5) * 0.03;
  o = vec4(col, 1.0);
}`;

export const FRAG_DEEP = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform vec2 uRes;    // drawing size (px)
uniform float uUnit;  // length unit: the scene's height (px)
uniform float uDpr;
uniform float uTime;
uniform float uRise;  // 0 = melted (dim light), 1 = formed
uniform vec3 uInk;    // water the light does not reach (near black)
uniform vec3 uDeep;   // deep navy
uniform vec3 uMid;    // blue of the light shafts
uniform vec3 uHigh;   // light blue near the surface
uniform vec3 uWhite;  // core of the light
uniform float uAngle; // light angle (rad, --nf-light-angle): tilts the fan's center
uniform float uGain;  // light strength (lightGain)

float hash1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
float hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise1(float x){
  float i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
             mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return v;
}

// caustics: a net of thin light lines that drifts and changes shape
float caustic(vec2 q, float t){
  vec2 w = q + vec2(fbm(q * 0.7 + vec2(t * 0.06, 0.0)), fbm(q * 0.7 + vec2(7.3, -t * 0.05))) * 1.6;
  float r1 = 1.0 - abs(noise2(w * 2.1) * 2.0 - 1.0);
  float r2 = 1.0 - abs(noise2(w * 3.9 + 11.0 + t * 0.03) * 2.0 - 1.0);
  return pow(r1, 7.0) * 0.75 + pow(r2, 10.0) * 0.55;
}

// one layer of marine snow: one particle per cell of the grid, sinking slowly and swaying
float snow(vec2 px, float cell, float fall, float size, float density, float seed, float t){
  vec2 g = (px - vec2(0.0, t * fall * cell)) / cell;
  vec2 id = floor(g);
  vec2 f = fract(g);
  float h = hash21(id + seed);
  if (h > density) return 0.0;
  vec2 pos = vec2(hash21(id + seed + 1.3), hash21(id + seed + 2.7)) * 0.7 + 0.15;
  pos.x += sin(t * 0.25 + h * 40.0) * 0.1;
  float s = size * mix(0.6, 1.6, pow(hash21(id + seed + 4.1), 3.0)) * uDpr;
  float d = length((f - pos) * cell);
  float dot1 = smoothstep(s, s * 0.2, d);
  float twinkle = 0.55 + 0.45 * sin(t * (0.4 + h * 1.3) + h * 60.0);
  return dot1 * twinkle * (0.25 + 0.75 * pow(hash21(id + seed + 5.9), 2.0));
}

// maps brightness to the color steps: dark down to black, only the brightest to white
vec3 ramp(float x){
  vec3 c = uInk;
  c = mix(c, uDeep, smoothstep(0.0, 0.14, x));
  c = mix(c, uMid, smoothstep(0.1, 0.45, x));
  c = mix(c, uHigh, smoothstep(0.42, 0.85, x));
  c = mix(c, uWhite, smoothstep(0.8, 1.25, x));
  return c;
}

void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;       // top to bottom
  vec2 p = vec2(px.x - uRes.x * 0.5, px.y) / uUnit; // center = 0, the scene's height = 1
  float t = uTime;
  float light = mix(0.18, 1.0, uRise) * uGain;

  // --- light shafts: a fan from the bright surface above the field
  vec2 d = p - vec2(0.0, -0.6);
  float dist = length(d);
  float ang = atan(d.x, d.y) - uAngle;
  // the surface's motion sways the shafts in bundles, more toward the bottom
  ang += (noise1(t * 0.05) - 0.5) * 0.04
       + (fbm(vec2(ang * 3.0, t * 0.045)) - 0.5) * 0.07
       + (noise2(vec2(ang * 7.0, dist * 1.5 - t * 0.12)) - 0.5) * 0.03 * smoothstep(0.3, 1.5, dist);
  float broad = fbm(vec2(ang * 4.0 + 3.0, t * 0.03));
  float bundle = fbm(vec2(ang * 13.0, t * 0.05 + dist * 0.12));
  float thread = noise2(vec2(ang * 42.0, t * 0.08 - dist * 0.25));
  float shafts = smoothstep(0.42, 0.78, broad) * 0.55
               + pow(smoothstep(0.42, 0.85, bundle), 1.6) * 0.75
               + pow(smoothstep(0.5, 0.95, thread), 2.0) * 0.4 * exp(-dist * 0.8);
  // each shaft's brightness breathes slowly
  shafts *= 0.45 + 0.9 * fbm(vec2(ang * 9.0 - 5.0, t * 0.07));
  float fan = exp(-ang * ang / (2.0 * 0.3 * 0.3));
  // deep sea: the shafts darken downward (nearly gone at the scene's bottom)
  float reach = exp(-max(p.y, 0.0) * 1.35);
  float rays = shafts * fan * reach;

  // --- the surface: the scene's top edge, finer farther away (seen at a slant from below)
  float sy = max(p.y, 0.0);
  float z = 1.0 / (0.16 + sy * 1.4);
  vec2 q = vec2(p.x * z * 0.9, z * 1.8);
  float caus = caustic(q, t);
  float band = smoothstep(0.5, 0.0, sy);
  float sun = exp(-p.x * p.x * 3.2) * exp(-sy * 3.2);
  float core = exp(-(p.x * p.x * 6.0 + (sy + 0.03) * (sy + 0.03) * 60.0));
  float surface = band * (0.05 + caus * (0.12 + 2.0 * sun)) + core * (0.6 + 1.4 * caus);

  // --- the water: a little bluer at the top, black below
  float water = exp(-sy * 2.2) * 0.1 * (0.5 + 0.5 * fan);

  float lum = (water + rays * 0.8 + surface) * light;
  // darker at the sides
  lum *= 1.0 - 0.55 * smoothstep(0.35, 1.0, abs(vUv.x - 0.5) * 2.0);

  // --- particles: brighter inside the shafts
  float motes = snow(px, 16.0 * uDpr, 0.35, 0.7, 0.5, 1.0, t) * 0.55
              + snow(px, 31.0 * uDpr, 0.22, 0.8, 0.45, 9.0, t) * 0.8
              + snow(px, 67.0 * uDpr, 0.12, 1.2, 0.35, 23.0, t);
  float litMotes = motes * (0.3 + 2.6 * (rays + surface * 0.6)) * mix(0.35, 1.0, uRise);

  vec3 col = ramp(lum) + mix(uHigh, uWhite, 0.4) * litMotes * 1.2;
  // a very weak grain that hides the banding of the color steps
  col += (hash21(px + fract(t * 7.0) * 113.0) - 0.5) * (2.0 / 255.0);
  o = vec4(col, 1.0);
}`;

/**
 * melt: the scene of the underwater photo, redrawn without a photo. The light melts and sways.
 * The frame: 2:1, covering the field, top aligned (photo's crop). From the source SRC a shaft goes down to the left;
 * the surface band, metaball glints (14 and 2 drops), breathing, domain warp, bokeh, motes, film grain.
 * Light as drawn (no --nf-light-angle); --nf-rise scales it 0.3–1.
 */
export const FRAG_MELT = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uRise;
uniform vec3 uInk;    // the water (navy, near black)
uniform vec3 uDeep;   // navy near the surface
uniform vec3 uMid;    // blue of the light shaft
uniform vec3 uHigh;   // light blue of the glow
uniform vec3 uWhite;  // core of the light
uniform vec3 uWarm;   // warm color of the glints
uniform vec3 uPage;   // the page's ground (the top edge blends into it)
uniform float uGlints; // 1 = the small lights round the source (balls, drops, discs); 0 = without them

const float A = 2.0;                 // the frame's aspect (width / height)
const vec2 SRC = vec2(0.515, 0.265); // the light source (place in the frame)

float hash1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
float hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise1(float x){
  float i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
             mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return v;
}

// a 2:1 frame covering the field (too wide: the sides are cut; too tall: the bottom is cut; the top stays)
vec2 frame(vec2 uv){
  float ca = uRes.x / uRes.y;
  vec2 s = ca > A ? vec2(1.0, A / ca) : vec2(ca / A, 1.0);
  return vec2((1.0 - s.x) * 0.5, 0.0) + uv * s;
}

// the field of one ball of light (inverse square of the distance). sq squashes it across / down
float ball(vec2 p, vec2 c, float r, vec2 sq){
  vec2 d = (p - c) * vec2(A, 1.0) * sq;
  return r * r / (dot(d, d) + 1e-6);
}

// glints around the source (metaballs): slowly circling balls whose fields add up, so near ones melt together
float goo(vec2 p, float t){
  float s = 0.0;
  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float k = hash1(fi);
    vec2 home = SRC + vec2((hash1(fi + 7.0) - 0.5) * mix(0.05, 0.11, k), -0.01 - k * 0.12);
    vec2 drift = vec2(sin(t * (0.18 + 0.08 * hash1(fi + 2.0)) + fi * 2.1),
                      cos(t * (0.22 + 0.08 * hash1(fi + 5.0)) + fi * 1.3)) * vec2(0.024, 0.008);
    float r = mix(0.004, 0.009, hash1(fi + 3.0)) * mix(1.0, 0.6, k)
            * (0.7 + 0.6 * noise1(t * 0.18 + fi * 4.0));
    s += ball(p, home + drift, r, vec2(0.8, 3.2));
  }
  // two drops of light, stretched down, dripping from the surface
  s += ball(p, vec2(0.512, 0.13 + sin(t * 0.15) * 0.008), 0.0045, vec2(2.6, 0.55));
  s += ball(p, vec2(0.534, 0.145 + cos(t * 0.13) * 0.008), 0.004, vec2(2.2, 0.6));
  return s;
}

// warm motes (bokeh): sink slowly, sway and twinkle
float bokeh(vec2 px, float cell, float fall, float size, float density, float seed, float soft, float t){
  vec2 g = (px - vec2(sin(t * 0.07 + seed) * cell * 0.3, t * fall * cell)) / cell;
  vec2 id = floor(g);
  vec2 f = fract(g);
  float h = hash21(id + seed);
  if (h > density) return 0.0;
  vec2 pos = vec2(hash21(id + seed + 1.3), hash21(id + seed + 2.7)) * 0.6 + 0.2;
  float s = size * mix(0.6, 1.5, hash21(id + seed + 4.1)) * uDpr;
  float d = length((f - pos) * cell);
  float twinkle = 0.5 + 0.5 * sin(t * (0.3 + h * 0.9) + h * 50.0);
  return smoothstep(s, s * soft, d) * twinkle;
}

void main(){
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 px = uv * uRes;
  vec2 f = frame(uv);
  float t = uTime;

  // --- melt: a slow domain warp over everything, stronger near the surface
  float nearTop = 1.0 - smoothstep(0.0, 0.5, f.y);
  vec2 wq = f * vec2(3.0, 4.5);
  vec2 warp = vec2(fbm(wq + vec2(t * 0.05, -t * 0.035)),
                   fbm(wq + vec2(5.2 - t * 0.04, 1.7 + t * 0.05))) - 0.5;
  vec2 g = f + warp * vec2(0.01, 0.016) * (0.4 + 1.2 * nearTop);

  // --- water: navy near black, its shading drifts slowly
  vec3 col = mix(uInk, uDeep, 0.25 * fbm(g * vec2(2.0, 3.0) + t * 0.012));

  // --- surface: the top band. Ripples finer further away (up); only near the source they shine
  float band = smoothstep(0.02, 0.1, g.y) * (1.0 - smoothstep(0.2, 0.3, g.y));
  float persp = 1.0 / (0.06 + g.y);
  vec2 rq = vec2((g.x - SRC.x) * A * persp * 1.8, persp * 4.5);
  rq += vec2(fbm(rq * 0.35 + t * 0.05), fbm(rq * 0.35 + 9.0 - t * 0.04)) * 1.1;
  float ridge = pow(1.0 - abs(noise2(rq + vec2(t * 0.08, 0.0)) * 2.0 - 1.0), 3.0)
              * smoothstep(0.3, 0.7, noise2(rq * vec2(0.6, 0.3) + 4.0 - t * 0.03));
  float sx = (g.x - SRC.x) * A;
  float near = exp(-sx * sx / 0.06) * exp(-pow(max(SRC.y - g.y, 0.0), 2.0) / 0.01);
  float ripple = ridge * band * (0.02 + 1.0 * near);
  col += mix(uMid, uHigh, near) * ripple * 0.2;
  // the band is faintly bright
  col += uDeep * 0.5 * band * (0.6 + 0.6 * fbm(vec2(g.x * 5.0 - t * 0.02, g.y * 9.0)));

  // --- glints: the melted balls and the ripple crests near the source join and part
  float field = goo(g, t) * uGlints + ridge * near * band * 1.3;
  float glint = smoothstep(0.55, 2.2, field);
  float sheen = min(field, 2.5) * 0.14;

  // --- core and glow: breathe slowly
  float pulse = 0.85 + 0.3 * noise1(t * 0.12);
  vec2 dc = (g - SRC) * vec2(A, 2.4);
  float dd = dot(dc, dc);
  float core = exp(-dd / 0.0016) * 0.75 * pulse;
  float halo = (exp(-dd / 0.003) * 0.6 + exp(-dd / 0.025) * 0.4 + exp(-sqrt(dd) / 0.22) * 0.16) * pulse;

  // --- shaft: from the source down to the left. It sways, its streaks flow, wider and fainter below
  float by = clamp((g.y - SRC.y) / (1.0 - SRC.y), 0.0, 1.0);
  float bx = mix(SRC.x, 0.39, by)
           + (fbm(vec2(g.y * 2.2 - t * 0.035, t * 0.025)) - 0.5) * 0.04 * by
           + sin(t * 0.11) * 0.004;
  float bw = mix(0.03, 0.12, sqrt(by));
  float dx = (g.x - bx) * A;
  float shaft = exp(-dx * dx / (bw * bw))
              * smoothstep(SRC.y - 0.04, SRC.y + 0.03, g.y)
              * (1.0 - 0.75 * smoothstep(0.35, 1.0, g.y));
  // a faint haze around the shaft
  shaft += exp(-dx * dx / (bw * bw * 6.0)) * 0.3
         * smoothstep(SRC.y - 0.02, SRC.y + 0.08, g.y) * (1.0 - 0.8 * smoothstep(0.3, 1.0, g.y));
  shaft *= 0.65 + 0.5 * fbm(vec2(g.y * 1.6 - t * 0.07, t * 0.04));
  shaft *= 0.75 + 0.4 * noise2(vec2(dx * 28.0, g.y * 2.5 - t * 0.12));

  // --- blurred light on the far surface (upper right)
  float smudge = 0.0;
  smudge += exp(-pow((g.x - 0.935) * A / 0.07, 2.0) - pow((g.y - 0.058 + sin(t * 0.05) * 0.004) / 0.018, 2.0));
  smudge += 0.45 * exp(-pow((g.x - 0.59) * A / 0.1, 2.0) - pow((g.y - 0.045) / 0.02, 2.0));
  smudge += 0.3 * exp(-pow((g.x - 0.86) * A / 0.12, 2.0) - pow((g.y - 0.0) / 0.02, 2.0));
  smudge *= 0.7 + 0.5 * fbm(vec2(g.x * 6.0 + t * 0.04, t * 0.03));

  // --- warm bokeh discs drifting under the source
  float disc = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 c = SRC + vec2(-0.03 + hash1(fi + 11.0) * 0.05, 0.03 + hash1(fi + 13.0) * 0.05)
           + vec2(sin(t * 0.09 + fi * 2.0), cos(t * 0.07 + fi * 3.0)) * 0.008;
    vec2 d = (g - c) * vec2(A, 1.0);
    float r = mix(0.004, 0.007, hash1(fi + 17.0));
    disc += smoothstep(r, r * 0.55, length(d)) * (0.5 + 0.5 * sin(t * 0.4 + fi * 7.0));
  }
  disc *= uGlints;

  // --- motes: large blurred ones in front, small ones behind
  float m = bokeh(px, 90.0 * uDpr, 0.05, 2.0, 0.22, 3.0, 0.15, t) * 0.7
          + bokeh(px, 46.0 * uDpr, 0.08, 1.1, 0.28, 11.0, 0.3, t)
          + bokeh(px, 170.0 * uDpr, 0.03, 6.0, 0.14, 29.0, 0.0, t) * 0.2;

  col += mix(uMid, uWhite, 0.15) * shaft * 0.4;
  col += uHigh * halo * 0.5 + mix(uHigh, uWarm, 0.7) * sheen * 0.5;
  col += uHigh * smudge * 0.22;
  col += uWarm * glint * 0.5;
  col += uWhite * core;
  col += uWarm * disc * 0.35;
  col += mix(uHigh, uWarm, 0.6) * m * (0.12 + 0.9 * (shaft + halo));

  // --- amount of light (--nf-rise): dim while melted, back as it forms
  col *= mix(0.3, 1.0, uRise);
  // top edge: blends from the page's ground. Bottom: sunk a little (the text of the band over it)
  col = mix(uPage, col, smoothstep(0.0, 0.1, uv.y));
  col *= 1.0 - 0.3 * smoothstep(0.55, 1.0, uv.y);
  // film grain
  col += (hash21(px + fract(t * 7.0) * 113.0) - 0.5) * 0.025;
  o = vec4(col, 1.0);
}`;
