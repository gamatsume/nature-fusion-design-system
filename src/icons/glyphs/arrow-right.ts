import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'arrow-right',
  meaning: '右へ・進む',
  aliases: ['右', '進む', '次', 'forward', 'next', 'right'],
  keyline: 'landscape',
  parts: [
    { d: 'M4 12h16M14 6l6 6-6 6' },
  ],
});
