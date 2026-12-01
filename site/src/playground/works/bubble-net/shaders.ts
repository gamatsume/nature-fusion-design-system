// From kuzira-bubble-net by Koon Katakuri (https://github.com/gamatsume/kuzira-bubble-net, commit 19bdb76), src/demos/WhaleRipple.tsx (shaders). License: MIT (this repository's LICENSE; the version taken into this repository).
// Changed: the last lines of RENDER (tint and highlight from theme roles in place of the tint and white; the brightness cap uLumMax).

export const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

export const MAX_DROPS = 16;
export const MAX_PIXELS = 1920 * 1080;

export const SIM = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uAspect;
uniform float uDamping;
uniform vec4 uDrops[${MAX_DROPS}];
uniform int uDropCount;
void main(){
  vec2 s = texture(uState, vUv).rg;
  float n = texture(uState, vUv + vec2(uTexel.x, 0.0)).r
          + texture(uState, vUv - vec2(uTexel.x, 0.0)).r
          + texture(uState, vUv + vec2(0.0, uTexel.y)).r
          + texture(uState, vUv - vec2(0.0, uTexel.y)).r;
  float h = (n * 0.5 - s.g) * uDamping;
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (i >= uDropCount) break;
    vec2 d = vUv - uDrops[i].xy;
    d.x *= uAspect;
    float f = max(0.0, 1.0 - length(d) / uDrops[i].z);
    h += (0.5 - 0.5 * cos(f * 3.14159265)) * uDrops[i].w;
  }
  o = vec4(h, s.r, 0.0, 1.0);
}`;

export const RENDER = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uAspect;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform sampler2D uWhaleTex; // ポリゴンのクジラを描いたレイヤー（色は光の足し算、アルファは面の覆い）
uniform sampler2D uBubbleTex; // クジラが吐いた泡のレイヤー（R: 光る量, G: 泡の濃さ）
uniform float uAmbient;      // 背景の泡の輪（クジラと無関係に、輪の上に散らばる泡）
uniform vec2 uPx;            // 1 ピクセル（uv）
uniform float uHalation;     // 光のにじみ（ハレーション）
uniform float uSunCore;      // 太陽の芯の強さ
uniform float uDirect;       // 直射光（太陽・光の筋）の移ろい
// コントローラーから調整する値（1.0 が標準）
uniform float uBubbleTime;   // 泡の時間（泡の速さを積算したもの）
uniform float uGrain;        // ノイズの強さ
uniform float uGrainSize;    // 粒の大きさ（px）
uniform float uBubbleAmount; // 泡の出方
uniform float uBubbleSize;   // 泡の大きさ
uniform float uBubbleContrast; // 大小の強弱
uniform float uLight;        // 光の強さ
uniform float uRays;         // 光の筋
uniform float uSurface;      // 水面の模様
uniform float uWindowSize;   // 光の円の大きさ
uniform float uMotes;        // 漂う微粒子
uniform float uContrast;     // コントラスト
uniform float uSaturation;   // 彩度（0 = モノクロ）
uniform vec3 uMid;           // tint (theme role) for the darks and mid tones
uniform vec3 uHigh;          // highlights (theme role)
uniform float uLumMax;       // brightness cap (LUM_MAX)
uniform vec2 uCenter;        // 光源（構図の中心）の位置
uniform float uSpiral;       // らせんの開き
uniform float uSpinAngle;    // らせんの回転角（回転の速さを積算したもの）
uniform float uVignette;     // 周辺減光
uniform float uShimmer;      // 光の揺らぎ
uniform float uShimmerTime;  // 揺らぎの時間（揺らぎの速さを積算したもの）
// 水深と太陽から決まる光（JS 側で計算して渡す。水深 8m を 1.0 とする）
uniform float uDepthLight;   // 届く光の量（深いほど減衰する）
uniform float uEdgeSoft;     // 光の円の縁のぼけ（深いほど散乱でぼける）
uniform float uSurfScale;    // 水面の模様の細かさ（深いほど遠く、細かく見える）
uniform float uSurfContrast; // 水面の模様の濃さ
uniform float uRayReach;     // 光の筋の届く長さ
uniform float uRayGain;      // 光の筋の強さ
uniform float uHaze;         // 水の霞
uniform float uSunSpread;    // 太陽のにじみの広がり（前方散乱）
uniform vec2 uSunOff;        // 光の円の中での太陽の位置（太陽の高さと方角から）

float H(vec2 uv){ return texture(uState, uv).r; }

// レイヤーを柔らかく読む（中心 + 周囲 8 方向）。線や泡の輪郭をフィルムに写ったように丸める
vec4 softTap(sampler2D t, vec2 uv, vec2 r){
  vec4 s = texture(t, uv) * 0.36;
  s += (texture(t, uv + vec2(r.x, 0.0)) + texture(t, uv - vec2(r.x, 0.0))
      + texture(t, uv + vec2(0.0, r.y)) + texture(t, uv - vec2(0.0, r.y))) * 0.1;
  s += (texture(t, uv + r * 0.7) + texture(t, uv - r * 0.7)
      + texture(t, uv + vec2(r.x, -r.y) * 0.7) + texture(t, uv + vec2(-r.x, r.y) * 0.7)) * 0.06;
  return s;
}
// 光のにじみ（明るいところのまわりに広がる）
vec4 haloTap(sampler2D t, vec2 uv, vec2 r){
  vec4 s = vec4(0.0);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7853982 + 0.39;
    s += texture(t, uv + vec2(cos(a), sin(a)) * r);
  }
  return s / 8.0;
}

vec2 rot(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c*v.x - s*v.y, s*v.x + c*v.y); }

float hash1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
float noise1(float x){
  float i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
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

// 見上げた水面の中心から、放射状に降りてくる光の筋。細い筋が束になり、奥で霞にほどける。
// 角度のノイズはすべて円周上の座標（cos, sin）で取り、角度の継ぎ目が出ないようにする
float rays(vec2 p, float t, float st){
  float dist = length(p);
  vec2 cs0 = p / max(dist, 1e-4);
  // 揺らぎ: 筋ごとに違うリズムでゆっくり左右に揺れ、根元から先へ向かってわずかにうねる
  float sway = (fbm(cs0 * 1.6 + vec2(st * 0.11, -st * 0.08)) - 0.5) * 0.07
             + (noise2(cs0 * 6.0 + vec2(dist * 2.2 - st * 0.5, st * 0.3)) - 0.5) * 0.04 * smoothstep(0.1, 0.7, dist);
  vec2 cs = rot(cs0, sway * uShimmer);
  float broad = fbm(cs * 3.0 + t * 0.03);
  float fine = fbm(cs * 18.0 - t * 0.06) * 0.6 + fbm(cs * 41.0 + t * 0.09) * 0.4;
  float r = smoothstep(0.35, 0.75, broad) * 0.55 + pow(smoothstep(0.4, 0.85, fine), 2.0) * 0.75;
  // ごく細い光の糸。根元ほどはっきりし、揺らぎに合わせてきらめく
  float thread = noise2(cs * 95.0 + vec2(st * 0.12, -st * 0.1)) * noise2(cs * 57.0 - vec2(st * 0.08, st * 0.14) + 3.0);
  r += pow(smoothstep(0.35, 0.8, thread), 2.5) * 0.5 * exp(-dist * 1.2 / uRayReach) * min(uShimmer, 1.5);
  // 明滅: 筋ごとに明るさがゆっくり呼吸する（規則的な点滅にはしない）
  float breathe = fbm(cs * 11.0 + vec2(st * 0.23, -st * 0.19));
  r *= mix(1.0, 0.35 + 1.3 * breathe, 0.7 * min(uShimmer, 1.5));
  r *= 0.55 + 0.45 * fbm(cs * 3.0 + vec2(dist * 3.5 - t * 0.3));
  return r * exp(-dist * 1.5 / uRayReach);
}

// 泡の輪 1 層ぶん。円周に K 個の泡が並び、浮き上がりながら（見上げているので中心へ寄りながら）
// 縮んで、揺れて、溶けて、また生まれる。
// sizeScale: 泡の大きさ, blurBias: 手前ほどボケる（被写界深度）, heroes: ごく稀な大きな泡を混ぜるか。
// out: 光る量 / 泡の濃さ
vec2 bubbleLayer(vec2 p, float K, float R0, float speed, float seed, float t, float sizeScale, float blurBias, float heroes){
  // 全層で同じ向きに回す（らせんの継ぎ目を揃える）
  vec2 pr = rot(p, -uSpinAngle - seed * 0.04);
  float cellF = atan(pr.y, pr.x) / 6.2831853 * K;
  float ci = floor(cellF);
  float glowSum = 0.0, body = 0.0;
  for (int k = -1; k <= 1; k++) {
    float idx = ci + float(k);
    float id = mod(idx, K);
    float h1 = hash1(id * 1.37 + seed * 11.0);
    float h2 = hash1(id * 2.91 + seed * 7.0);
    float h3 = hash1(id * 5.17 + seed * 3.0);
    float h4 = hash1(id * 8.03 + seed * 5.0);
    // 小さな泡が大半。大きな泡はわずかで、ごく稀にひときわ大きな泡が混ざる
    float big = pow(h4, 1.0 + 1.6 * uBubbleContrast);
    float hero = heroes * smoothstep(0.955, 0.975, h4 + (uBubbleContrast - 1.0) * 0.03) * min(uBubbleContrast, 1.5);
    // 大きな泡ほどゆっくり上る
    float life = fract(t * speed * (0.7 + 0.6 * h1) * (1.0 - 0.25 * big - 0.3 * hero) + h2);
    float a = (idx + 0.5 + (h3 - 0.5) * 0.8 * (1.0 - hero)) / K * 6.2831853;
    // らせん: 円周を一周するあいだに半径が広がる。外側の端がいま泡を吐いているところ
    float fr = id / K;
    float r = R0 * (1.0 + 0.38 * uSpiral * (fr - 0.5)) * (1.0 - 0.4 * life) + (h1 - 0.5) * 0.07;
    float size = mix(0.007, 0.05, big) * sizeScale * (1.0 - 0.45 * life) * (0.75 + 0.45 * fr);
    size *= (1.0 + hero * 0.6) * uBubbleSize;
    vec2 c = r * vec2(cos(a), sin(a));
    c += vec2(sin(t * 1.3 + h3 * 6.28), cos(t * 1.1 + h1 * 6.28)) * 0.006;
    vec2 q = pr - c;
    float d = length(q);
    // 大きな泡ほど、ぷるぷると歪む
    float th = atan(q.y, q.x);
    float jelly = big + hero * 0.5;
    d *= 1.0 + (sin(th * 2.0 + t * 1.9 + h1 * 6.28) * 0.04 * hero
              + sin(th * 3.0 + t * 2.7 + h1 * 6.28) * 0.06
              + sin(th * 5.0 - t * 3.3 + h3 * 6.28) * 0.03) * jelly;
    // 被写界深度: 大きい（手前の）泡ほど縁が太くボケて、暗くなる
    float blur = blurBias * (0.2 + big * 1.1) + hero * 0.3;
    float w0 = max(size * 0.18, 0.0024);
    float w = w0 + blur * 0.01;
    float energy = pow(w0 / w, 0.7) * (1.0 + hero * 0.35);
    // 輪の粗密: 泡の群れと隙間、ところどころに濃い泡の柱
    float clump = smoothstep(0.22, 0.55, noise1(fr * 9.0 + seed * 5.0 + t * 0.04) + (uBubbleAmount - 1.0) * 0.4);
    clump = max(clump, smoothstep(0.75, 0.95, noise1(fr * 23.0 + seed * 2.0)) * 1.4);
    // 吐いたばかりの外側の端は濃く、古い内側の端ほど薄れていく
    clump *= (0.3 + 0.7 * smoothstep(0.0, 0.55, fr)) * min(uBubbleAmount * 2.0, 1.0);
    // 膨らんで生まれ、上りきる前にほどける
    float env = smoothstep(0.0, 0.18, life) * (1.0 - smoothstep(0.5, 1.0, life)) * clump;
    // ほどけるほど、粒の穴があいていく
    float holes = smoothstep(0.35, 0.65, noise2(pr * 140.0 + id * 7.0 + t * 0.6) + env * 0.55);
    // 縁は光の来る側（中心向き）ほど明るい
    float facing = 0.35 + 0.65 * smoothstep(-0.4, 1.0, dot(q / max(d, 1e-4), -normalize(c)));
    float ring = exp(-pow((d - size) / w, 2.0)) * facing * energy;
    float fill = 1.0 - smoothstep(size * 0.55, size + blur * 0.01, d);
    vec2 hp = c - normalize(c) * size * 0.5;
    float spot = exp(-length(pr - hp) / (size * 0.12 + blur * 0.004)) * energy;
    // 小さな泡は輪郭より「光の点」として瞬く
    float tiny = 1.0 - smoothstep(0.006, 0.014, size);
    spot *= 1.0 + tiny * (0.8 + 0.6 * sin(t * 6.0 + h3 * 40.0)) * uBubbleContrast;
    // 大きな泡は、反対側の内縁にもう一つ淡い反射が入り、身体がうっすら透ける
    float facing2 = smoothstep(0.2, 1.0, dot(q / max(d, 1e-4), normalize(c)));
    float ring2 = exp(-pow((d - size * 0.8) / (w * 1.4), 2.0)) * facing2 * energy * hero;
    glowSum += (ring * 0.95 + ring2 * 0.35 + fill * (0.08 + hero * 0.1) + spot * 0.8) * env * holes;
    body += fill * env;
  }
  return vec2(glowSum, body);
}

vec2 hash22(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// 水面を下から見上げた明るさ。
// 向きと波長の違う波をいくつも重ねた面（実際の海面と同じ考え方）。模様は流れず、波の重なりでその場できらめく。
// 波の面ごとに、空（太陽）が映るか、傾きすぎて水面の裏で反射する（暗い）かが決まり、
// 光が集まる凹みには細い光の線が出る
float surfaceLight(vec2 q, float t){
  vec2 grad = vec2(0.0);
  float lap = 0.0;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float ang = 0.6 + (hash1(fi * 3.17 + 1.0) - 0.5) * 2.6;        // 風向きのまわりに散らばる
    vec2 d = vec2(cos(ang), sin(ang));
    float lam = mix(0.28, 1.5, pow(hash1(fi * 7.73 + 2.0), 1.3));    // 波長
    float k = 6.2831853 / lam;
    float w = sqrt(9.8 * k) * 0.16;                                  // 深水波の分散関係（長い波ほど速い）
    float a = 0.085 / k;                                             // 波の険しさは波長によらずほぼ一定
    float ph0 = hash1(fi * 1.31) * 6.2831853;
    // 高さ方向（Z）の変化:
    // 1) うねりの群れ: 波の高さがゆっくり膨らんでは萎む（模様が生まれては消える）
    float grp = 0.45 + 0.55 * (0.5 + 0.5 * sin(t * (0.11 + 0.17 * hash1(fi * 5.9)) + ph0 * 2.0));
    // 2) 定在波: 逆向きの波と重なり、その場で山と谷が入れ替わる（流れずに上下する）
    float stand = 0.35 * hash1(fi * 9.13 + 4.0);
    float sx = dot(d, q) * k + ph0;
    float wt = w * t;
    // 進む波 (1 - stand) + その場で上下する波 stand
    float cx = cos(sx), sxn = sin(sx), cw = cos(wt), sw = sin(wt);
    float cP = cx * cw + sxn * sw, sP = sxn * cw - cx * sw;      // cos/sin(sx - wt)
    float cS = cx * cw, sS = sxn * cw;
    float A = a * grp;
    grad += d * (A * k * ((1.0 - stand) * cP + stand * cS));
    lap -= A * k * k * ((1.0 - stand) * sP + stand * sS);
  }
  // 屈折した視線の向き ≒ 面の傾き。傾きすぎた面は空ではなく水中が映る（全反射）
  vec2 dir = grad * 2.3;
  float tilt = length(dir);
  float sky = 1.0 - smoothstep(0.5, 0.58, tilt);
  vec2 sd = dir - vec2(0.08, 0.12);
  float bright = sky * (0.5 + 0.5 * exp(-dot(sd, sd) * 7.0));
  // 光が集まる凹み: つながった細い光の線（凹みの強さが一定の値を横切るところ）
  float cv = -lap * 0.32;
  float lines = (smoothstep(0.35, 0.6, cv) * 0.55 + exp(-pow((cv - 0.42) / 0.11, 2.0)) * 0.6) * sky;
  // 全反射との境目に出る、細い明るい縁
  float rim = exp(-pow((tilt - 0.54) / 0.035, 2.0)) * 0.7;
  return 0.04 + bright * 0.6 + lines * 0.6 + rim * 0.4;
}

// 水中に漂う微粒子（マリンスノー）。光の中でだけ瞬く
float motes(vec2 p, float t, float cell, float seed){
  vec2 q = p / cell + vec2(seed * 7.0, -t * 0.12 / cell * 0.02);
  vec2 i = floor(q), f = fract(q);
  vec2 h = hash22(i + seed);
  if (h.x > 0.35) return 0.0;
  vec2 c = 0.2 + 0.6 * hash22(i * 1.7 + seed + 3.0) + 0.12 * vec2(sin(t * 0.5 + h.y * 6.28), cos(t * 0.4 + h.x * 6.28));
  float d = length(f - c);
  float tw = 0.5 + 0.5 * sin(t * (1.0 + h.y * 2.0) + h.x * 30.0);
  return exp(-d * d / 0.004) * tw;
}

void main(){
  vec2 e = uTexel;
  float hc = H(vUv);
  float hx = H(vUv + vec2(e.x, 0.0)) - H(vUv - vec2(e.x, 0.0));
  float hy = H(vUv + vec2(0.0, e.y)) - H(vUv - vec2(0.0, e.y));
  vec3 n = normalize(vec3(-hx, -hy, 0.35));

  // 屈折: 水面の傾きぶん、上の世界をずらして見る
  vec2 uvR = vUv + n.xy * 0.045;
  // 短辺を基準にし、泡の輪の外周まで画面に収める
  vec2 p = (uvR - 0.5) * vec2(uAspect, 1.0) / min(uAspect, 1.0) * 1.06 - uCenter;
  float t = uTime;
  float rad = length(p);

  float st = uShimmerTime;
  // 光の筋は太陽の位置から放射状に降りてくる
  float c = rays(p - uSunOff, t, st) * uRays * uLight * uRayGain * uDepthLight * uDirect;
  float radS = length(p - uSunOff);

  // 頭上の光の円。硬い縁ではなく、太陽の芯から柔らかくにじむ光として描く。
  // 水面越しの景色は陽炎のようにかすかに揺らぐ
  vec2 pw = p + (vec2(noise2(p * 8.0 + st * 0.5), noise2(p * 8.0 - st * 0.45 + 7.0)) - 0.5) * 0.014 * uShimmer;
  float radW = length(pw);
  vec2 cs = pw / max(radW, 1e-4);
  float wob = (fbm(cs * 3.0 + t * 0.15) - 0.5) * 0.03
            + (noise2(cs * 14.0 + t * 1.1) - 0.5) * 0.012;
  float R = 0.27 * uWindowSize;
  float dw = radW - (R + wob);
  // 円の縁は光の筋に沿って溶け出し、水面と光の境目をなくす
  float window = 1.0 - smoothstep(-0.05 * uEdgeSoft, 0.03 * uEdgeSoft, dw - c * 0.07 * uShimmer);
  float outside = max(dw, 0.0);
  float glow = exp(-outside * 6.0 / uEdgeSoft);

  // 水面の裏側。円の縁へ行くほど水面が遠ざかり、模様が詰まって見える
  // 円の縁へ行くほど水面が遠ざかり、模様が細かく見える（渦を巻かないよう控えめに）
  float squeeze = 1.0 + 0.5 * pow(clamp(radW / R, 0.0, 1.6), 3.0);
  // 重い計算なので、光の円とそのすぐ外側だけで行う
  // 3) 大きなうねり（Z）: 水面全体がゆっくり上下し、見上げた水面までの距離が変わる。
  //    近づくと模様が大きく粗く、遠ざかると細かくなる（一定周期にならないよう 2 つの周期を重ねる）
  float heave = 1.0 + 0.07 * sin(t * 0.37) + 0.04 * sin(t * 0.83 + 1.7) + 0.03 * (noise1(t * 0.21) - 0.5) * 2.0;
  float net = radW < R + 0.2 ? surfaceLight(pw * 5.0 * squeeze * uSurfScale * heave, t) : 0.0;
  // 水面が近いときは光が強く、遠いときは淡い
  net *= 1.0 + (1.0 - heave) * 1.6;
  float surf = uSurface * uSurfContrast;
  // 太陽の芯と、そのまわりのにじみ（深いほど広く、淡くにじむ）
  // 太陽の芯は画面の主役にしない。さりげなく光る程度（芯は小さく、にじみは淡く）
  float sun = (exp(-radS * 18.0 / uSunSpread) * 0.32 / uSunSpread + exp(-radS * 4.5 / uSunSpread) * 0.1) * uLight * uDepthLight * uSunCore * uDirect;

  vec3 col = uDeep;
  col += window * uShallow * (0.3 + net * 0.4 * surf * (0.5 + 0.5 * exp(-radS * 5.0))) * uLight * uDepthLight;
  col += (1.0 - window) * net * 0.08 * surf * exp(-outside * 4.0) * smoothstep(R + 0.2, R + 0.08, rad) * uDepthLight;
  col += sun;                                            // 太陽の芯
  col += (1.0 - window) * exp(-outside * 3.0 / uEdgeSoft) * 0.12 * uLight * uDepthLight;    // 窓のまわりのにじみ

  // 光の筋も、水面のうねりに合わせて強まったり弱まったりする
  col += c * 0.8 * (1.0 - window * 0.6) * (1.0 + (1.0 - heave) * 1.2);
  col += exp(-rad * 1.6) * 0.06 * uHaze * (0.4 + 0.6 * uDepthLight);   // 水の霞

  // 漂う微粒子
  float lightField = 0.25 + glow + c * 1.5;
  col += (motes(p, t, 0.035, 1.0) * 0.5 + motes(p, t, 0.06, 2.0) * 0.35) * lightField * uMotes;

  // クジラ（点と線のポリゴン）。水面の揺らぎを少しだけ受けて、同じ水の中にいるように揺れる。
  // 泡の輪の奥にいるので、泡の濃いところでは隠れる
  // クジラと泡も背景と同じ強さで水の揺らぎを受け、輪郭はフィルムに写ったように柔らかく
  vec4 wl = softTap(uWhaleTex, uvR, uPx * 1.3);
  vec4 wHalo = haloTap(uWhaleTex, uvR, uPx * 7.0);

  // ザトウクジラのバブルリング。外側（手前）ほど大きくボケ、内側（奥）ほど細かくシャープ
  // クジラが噴気孔から吐き出した泡。水面の揺らぎで少し歪む
  vec4 bl = softTap(uBubbleTex, uvR, uPx * 1.2);
  vec4 bHalo = haloTap(uBubbleTex, uvR, uPx * 9.0);
  float bGlow = bl.r * 1.1;
  float bBody = bl.g;
  float ambBody = 0.0;   // 背景の泡の輪の濃さ（クジラより手前にあるもの）
  // 背景の泡の輪（任意）
  if (uAmbient > 0.001) {
    vec2 b2 = bubbleLayer(p, 34.0, 0.56, 0.065, 1.0, uBubbleTime, 1.35, 0.7, 1.0);
    vec2 b1 = bubbleLayer(p, 56.0, 0.48, 0.085, 0.0, uBubbleTime, 1.0, 0.5, 0.0);
    vec2 b3 = bubbleLayer(p, 96.0, 0.43, 0.11, 2.0, uBubbleTime, 0.6, 0.15, 0.0);
    vec2 b4 = bubbleLayer(p, 170.0, 0.40, 0.14, 3.0, uBubbleTime, 0.28, 0.0, 0.0);
    bGlow += (b2.x * 0.95 + b1.x * 0.9 + b3.x + b4.x * 1.1) * uAmbient;
    ambBody = (b1.y + b2.y + b3.y + b4.y) * uAmbient;
    bBody += ambBody;
  }
  bBody = clamp(bBody, 0.0, 1.0);
  // 泡は光の窓に近いほど光を受ける。窓の中では空を背にして翳る
  float light = 0.2 + (glow * 1.1 * uDepthLight + c * 1.2 + sun) * uLight;
  col *= 1.0 - window * bBody * 0.45;
  col += bGlow * light * 1.05;
  col += bHalo.r * light * 0.35 * uHalation;   // 泡のまわりの光のにじみ

  // 水面の揺れのきらめき（窓の中だけ）
  float spec = pow(clamp(length(vec2(hx, hy)) * 3.5, 0.0, 1.0), 2.0);
  col += spec * (0.12 + window * 0.3);
  // クジラが吐いた泡は水面へ上る（見上げた視点ではクジラの向こう側）ので、クジラを隠さない。
  // 背景の泡の輪だけが、手前で少しクジラを隠す
  float whaleVeil = 1.0 - clamp(ambBody * 0.35, 0.0, 0.45);

  vec2 v = vUv - 0.5;
  col *= max(1.0 - dot(v, v) * 1.3 * uVignette, 0.0);
  // 黒を締める
  col = pow(clamp(col, 0.0, 1.0), vec3(1.18 * uContrast));

  // クジラは黒を締めたあとに重ねる（細い線と点がつぶれないように）。
  // 泡と同じ光（太陽・光の筋・水深）を受けて光る。光の前では、泡と同じように逆光で翳る
  float whaleLight = clamp(0.35 + (glow * 0.9 * uDepthLight + c * 1.4 + sun * 0.8) * uLight, 0.25, 1.6);
  float whaleLum = clamp(dot(wl.rgb, vec3(0.333)) * 3.0, 0.0, 1.0) * whaleVeil;
  float behind = smoothstep(0.35, 0.85, dot(col, vec3(0.333)));
  col = col * (1.0 - wl.a * whaleVeil);
  col += (wl.rgb + wHalo.rgb * 0.6 * uHalation) * whaleVeil * (1.0 - behind) * whaleLight;
  col *= 1.0 - whaleLum * behind * 0.55;

  // フィルムの粒子。全レイヤーに同じルールで 1 回だけかける（網点ではなく、写真の粒状感）。
  // 粗い粒（粒の大きさ）と、1px の細かい粒を重ね、暗部にも明部にも均一に乗せる
  float lum = clamp(dot(col, vec3(0.299, 0.587, 0.114)), 0.0, 1.0);
  float t8 = floor(uTime * 24.0);
  vec2 fc = gl_FragCoord.xy;
  float coarse = noise2(fc / uGrainSize + vec2(t8 * 17.31, t8 * 9.73));
  float coarse2 = noise2(fc / (uGrainSize * 0.6) + vec2(t8 * 5.17 + 40.0, -t8 * 13.9));
  float fine = hash21(floor(fc) + t8 * 13.7);
  float grain = (coarse - 0.5) * 1.1 + (coarse2 - 0.5) * 0.6 + (fine - 0.5) * 0.55;
  lum += grain * 0.27 * uGrain * (0.5 + 1.3 * lum * (1.0 - lum)) * (0.55 + 0.45 * smoothstep(0.0, 0.25, lum));
  lum = clamp(lum, 0.0, 1.0);
  // brightness cap (LUM_MAX)
  lum = min(lum, uLumMax);
  // color: the original's black and white at uSaturation 0; above it, the tint role in the darks and mid tones
  // and the highlight role at the top (in place of the original's tint and white)
  vec3 tinted = mix(uMid * lum * 1.6, uHigh, smoothstep(0.55, 1.0, lum));
  col = mix(vec3(lum), clamp(tinted, 0.0, 1.0), uSaturation);
  o = vec4(col, 1.0);
}`;
