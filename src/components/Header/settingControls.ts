/** Controls in drawerActions that change a setting (a Switch, a checkbox): activating one keeps the menu open. */
export const SETTING_CONTROLS = 'label, input, select, textarea, [role="switch"], [role="checkbox"], [role="radio"]';

/** onClick of the drawer's actions: links and buttons close the menu; a setting applies at once and stays in view. */
export function closeUnlessSetting(close: () => void) {
  return (e: { target: EventTarget | null }) => {
    if (!(e.target instanceof Element && e.target.closest(SETTING_CONTROLS))) close();
  };
}
