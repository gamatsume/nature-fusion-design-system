import type { ReactNode } from 'react';
import { useHashTarget } from './useHashTarget';

/**
 * Observation note (由来): observation → words → values. WRITING_RULES.md「観察ノート」.
 *
 *   ## 由来
 *
 *   <ObservationNote>
 *     <NoteObservation>
 *       <NoteItem id="obs-base-shape">何を見たか（1つの観察）</NoteItem>
 *     </NoteObservation>
 *     <NoteWords>どう名付けたか</NoteWords>
 *     <NoteValues>- [`--nf-…`](/styles/…) = 値</NoteValues>
 *   </ObservationNote>
 *
 * Each observation is a <NoteItem> with a stable id (obs-<theme or motion>-<what>): the「由来：」line of a component
 * page links to it. scripts/check-pages.mjs checks that the linked id exists.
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

/** 観察の1項目。部品ページの「由来：」からのリンク先（#obs-…）。 */
export function NoteItem({ id, children }: { id: string; children: ReactNode }) {
  useHashTarget(id);
  return (
    <p id={id} className="doc-observation__item" data-nf-landing-target="">
      {children}
    </p>
  );
}
