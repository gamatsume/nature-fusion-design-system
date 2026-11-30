import type { ReactNode } from 'react';

/**
 * Observation note (由来): observation → words → values. WRITING_RULES.md「観察ノート」.
 *
 *   ## 由来
 *
 *   <ObservationNote>
 *     <NoteObservation>何を見たか</NoteObservation>
 *     <NoteWords>どう名付けたか</NoteWords>
 *     <NoteValues>- [`--nf-…`](/styles/…) = 値</NoteValues>
 *   </ObservationNote>
 *
 * Inside <ObservationNote>, scripts/lint-docs.mjs does not flag R2 (reasons are allowed).
 */
export function ObservationNote({ children }: { children: ReactNode }) {
  return <dl className="doc-observation">{children}</dl>;
}

function Step({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="doc-observation__step">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** 観察：何を見たか。 */
export const NoteObservation = ({ children }: { children: ReactNode }) => <Step label="観察">{children}</Step>;
/** 言葉：どう名付けたか。 */
export const NoteWords = ({ children }: { children: ReactNode }) => <Step label="言葉">{children}</Step>;
/** 値：どのトークン・どの数値か（トークン名・params 名にリンク）。 */
export const NoteValues = ({ children }: { children: ReactNode }) => <Step label="値">{children}</Step>;
