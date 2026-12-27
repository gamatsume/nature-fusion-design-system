// For scripts/check-select-list.mjs only (not a site page): Selects with 8 options on a tall page whose root has a
// scroll-padding at the top (Header) and at the bottom (as for a bar fixed there), and one in a Dialog (N-005).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/tokens/tokens.css';
import { Button } from '../../src/components/Button';
import { Dialog } from '../../src/components/Dialog';
import { Header } from '../../src/components/Header';
import { Select } from '../../src/components/Select';

const items = Array.from({ length: 8 }, (_, i) => ({ label: `2027年3月${i + 6}日`, value: String(i) }));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <style>{':root { scroll-padding-bottom: 62px; } body { margin: 0; } main { padding: 1200px 16px; }'}</style>
    <Header brand="見本" items={[]} />
    <main>
      <Select id="page" label="日" items={items} />
      <Dialog trigger={<Button id="open">開く</Button>} title="日を選ぶ">
        <Select id="dialog" label="日" items={items} />
      </Dialog>
    </main>
  </StrictMode>,
);
