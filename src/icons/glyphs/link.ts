import { defineGlyph } from '../glyph';

export default defineGlyph({
  name: 'link',
  meaning: 'リンク・URL',
  aliases: ['リンク', 'URL', '共有', 'link', 'chain', 'permalink'],
  dense: true,
  keyline: 'square',
  parts: [
    { d: 'M10.2 13.8a3.6 3.6 0 0 0 5.1 0l3.1-3.1a3.6 3.6 0 0 0-5.1-5.1l-1 1' },
    { d: 'M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-3.1 3.1a3.6 3.6 0 0 0 5.1 5.1l1-1' },
  ],
});
