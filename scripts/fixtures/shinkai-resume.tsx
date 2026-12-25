// Page of scripts/check-shinkai-resume.mjs: four Shinkai on one page. The id of the wrapper names each.
//   page = follows the page's pause; free = the same, runs under prefers-reduced-motion;
//   sample = inside data-motion="paused" (the docs' "paused" samples); still = the `still` prop.
import { createRoot } from 'react-dom/client';
import '../../src/tokens/tokens.css';
import { MotionPauseToggle, MotionPreference } from '../../src/components/MotionPreference';
import { Shinkai } from '../../src/effects/Shinkai';

const box = { position: 'relative', width: 200, height: 110 } as const;
createRoot(document.getElementById('root')!).render(
  <MotionPreference>
    <MotionPauseToggle />
    <div id="page" style={box}><Shinkai /></div>
    <div id="free" style={box}><Shinkai allowReducedMotion /></div>
    <div data-motion="paused"><div id="sample" style={box}><Shinkai allowReducedMotion /></div></div>
    <div id="still" style={box}><Shinkai still allowReducedMotion /></div>
  </MotionPreference>,
);
