// Page of scripts/check-motion-bfcache.mjs. <html data-prefs>: the storageKey of each <MotionPreference>, comma-separated
// (empty = none: motionScript alone). window.__prefs(keys) mounts others (null = all unmounted).
import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { MotionPauseToggle, MotionPreference, useMotionPaused } from '../../src/components/MotionPreference';
import { subscribeMotionPaused } from '../../src/components/MotionPreference/motionPause';
import { motionAllowed } from '../../src/motion/motionAllowed';

const w = window as unknown as Record<string, unknown>;
const { prefs = '', toggle } = document.documentElement.dataset;
w.__notices = 0;
subscribeMotionPaused(() => { (w.__notices as number)++; });
w.__allowed = motionAllowed;

function App() {
  const [keys, setKeys] = useState<string[]>(prefs ? prefs.split(',') : []);
  w.__prefs = (next: string[] | null) => flushSync(() => setKeys(next ?? []));
  return (
    <>
      {keys.map((k, i) => <MotionPreference key={i} storageKey={k} />)}
      <MotionPauseToggle storageKey={toggle} />
      <output>{useMotionPaused() ? 'paused' : 'play'}</output>
    </>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
