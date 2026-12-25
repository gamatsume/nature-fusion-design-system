// Page of scripts/check-webgl-lost.mjs: WebGL effects that lose and regain their context. The id of each wrapper names it.
//   melt / photo / deep = Shinkai, net = Bubble Net. kept / own = a bare webglField whose caller sets the canvas's
//   visibility itself (kept: visible !important, own: hidden). window.show(false) unmounts all of them.
import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/tokens/tokens.css';
import { MotionPauseToggle, MotionPreference } from '../../src/components/MotionPreference';
import { Shinkai } from '../../src/effects/Shinkai';
import { webglField } from '../../src/effects/webglField';
import { BubbleNetField } from '../../site/src/playground/works/bubble-net/BubbleNetField';

const box = { position: 'relative', width: 180, height: 100 } as const;

function Bare({ visibility, priority }: { visibility: string; priority?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let set = false;
    const field = webglField(ref.current!, {
      setup: (gl, { canvas }) => {
        // once: after a restored context the field itself has to put it back
        if (!set) canvas.style.setProperty('visibility', visibility, priority);
        set = true;
        const program = gl.createProgram()!;
        const add = (type: number, text: string) => {
          const s = gl.createShader(type)!;
          gl.shaderSource(s, text);
          gl.compileShader(s);
          gl.attachShader(program, s);
        };
        add(gl.VERTEX_SHADER, '#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }');
        add(gl.FRAGMENT_SHADER, '#version 300 es\nprecision mediump float; out vec4 c; void main() { c = vec4(.9, .3, .1, 1.); }');
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('link');
        gl.useProgram(program);
        return program;
      },
      draw: (gl, _, f) => {
        gl.viewport(0, 0, f.pixelWidth, f.pixelHeight);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    });
    return () => field.destroy();
  }, [visibility, priority]);
  return <div ref={ref} style={{ position: 'absolute', inset: 0, background: 'var(--nf-color-surface-fill)' }} />;
}

function Page() {
  const [shown, show] = useState(true);
  (window as unknown as { show: typeof show }).show = show;
  if (!shown) return null;
  return (
    <>
      <div id="melt" style={box}><Shinkai /></div>
      <div id="photo" style={box}><Shinkai pattern="photo" src="/photo.webp" /></div>
      <div id="deep" style={box}><Shinkai pattern="deep" /></div>
      <div id="net" style={box}><BubbleNetField /></div>
      <div id="kept" style={box}><Bare visibility="visible" priority="important" /></div>
      <div id="own" style={box}><Bare visibility="hidden" /></div>
    </>
  );
}
createRoot(document.getElementById('root')!).render(<MotionPreference><MotionPauseToggle /><Page /></MotionPreference>);
