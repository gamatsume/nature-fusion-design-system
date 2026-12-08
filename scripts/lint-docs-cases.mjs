// Cases for scripts/lint-docs.mjs: each exception area of WRITING_RULES.md, inside and outside.
// expect = rule ids of the findings (R5 / R6 / …, or 'voice:' for a misplaced voice: narrative).

const LONG = 'この一文は六十字を超えるように書いてある文で、例外の外では R6 の警告になり、例外の内では警告にならないことを確かめるための文である。';

export const cases = [
  // narrative (About・原則): です・ます (R5) and long sentences (R6)
  { name: 'narrative の内：です・ます', file: 'site/src/pages/principles/overview.mdx', src: '---\nvoice: narrative\n---\n\n観察から言葉にします。\n', expect: [] },
  { name: 'narrative の外：です・ます', file: 'site/src/pages/principles/overview.mdx', src: '観察から言葉にします。\n', expect: ['R5'] },
  { name: 'narrative の内：長い文', file: 'site/src/pages/principles/about.mdx', src: `---\nvoice: narrative\n---\n\n${LONG}\n`, expect: [] },
  { name: 'narrative の外：長い文', file: 'site/src/pages/principles/about.mdx', src: `${LONG}\n`, expect: ['R6'] },
  { name: 'narrative の内でも R1 は検出', file: 'site/src/pages/principles/about.mdx', src: '---\nvoice: narrative\n---\n\nボタンをクリックすると開く。\n', expect: ['R1'] },
  { name: 'narrative を置けないページ', file: 'site/src/pages/components/button.mdx', src: '---\nvoice: narrative\n---\n\n押すと送信します。\n', expect: ['voice:', 'R5'] },

  // rationale: <ObservationNote> (R2)
  {
    name: '観察ノートの内：理由',
    file: 'site/src/pages/themes/ocean.mdx',
    src: '<ObservationNote>\n  <NoteWords>\n    深い水では光が真上から届くので、影の向きを区別しやすくなる。\n  </NoteWords>\n</ObservationNote>\n',
    expect: [],
  },
  {
    name: '観察ノートの内：理由（Material）',
    file: 'site/src/pages/styles/material.mdx',
    src: '<ObservationNote>\n  <NoteWords>\n    霧は光を散らすので、縁だけが明るく見える。\n  </NoteWords>\n</ObservationNote>\n',
    expect: [],
  },
  {
    name: '観察ノートの外：理由',
    file: 'site/src/pages/themes/ocean.mdx',
    src: '<ObservationNote>\n  <NoteWords>深い海</NoteWords>\n</ObservationNote>\n\n影の向きを区別しやすくなる。\n',
    expect: ['R2'],
  },
  { name: '観察ノートの内でも R5 は検出', file: 'site/src/pages/themes/ocean.mdx', src: '<ObservationNote>\n  <NoteWords>\n    深い海です。\n  </NoteWords>\n</ObservationNote>\n', expect: ['R5'] },

  // rationale: 「由来」heading section (R2)
  { name: '由来の節の内：理由', file: 'site/src/pages/effects/yuki.mdx', src: '## 由来\n\n奥の雪ほど小さく遅く、本文と区別しやすくなる。\n', expect: [] },
  { name: '由来の節の外：理由', file: 'site/src/pages/effects/yuki.mdx', src: '## 由来\n\n奥の雪ほど小さい。\n\n## 表現\n\n本文と区別しやすくなる。\n', expect: ['R2'] },
  // rationale: 「根拠」on component pages (R2)
  { name: '部品の根拠の節の内：理由', file: 'site/src/pages/components/button.mdx', src: '### 根拠\n\n高さをそろえ、並べたときに区別しやすくなる。\n', expect: [] },
  { name: '部品の根拠の節の外：理由', file: 'site/src/pages/components/button.mdx', src: '### 根拠\n\n高さは 40px。\n\n## 使い方\n\n並べたときに区別しやすくなる。\n', expect: ['R2'] },
  { name: '部品でないページの根拠：理由', file: 'site/src/pages/styles/color.mdx', src: '## 根拠\n\n並べたときに区別しやすくなる。\n', expect: ['R2'] },
  { name: '分野の原則の内：理由', file: 'site/src/pages/effects/overview.mdx', src: '## 原則\n\n- 装飾なので、本文と区別しやすくなる。\n', expect: [] },
  { name: '場所の外の由来：理由', file: 'site/src/pages/components/button.mdx', src: '## 由来\n\n押した面が沈み、ほかの操作と区別しやすくなる。\n', expect: ['R2'] },
  { name: '場所の外の観察ノート：理由', file: 'site/src/pages/components/button.mdx', src: '<ObservationNote>\n  <NoteWords>\n    押すと沈むので、ほかの操作と区別しやすくなる。\n  </NoteWords>\n</ObservationNote>\n', expect: ['R2'] },

  // rationale: 「原則」heading section on a Style page (R2)
  { name: 'Style の原則の内：根拠', file: 'site/src/pages/styles/color.mdx', src: '## 原則\n\n明度をそろえると対比を予測しやすくなる。\n', expect: [] },
  { name: 'Style 以外の「原則」：根拠', file: 'site/src/pages/components/button.mdx', src: '## 原則\n\n明度をそろえると対比を予測しやすくなる。\n', expect: ['R2'] },

  // headings for the reader (R11): no「問い」, no question headings — also inside the exception areas
  { name: '見出し「問い」', file: 'site/src/pages/styles/color.mdx', src: '## 原則\n\n- 色は役割で呼ぶ。\n\n### 問い\n\n- 役割で呼べるか。\n', expect: ['R11'] },
  { name: '問いの見出し（narrative の内）', file: 'site/src/pages/principles/overview.mdx', src: '---\nvoice: narrative\n---\n\n### どの観察から来たか？\n', expect: ['R11'] },
  { name: '見出しでない問いの文', file: 'site/src/pages/components/dialog.mdx', src: '表の題は「削除しますか？」。\n', expect: [] },
  { name: '使う人に向けた見出し', file: 'site/src/pages/principles/accessibility.mdx', src: '### 部品を使うとき\n', expect: [] },

  // AI-ish copy (WRITING_RULES.md「AIっぽさ（文）」): warnings
  { name: '徳の言葉', file: 'site/src/pages/components/button.mdx', src: 'シームレスな操作。\n', expect: ['A1'] },
  { name: '徳の言葉：引用の UI 文は対象外', file: 'site/src/pages/components/button.mdx', src: '「シームレス」と書かない。\n', expect: [] },
  { name: '「ではなく」2回まで', file: 'site/src/pages/styles/color.mdx', src: '色ではなく光。\n\n線ではなく面。\n', expect: [] },
  { name: '「ではなく」3回目', file: 'site/src/pages/styles/color.mdx', src: '色ではなく光。\n\n線ではなく面。\n\n形というより影。\n', expect: ['A2'] },
];
