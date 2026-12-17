import { useState } from 'react';
import { Button } from '@nf/components/Button';
import { Table } from '@nf/components/Table';

const stations = ['礼文島', '知床岬', '襟裳岬', '三陸沖', '銚子沖', '伊豆大島', '八丈島', '父島', '母島', '室戸岬', '奄美大島', '与那国島'].map((name, i) => ({
  name,
  late: i % 5 === 2,
  temp: (4.8 + i * 1.9).toFixed(1),
}));

/**
 * Scroll tables (Table page, "スクロールする表の名前"; check:scroll-regions reads them):
 * a caption with elements that scrolls down, a filter that ends the scroll, and a hidden caption that scrolls sideways.
 * The filter button and the table are --nf-space-2xs apart: the button's 44px touch area (pointer: coarse) ends before
 * the table, so neither covers the other (no z-index; check:tap-targets measures it in Moss).
 */
export function TableScrollSample() {
  const [late, setLate] = useState(false);
  const rows = stations.filter((s) => !late || s.late);
  return (
    <div style={{ display: 'grid', gap: 'var(--nf-space-2xs)', width: '100%', maxWidth: 420 }}>
      <div data-sample="filter">
        <Button variant="secondary" onClick={() => setLate(!late)}>
          {late ? '全局を表示' : '遅延のみ'}
        </Button>
      </div>
      <div data-sample="jsx">
      <Table caption={<span>北から南へ・最新の受信値</span>} stickyHeader maxHeight="12rem" zebra>
        <thead>
          <tr>
            <th scope="col">地点</th>
            <th scope="col" data-numeric>水温（°C）</th>
            <th scope="col" data-width="fit">状態</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.name}>
              <th scope="row">{s.name}</th>
              <td data-numeric>{s.temp}</td>
              <td data-width="fit">{s.late ? '遅延' : '定時'}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      </div>
      <div style={{ maxWidth: 240 }} data-sample="hidden">
        <Table caption="観測点の水温（横にスクロール）" hideCaption fullWidth={false}>
          <thead>
            <tr>
              <th scope="col">地点</th>
              {['6時', '9時', '12時', '15時', '18時'].map((h) => (
                <th key={h} scope="col" data-numeric>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stations.slice(0, 3).map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                {[0, 1, 2, 3, 4].map((k) => (
                  <td key={k} data-numeric>{(Number(s.temp) + k * 0.3).toFixed(1)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
