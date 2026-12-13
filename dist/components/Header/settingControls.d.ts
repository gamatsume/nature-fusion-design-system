/** Controls in drawerActions that change a setting (a Switch, a checkbox): activating one keeps the menu open. */
export declare const SETTING_CONTROLS = "label, input, select, textarea, [role=\"switch\"], [role=\"checkbox\"], [role=\"radio\"]";
/** onClick of the drawer's actions: links and buttons close the menu; a setting applies at once and stays in view. */
export declare function closeUnlessSetting(close: () => void): (e: {
    target: EventTarget | null;
}) => void;
