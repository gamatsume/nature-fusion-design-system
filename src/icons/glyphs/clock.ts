import { circle, defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'clock',
  meaning: '時刻・時間',
  aliases: ['時計', '時刻', '時間', '履歴', 'time', 'clock', 'history'],
  keyline: 'circle',
  parts: [{ d: circle(12, 12, 9) }, { d: 'M12 7v5l3.5 2' }],
});
