// Adapted from kuzira-bubble-net by Koon Katakuri (https://github.com/gamatsume/kuzira-bubble-net, commit 19bdb76), src/demos/WhaleRipple.tsx. License: MIT (this repository's LICENSE; the version taken into this repository).
// Changes: no panel or hint; runs in webglField (on / off, still frame, context lost); params from the playground;
// colors = theme roles for the tint and the highlights (black and white at saturation 0, as the original).
import type { EffectColorRole } from '@nf/effects';
import type { WebglFieldOptions, WebglFieldState, Rgb } from '../../webgl/webglField';
import { MAX_DROPS, RENDER, SIM, VERT } from './shaders';
import { createWhaleOnFigure8, skeleton3D, stepWhale, type WhaleParams } from './whale/whaleModel';
import { createWhaleMesh, updateWhaleMesh } from './whale/whaleMesh';
import { createWhaleRenderer } from './whale/whaleMeshGL';
import { WHALE_LOOK, WHALE_SWIM } from './whale/whaleDefaults';
import { createBubbleNet } from './whale/bubbleNet';
import { fixed, params, SUN_DEFAULT } from './params';

type NumKey = Exclude<keyof typeof params, 'tint'> | keyof typeof fixed | keyof typeof SUN_DEFAULT;
type Live = Record<NumKey, number>;

/** Brightness cap of the output (0–1 luminance before the color). 1 = none (playground only: no contrast check). */
export const LUM_MAX = 1;
/** Highlight role (the tint is the `tint` param). */
export const HIGHLIGHT: EffectColorRole = 'on-surface';

/** Seconds simulated before the first still frame. */
const WARM_UP = 9;
const SCENE_GAIN = { line: 4.5, point: 2.2 };
const NUM_KEYS = [...Object.keys(params).filter((k) => k !== 'tint'), ...Object.keys(fixed), ...Object.keys(SUN_DEFAULT)] as NumKey[];

const smoothNoise = (x: number, seed: number) => {
  const h = (i: number) => {
    const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
    return (v - Math.floor(v)) * 2 - 1;
  };
  const i = Math.floor(x),
    f = x - i,
    u = f * f * (3 - 2 * f);
  return h(i) + (h(i + 1) - h(i)) * u;
};
/** Clouds over the water: sun = direct light factor, sky = scattered light factor. */
const lightDrift = (t: number, amount: number) => {
  const slow = smoothNoise(t / 23, 1) * 0.6 + smoothNoise(t / 9, 2) * 0.3 + smoothNoise(t / 3.7, 3) * 0.1;
  const cloud = Math.max(0, smoothNoise(t / 31, 4) - 0.35) / 0.65;
  const cloudEase = cloud * cloud * (3 - 2 * cloud);
  return { sun: Math.max(1 + (slow * 0.18 - cloudEase * 0.45) * amount, 0.2), sky: Math.max(1 + (slow * 0.07 - cloudEase * 0.15) * amount, 0.5) };
};

interface Res {
  draw(field: WebglFieldState): void;
  resize(field: WebglFieldState): void;
  dispose(): void;
}

/** The work's part for webglField: `values` = current panel values (numbers and the `tint` role). */
export function bubbleNetScene(values: () => Record<string, unknown>): Pick<WebglFieldOptions<Res>, 'setup' | 'draw' | 'resize' | 'dispose' | 'requires'> {
  return {
    requires: [['EXT_color_buffer_float', 'EXT_color_buffer_half_float']],
    setup: (gl, field) => build(gl, field, values),
    draw: (_gl, res, field) => res.draw(field),
    resize: (_gl, res, field) => res.resize(field),
    dispose: (_gl, res) => res.dispose(),
  };
}

