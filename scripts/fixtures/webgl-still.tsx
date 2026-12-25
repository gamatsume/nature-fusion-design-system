// Page of scripts/check-webgl-still.mjs: WebGL effects whose stillness changes after mount. The id of each wrapper names it.
//   #outer > #inner: melt / deep = follow the page; free = also runs under prefers-reduced-motion; fixed = `still`.
//   #sample = data-motion="paused" from the start. prop / net = Shinkai / Bubble Net, `still` changed by window.show().
import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/tokens/tokens.css';
import { MotionPauseToggle, MotionPreference } from '../../src/components/MotionPreference';
import { Shinkai } from '../../src/effects/Shinkai';
import { BubbleNetField } from '../../site/src/playground/works/bubble-net/BubbleNetField';

const box = { position: 'relative', width: 180, height: 100, display: 'inline-block' } as const;
function Page() {
  const [{ still, mounted }, set] = useState({ still: false, mounted: true });
  (window as unknown as { show: typeof set }).show = set;
  if (!mounted) return null;
  return (
    <>
      <div id="outer">
        <div id="inner">
          <div id="melt" style={box}><Shinkai /></div>
          <div id="deep" style={box}><Shinkai pattern="deep" /></div>
          <div id="free" style={box}><Shinkai allowReducedMotion /></div>
          <div id="fixed" style={box}><Shinkai still allowReducedMotion /></div>
        </div>
      </div>
      <div id="sample" data-motion="paused" style={box}><Shinkai /></div>
      <div id="prop" style={box}><Shinkai still={still} /></div>
      <div id="net" style={box}><BubbleNetField still={still} /></div>
    </>
  );
}
createRoot(document.getElementById('root')!).render(<MotionPreference><MotionPauseToggle /><Page /></MotionPreference>);
