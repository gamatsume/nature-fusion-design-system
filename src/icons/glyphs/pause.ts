import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'pause',
  meaning: '動きを止める（一時停止）',
  aliases: ['一時停止', '止める', '停止', 'pause', 'stop motion'],
  keyline: 'portrait',
  parts: [{ d: 'M8 4v16M16 4v16' }],
});
