import { ReactNode } from 'react';
import { ButtonProps } from '../Button';
export interface MotionPreferenceProps {
    /** Where the choice is saved. Default: nf-motion (same key as motionScript). */
    storageKey?: string;
    children?: ReactNode;
}
/**
 * Page-wide pause of motion (WCAG 2.2.2). The state is <html data-motion="paused">; the choice is saved under `storageKey`.
 * Applies the saved choice on mount (without motionScript) and when back / forward restores the page (bfcache), and
 * follows other tabs.
 */
export declare function MotionPreference({ storageKey, children }: MotionPreferenceProps): import('react').JSX.Element;
/** Whether motion is paused on this page. false on the server and during hydration. */
export declare function useMotionPaused(): boolean;
/** The pause and its setter (saved under the MotionPreference key, else nf-motion). */
export declare function useMotionPreference(storageKey?: string): {
    paused: boolean;
    setPaused: (next: boolean) => void;
    toggle: () => void;
};
export interface MotionPauseToggleProps extends Omit<ButtonProps, 'onClick' | 'children'> {
    /** Where the choice is saved. Default: the MotionPreference key, else nf-motion. */
    storageKey?: string;
    /** Label while motion runs. Default: 動きを止める. */
    pauseLabel?: ReactNode;
    /** Label while motion is paused. Default: 動かす. */
    playLabel?: ReactNode;
    /** After the switch. */
    onPausedChange?: (paused: boolean) => void;
}
/**
 * Pauses / resumes motion on the page (<html data-motion="paused">), saved.
 * Labels are switched by CSS ([data-motion="paused"]): the same HTML on the server and the client.
 */
export declare function MotionPauseToggle({ storageKey, pauseLabel, playLabel, onPausedChange, variant, className, ...props }: MotionPauseToggleProps): import('react').JSX.Element;
