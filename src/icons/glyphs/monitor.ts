import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'monitor',
  meaning: '画面・端末の設定に従う',
  aliases: ['モニター', '画面', 'システム', 'display', 'system', 'screen'],
  keyline: 'landscape',
  parts: [
    { d: 'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z', fill: 'filled' },
    { d: 'M12 17v3.5M8 20.5h8' },
  ],
});