function build(gl: WebGL2RenderingContext, field: WebglFieldState, values: () => Record<string, unknown>): Res {
  const canvas = field.canvas;
  const tintOf = (): Rgb => field.rgb((values().tint as EffectColorRole) ?? 'primary');

  const target = (): Live => {
    const v = values();
    const out = { ...fixed, ...SUN_DEFAULT } as Live;
    for (const k of NUM_KEYS) if (typeof v[k] === 'number') out[k] = v[k] as number;
    out.sunElev = sun.elev;
    out.sunAzim = sun.azim;
    return out;
  };
  const sun = { elev: SUN_DEFAULT.sunElev, azim: SUN_DEFAULT.sunAzim };

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const program = (fs: string) => {
    const p = gl.createProgram()!;
    gl.attachShader(p, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'aPos');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
    const u: Record<string, WebGLUniformLocation | null> = {};
    const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(p, i)!.name.replace(/\[0\]$/, '');
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  };
  const sim = program(SIM);
  const ren = program(RENDER);

  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  let simW = 1,
    simH = 1,
    aspect = 1,
    dpr = 1;
  const whaleTex = gl.createTexture()!;
  const whaleDepth = gl.createRenderbuffer()!;
  const whaleFbo = gl.createFramebuffer()!;
  const bubbleTex = gl.createTexture()!;
  const bubbleFbo = gl.createFramebuffer()!;
  const layerTexture = (tex: WebGLTexture, w: number, h: number) => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  const makeLayers = (w: number, h: number) => {
    layerTexture(whaleTex, w, h);
    gl.bindRenderbuffer(gl.RENDERBUFFER, whaleDepth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, whaleFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, whaleTex, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, whaleDepth);
    layerTexture(bubbleTex, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, bubbleFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bubbleTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  let targets: { tex: WebGLTexture; fbo: WebGLFramebuffer }[] = [];
  const makeTargets = () => {
    targets.forEach((t) => {
      gl.deleteTexture(t.tex);
      gl.deleteFramebuffer(t.fbo);
    });
    targets = [0, 1].map(() => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, simW, simH, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { tex, fbo };
    });
  };

  const resize = (f: WebglFieldState) => {
    dpr = f.dpr;
    makeLayers(f.pixelWidth, f.pixelHeight);
    aspect = f.width / f.height;
    simH = 360;
    simW = Math.round(simH * aspect);
    makeTargets();
  };
  const running = () => field.running;

  // ---- input (only while playing)
  const drops: number[][] = [];
  const addDrop = (u: number, v: number, radius: number, strength: number) => {
    if (drops.length < MAX_DROPS) drops.push([u, v, radius, strength]);
  };
  const pointer = { u: 0.5, v: 0.5, has: false };
  let cursorCarry = 0;
  let cursorAt: [number, number] = [0, 0];
  let cursorFrom: [number, number] = [0, 0];
  const toUv = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
  };
  const onMove = (e: PointerEvent) => {
    if (!running()) return;
    const [u, v] = toUv(e);
    const dist = pointer.has ? Math.hypot((u - pointer.u) * aspect, v - pointer.v) : 0;
    pointer.u = u;
    pointer.v = v;
    pointer.has = true;
    addDrop(u, v, 0.022, Math.min(dist * 6, 0.35));
    cursorCarry += Math.min(dist, 0.15) * 22 * live.cursorBubbles;
    cursorFrom = cursorAt;
    cursorAt = [(u - 0.5) * aspect, v - 0.5];
  };
  // drag: the sun follows; higher at the center of the window of light, lower at its edge
  let dragging = false;
  const TAN_EDGE = Math.tan((48.6 * Math.PI) / 180);
  const MIN_ELEV = 5;
  const maxRatio = Math.tan(Math.asin(Math.cos((MIN_ELEV * Math.PI) / 180) / 1.333)) / TAN_EDGE;
  const moveSun = (u: number, v: number) => {
    const P = target();
    const sc = 1.06 / Math.min(aspect, 1);
    const px = (u - 0.5) * aspect * sc - P.centerX;
    const py = (v - 0.5) * sc - P.centerY;
    const ratio = Math.min(Math.hypot(px, py) / (0.27 * P.windowSize), maxRatio);
    const thW = Math.atan(ratio * TAN_EDGE);
    const elev = (Math.acos(Math.min(1.333 * Math.sin(thW), 1)) * 180) / Math.PI;
    sun.elev = Math.round(Math.max(elev, MIN_ELEV));
    sun.azim = Math.round((Math.atan2(py, px) * 180) / Math.PI);
  };
  const onDrag = (e: PointerEvent) => {
    if (dragging && e.buttons === 0) dragging = false;
    if (!dragging || !running()) return;
    const [u, v] = toUv(e);
    moveSun(u, v);
  };
  const onDown = (e: PointerEvent) => {
    if (!running()) return;
    onMove(e);
    const [u, v] = toUv(e);
    addDrop(u, v, 0.045, 1.6);
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    moveSun(u, v);
  };
  const onUp = (e: PointerEvent) => {
    dragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointermove', onDrag);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  // ---- whales: 1 lead / 1 on the same depth, the other way / 1 near the surface
  const whaleSwim = (i: number, P: Live): WhaleParams => {
    const base = { ...WHALE_SWIM, length: P.whaleLength, speed: P.whaleSpeed, f8w: P.whaleF8w, f8h: P.whaleF8h, f8d: P.whaleF8d };
    if (i === 1) return { ...base, length: base.length * 0.88, speed: base.speed * 0.85, f8mirror: -1, pathKind: 1 };
    if (i === 2) return { ...base, length: base.length * 1.1, speed: base.speed * 0.75, f8w: base.f8w * 1.35, f8h: base.f8h * 1.2, f8z: -P.whale3Height, f8d: base.f8d * 0.6 };
    return base;
  };
  const live = target();
  let liveTint = tintOf();
  const whales = [0, Math.PI * 0.9, Math.PI * 0.4].map((tau, i) => createWhaleOnFigure8(whaleSwim(i, live), tau));
  const whaleMeshes = whales.map(() => createWhaleMesh());
  const whaleRenderers = whaleMeshes.map((m) => createWhaleRenderer(gl, m));
  const bubbleNet = createBubbleNet(gl);
  const palette = { deep: [0.025, 0.025, 0.025], shallow: [0.95, 0.95, 0.95] };

  let sceneTime = 0;
  let bubbleTime = 0;
  let spinAngle = 0;
  let shimmerTime = 0;
  let netAngle = 0;
  let read = 0;
  let nextRain = 0;

  const bubbleParams = (P: Live) => ({ amount: P.bubbleAmount, size: P.bubbleSize, contrast: P.bubbleContrast, rise: P.bubbleSpeed, rhythm: P.bubbleRhythm });

  /** CPU state: clocks, whales, bubbles. */
  const advance = (dt: number) => {
    const P = live;
    sceneTime += dt;
    bubbleTime += dt * P.bubbleSpeed;
    spinAngle += dt * 0.03 * P.spin;
    shimmerTime += dt * P.shimmerSpeed;
    whales.forEach((w, i) => stepWhale(w, dt, whaleSwim(i, P), aspect));
    const camZ = 1 / Math.max(P.whalePersp, 0.08);
    netAngle += dt * 0.22 * P.netSpin;
    const emitters: [number, number, number][] = [];
    const n = Math.round(P.netWhales);
    for (let i = 0; i < n; i++) {
      const a = netAngle + (i / n) * Math.PI * 2;
      const rho = P.netRadius * (1 + 0.1 * Math.sin(sceneTime * 0.21 + i * 2.1));
      emitters.push([Math.cos(a) * rho, Math.sin(a) * rho, camZ + P.netDepth]);
    }
    bubbleNet.update(dt, emitters, -1.6, bubbleParams(P));
  };

  /** GPU: ripples (when dt > 0), whale and bubble layers, then the composite. */
  const draw = (dt: number) => {
    const P = live;
    const t = sceneTime;
    if (dt > 0 && t > nextRain) {
      nextRain = t + 0.4 + Math.random() * 1.2;
      addDrop(Math.random(), Math.random(), 0.012 + Math.random() * 0.01, 0.35);
    }
    gl.viewport(0, 0, simW, simH);
    gl.useProgram(sim.p);
    gl.uniform2f(sim.u.uTexel, 1 / simW, 1 / simH);
    gl.uniform1f(sim.u.uAspect, aspect);
    gl.uniform1f(sim.u.uDamping, P.damping);
    for (let step = 0; step < (dt > 0 ? 2 : 0); step++) {
      const count = step === 0 ? drops.length : 0;
      if (count) gl.uniform4fv(sim.u.uDrops, new Float32Array(drops.flat().concat(new Array((MAX_DROPS - count) * 4).fill(0))));
      gl.uniform1i(sim.u.uDropCount, count);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, targets[read].tex);
      gl.uniform1i(sim.u.uState, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[1 - read].fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      read = 1 - read;
    }
    if (dt > 0) drops.length = 0;

    const drift = lightDrift(t * P.driftSpeed, P.driftAmount);
    const swims = whales.map((_, i) => whaleSwim(i, P));
    gl.bindFramebuffer(gl.FRAMEBUFFER, whaleFbo);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const k = Math.min(aspect, 1) / 1.06;
    const strength = [P.whale, P.whale * P.whale2, P.whale * P.whale3];
    [2, 1, 0].forEach((i) => {
      if (strength[i] <= 0.005) return;
      updateWhaleMesh(whaleMeshes[i], skeleton3D(whales[i], swims[i]));
      const far = i === 2 ? Math.min(P.whale3Height / 3, 0.6) : 0;
      whaleRenderers[i].draw({
        ...WHALE_LOOK,
        aspect,
        time: t,
        offset: [P.centerX * k, P.centerY * k],
        persp: P.whalePersp,
        pointSize: P.whalePointSize * dpr,
        line: P.whaleLine * strength[i] * SCENE_GAIN.line,
        point: P.whalePoint * strength[i] * SCENE_GAIN.point,
        faceAlpha: WHALE_LOOK.faceAlpha * strength[i],
        backLine: P.whaleBack,
        fog: Math.min(P.whaleFog + far, 0.9),
        bgLight: P.light * drift.sky * (0.6 + 0.4 * drift.sun),
      });
    });

    const bPersp = Math.max(P.whalePersp, 0.08);
    gl.bindFramebuffer(gl.FRAMEBUFFER, bubbleFbo);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const offset: [number, number] = [P.centerX * k, P.centerY * k];
    if (cursorCarry >= 1 && dt > 0) {
      const n = Math.min(Math.floor(cursorCarry), 3);
      cursorCarry = 0;
      for (let i = 0; i < n; i++) {
        const f = Math.random();
        bubbleNet.spawnAtScreen(cursorFrom[0] + (cursorAt[0] - cursorFrom[0]) * f, cursorFrom[1] + (cursorAt[1] - cursorFrom[1]) * f, bPersp, offset, bubbleParams(P), 1);
      }
    }
    bubbleNet.draw({ aspect, persp: bPersp, offset, height: canvas.height, time: t });

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(ren.p);
    gl.bindTexture(gl.TEXTURE_2D, targets[read].tex);
    gl.uniform1i(ren.u.uState, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, whaleTex);
    gl.uniform1i(ren.u.uWhaleTex, 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, bubbleTex);
    gl.uniform1i(ren.u.uBubbleTex, 2);
    gl.uniform1f(ren.u.uAmbient, P.ambient);
    gl.uniform2f(ren.u.uPx, 1 / canvas.width, 1 / canvas.height);
    gl.uniform1f(ren.u.uHalation, P.halation);
    gl.uniform1f(ren.u.uSunCore, P.sunCore);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform2f(ren.u.uTexel, 1 / simW, 1 / simH);
    gl.uniform1f(ren.u.uAspect, aspect);
    gl.uniform1f(ren.u.uTime, t);
    gl.uniform3fv(ren.u.uDeep, palette.deep);
    gl.uniform3fv(ren.u.uHigh, field.rgb(HIGHLIGHT));
    gl.uniform1f(ren.u.uLumMax, LUM_MAX);
    gl.uniform3fv(ren.u.uShallow, palette.shallow);
    gl.uniform1f(ren.u.uBubbleTime, bubbleTime);
    gl.uniform1f(ren.u.uGrain, P.grain);
    gl.uniform1f(ren.u.uGrainSize, P.grainSize);
    gl.uniform1f(ren.u.uBubbleAmount, P.bubbleAmount);
    gl.uniform1f(ren.u.uBubbleSize, P.bubbleSize);
    gl.uniform1f(ren.u.uBubbleContrast, P.bubbleContrast);
    gl.uniform1f(ren.u.uLight, P.light * drift.sky);
    gl.uniform1f(ren.u.uDirect, drift.sun);
    gl.uniform1f(ren.u.uRays, P.rays);
    gl.uniform1f(ren.u.uSurface, P.surface);
    gl.uniform1f(ren.u.uWindowSize, P.windowSize);
    gl.uniform1f(ren.u.uMotes, P.motes);
    gl.uniform1f(ren.u.uContrast, P.contrast);
    gl.uniform1f(ren.u.uSaturation, P.saturation);
    gl.uniform3fv(ren.u.uMid, liveTint);
    gl.uniform2f(ren.u.uCenter, P.centerX, P.centerY);
    gl.uniform1f(ren.u.uSpiral, P.spiral);
    gl.uniform1f(ren.u.uSpinAngle, spinAngle);
    gl.uniform1f(ren.u.uVignette, P.vignette);
    gl.uniform1f(ren.u.uShimmer, P.shimmer);
    gl.uniform1f(ren.u.uShimmerTime, shimmerTime);
    // depth and sun → light (8 m = 1.0)
    const dm = Math.max(P.depthM, 0.5),
      rel = dm / 8;
    gl.uniform1f(ren.u.uDepthLight, Math.min(Math.exp(-0.045 * (dm - 8)), 1.35));
    gl.uniform1f(ren.u.uEdgeSoft, 0.6 + 0.05 * dm);
    gl.uniform1f(ren.u.uSurfScale, Math.pow(rel, 0.6));
    gl.uniform1f(ren.u.uSurfContrast, Math.min(Math.exp(-0.045 * (dm - 8)), 1.4));
    gl.uniform1f(ren.u.uRayReach, Math.pow(rel, 0.5));
    gl.uniform1f(ren.u.uRayGain, Math.min(Math.exp(-0.025 * (dm - 8)), 1.25));
    gl.uniform1f(ren.u.uHaze, rel);
    gl.uniform1f(ren.u.uSunSpread, Math.pow(rel, 0.45));
    const elev = (P.sunElev * Math.PI) / 180,
      az = (P.sunAzim * Math.PI) / 180;
    const thW = Math.asin(Math.cos(elev) / 1.333);
    const sunR = 0.27 * P.windowSize * (Math.tan(thW) / Math.tan((48.6 * Math.PI) / 180));
    gl.uniform2f(ren.u.uSunOff, Math.cos(az) * sunR, Math.sin(az) * sunR);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const snapToTarget = () => {
    Object.assign(live, target());
    liveTint = tintOf();
  };

  resize(field);

  return {
    draw(f) {
      if (f.still) {
        // one still frame, warmed up so bubbles and whales are in place
        dragging = false;
        snapToTarget();
        for (let t = sceneTime; t < WARM_UP; t += 1 / 30) advance(1 / 30);
        draw(0);
        return;
      }
      // values ease toward the panel's
      const ease = 1 - Math.exp(-f.dt * 3.5);
      const goal = target();
      for (const key of NUM_KEYS) live[key] += (goal[key] - live[key]) * ease;
      const tint = tintOf();
      liveTint = liveTint.map((c, i) => c + (tint[i] - c) * ease) as Rgb;
      const dt = f.dt * live.speed;
      advance(dt);
      draw(dt);
    },
    resize,
    dispose() {
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointermove', onDrag);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      targets.forEach((t) => {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      });
      gl.deleteBuffer(vbo);
      gl.deleteProgram(sim.p);
      gl.deleteProgram(ren.p);
      whaleRenderers.forEach((r) => r.dispose());
      bubbleNet.dispose();
      gl.deleteTexture(bubbleTex);
      gl.deleteFramebuffer(bubbleFbo);
      gl.deleteTexture(whaleTex);
      gl.deleteRenderbuffer(whaleDepth);
      gl.deleteFramebuffer(whaleFbo);
    },
  };
}
