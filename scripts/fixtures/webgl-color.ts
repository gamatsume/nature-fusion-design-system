// For scripts/check-webgl-color.mjs only (not a site page): webglField with nothing to draw; the check reads field.rgb.
import '../../src/tokens/tokens.css';
import { effectColorRoles, type EffectColorRole } from '../../src/effects/params';
import { webglField, type Rgb, type WebglFieldState } from '../../src/effects/webglField';

const roles = Object.keys(effectColorRoles) as EffectColorRole[];
const host = document.getElementById('host')!;
let last: { colors: Record<string, Rgb>; still: boolean; frames: number } = { colors: {}, still: false, frames: 0 };

const field = webglField(host, {
  setup: () => ({}),
  draw: (_gl, _res, f: WebglFieldState) => {
    last = { colors: Object.fromEntries(roles.map((r) => [r, f.rgb(r)])), still: f.still, frames: last.frames + 1 };
  },
});

Object.assign(window, { __field: field, __last: () => last, __roles: effectColorRoles });
