export declare const breakpoints: {
    readonly sp: "0px";
    readonly tablet: "768px";
    readonly pc: "1024px";
    readonly wide: "1280px";
};
/** Modes; the first is the default. Switch with <html data-mode="…">. */
export declare const modes: readonly ["light", "dark"];
/** Themes; the first is the default. Switch with <html data-theme="…">. */
export declare const themeNames: readonly ["base", "mist", "moss", "ocean"];
/** Modes each theme supports (a theme with one mode is fixed to it). */
export declare const themeModes: {
    readonly base: readonly ["light", "dark"];
    readonly mist: readonly ["light", "dark"];
    readonly moss: readonly ["light", "dark"];
    readonly ocean: readonly ["dark"];
};
/** Modes a one-mode theme takes on part of a page only (data-mode on an element inside it). The page keeps themeModes. */
export declare const themeScopeModes: Partial<Record<ThemeName, readonly Mode[]>>;
/** Semantic raw values that differ from base, per theme × scope mode. */
export declare const themeScopeTokens: {
    readonly ocean: {
        readonly light: {
            readonly color: {
                readonly primary: {
                    readonly fill: "#3A5477";
                    readonly "on-fill": "#F8F9FF";
                };
                readonly "primary-container": {
                    readonly fill: "#E8F1FF";
                    readonly "on-fill": "#002645";
                };
                readonly secondary: {
                    readonly fill: "#365769";
                    readonly "on-fill": "#F4FAFF";
                };
                readonly "secondary-container": {
                    readonly fill: "#E3F4FE";
                    readonly "on-fill": "#01293C";
                };
                readonly "secondary-container-icon": "#365769";
                readonly tertiary: {
                    readonly fill: "#325957";
                    readonly "on-fill": "#E1FFFC";
                };
                readonly "tertiary-container": {
                    readonly fill: "#CDF9F5";
                    readonly "on-fill": "#022B28";
                };
                readonly data: {
                    readonly fill: "#345765";
                    readonly "on-fill": "#F3FBFE";
                };
                readonly surface: {
                    readonly "on-fill": "#01293C";
                };
                readonly "surface-container-low": {
                    readonly fill: "#F4FAFF";
                    readonly "on-fill": "#01293C";
                };
                readonly "surface-container": {
                    readonly fill: "#E3F4FE";
                    readonly "on-fill": "#01293C";
                };
                readonly "surface-container-high": {
                    readonly fill: "#B6D9F2";
                    readonly "on-fill": "#01293C";
                };
                readonly "surface-overlay": {
                    readonly "on-fill": "#01293C";
                };
                readonly "inverse-surface": {
                    readonly fill: "#01293C";
                    readonly "on-fill": "#E3F4FE";
                };
                readonly "on-surface-variant": "#365769";
                readonly outline: "#69889D";
                readonly "outline-variant": "#B6D9F2";
                readonly "outline-disabled": "#B6D9F2";
                readonly "table-stripe": "#F4FAFF";
                readonly "inverse-primary": "#BCD6FD";
                readonly "link-visited": "#524A88";
                readonly "effect-blossom": "#C98AC1";
                readonly "focus-ring": "#3A5477";
                readonly "scene-light": "#325957";
                readonly "scene-sky": "color-mix(in oklab, #E8F1FF 70%, #FFFFFF)";
                readonly "scene-beam": "color-mix(in oklab, #325957 7%, transparent)";
                readonly "scene-leaf": "color-mix(in oklab, #325957 30%, transparent)";
                readonly "scene-earth": "#FFFFFF";
            };
            readonly elevation: {
                readonly level1: "1px 4px 24px rgb(0 0 0 / 0.14)";
                readonly level2: "1px 10px 60px rgb(0 0 0 / 0.182)";
            };
            readonly "font-feature": {
                readonly heading: "\"palt\"";
            };
            readonly grid: {
                readonly gutter: {
                    readonly sp: "16px";
                    readonly tablet: "32px";
                    readonly pc: "40px";
                    readonly wide: "40px";
                };
                readonly margin: {
                    readonly sp: "24px";
                    readonly tablet: "52px";
                    readonly pc: "84px";
                    readonly wide: "84px";
                };
                readonly "max-width": "1440px";
            };
            readonly "letter-spacing": {
                readonly heading: "0.04em";
            };
            readonly light: {
                readonly angle: "8deg";
                readonly softness: 1.5;
            };
            readonly material: {
                readonly blur: "20px";
                readonly edge: "inset calc(sin(8deg) * 1px) calc(cos(8deg) * 1px) 0 #FFFFFF";
                readonly grain: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.004 0 0 0 0 0.161 0 0 0 0 0.235 0.144 0 0 0 -0.08'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.004 0 0 0 0 0.161 0 0 0 0 0.235 0.18 0 0 0 -0.1'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)";
                readonly "scrim-blur": "6px";
            };
            readonly motion: {
                readonly shimmer: {
                    readonly duration: "200ms";
                };
                readonly surface: {
                    readonly duration: "400ms";
                    readonly easing: "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)";
                    readonly distance: "8px";
                    readonly to: "1px 4px 24px rgb(0 0 0 / 0.14)";
                };
                readonly swell: {
                    readonly duration: "600ms";
                    readonly easing: "cubic-bezier(0.05, 0.7, 0.1, 1)";
                    readonly distance: "24px";
                    readonly to: "1px 10px 60px rgb(0 0 0 / 0.182)";
                };
                readonly settle: {
                    readonly duration: "300ms";
                    readonly easing: "cubic-bezier(0.16, 0, 0.42, 0.32)";
                    readonly distance: "8px";
                    readonly from: "1px 4px 24px rgb(0 0 0 / 0.14)";
                };
                readonly current: {
                    readonly duration: "400ms";
                    readonly easing: "cubic-bezier(0.45, 0, 0.25, 1)";
                };
            };
            readonly "motion-ambient": {
                readonly duration: "15000ms";
            };
            readonly rhythm: {
                readonly tight: {
                    readonly sp: "8px";
                    readonly tablet: "12px";
                    readonly pc: "12px";
                    readonly wide: "12px";
                };
                readonly lead: {
                    readonly sp: "104px";
                    readonly tablet: "104px";
                    readonly pc: "136px";
                    readonly wide: "136px";
                };
                readonly section: {
                    readonly sp: "168px";
                    readonly tablet: "212px";
                    readonly pc: "220px";
                    readonly wide: "220px";
                };
            };
            readonly shape: {
                readonly "corner-m": "16px";
                readonly "corner-l": "24px";
                readonly card: "24px";
                readonly drawer: "24px";
                readonly "menu-button": "16px";
            };
            readonly space: {
                readonly "3xs": {
                    readonly sp: "6px";
                    readonly tablet: "6px";
                    readonly pc: "8px";
                    readonly wide: "8px";
                };
                readonly "2xs": {
                    readonly sp: "8px";
                    readonly tablet: "12px";
                    readonly pc: "12px";
                    readonly wide: "12px";
                };
                readonly l: {
                    readonly sp: "84px";
                    readonly tablet: "84px";
                    readonly pc: "96px";
                    readonly wide: "96px";
                };
                readonly xl: {
                    readonly sp: "104px";
                    readonly tablet: "104px";
                    readonly pc: "136px";
                    readonly wide: "136px";
                };
                readonly "2xl": {
                    readonly sp: "136px";
                    readonly tablet: "168px";
                    readonly pc: "168px";
                    readonly wide: "168px";
                };
                readonly "3xl": {
                    readonly sp: "168px";
                    readonly tablet: "212px";
                    readonly pc: "212px";
                    readonly wide: "212px";
                };
            };
            readonly typescale: {
                readonly headline: {
                    readonly size: {
                        readonly sp: "24px";
                        readonly tablet: "40px";
                        readonly pc: "40px";
                        readonly wide: "40px";
                    };
                    readonly weight: 500;
                };
                readonly "headline-sm": {
                    readonly size: {
                        readonly sp: "24px";
                        readonly tablet: "40px";
                        readonly pc: "40px";
                        readonly wide: "40px";
                    };
                    readonly weight: 500;
                };
                readonly "title-xl": {
                    readonly weight: 500;
                };
                readonly "title-lg": {
                    readonly weight: 500;
                };
                readonly "title-md": {
                    readonly weight: 500;
                };
                readonly "title-sm": {
                    readonly weight: 500;
                };
                readonly "body-md": {
                    readonly size: {
                        readonly sp: "16px";
                        readonly tablet: "18px";
                        readonly pc: "18px";
                        readonly wide: "18px";
                    };
                };
            };
        };
    };
};
/** Primitive palettes in display order (hue = CIELCh D65 hue, null for gray). */
export declare const colorPalettes: readonly [{
    readonly name: "350";
    readonly hue: 350;
}, {
    readonly name: "330";
    readonly hue: 330;
}, {
    readonly name: "300";
    readonly hue: 300.6;
}, {
    readonly name: "270";
    readonly hue: 270;
}, {
    readonly name: "250";
    readonly hue: 250;
}, {
    readonly name: "235";
    readonly hue: 235;
}, {
    readonly name: "220";
    readonly hue: 220;
}, {
    readonly name: "190";
    readonly hue: 190;
}, {
    readonly name: "160";
    readonly hue: 160;
}, {
    readonly name: "130";
    readonly hue: 130;
}, {
    readonly name: "100";
    readonly hue: 100;
}, {
    readonly name: "70";
    readonly hue: 70;
}, {
    readonly name: "40";
    readonly hue: 40;
}, {
    readonly name: "10";
    readonly hue: 10;
}, {
    readonly name: "gray";
    readonly hue: null;
}];
/** Primitive color tones (= CIE L*), light to dark. */
export declare const colorTones: readonly [98, 95, 85, 75, 65, 55, 45, 35, 25, 15, 5];
/** Primitive raw values. Use semantic tokens in product code. */
export declare const ref: {
    readonly color: {
        readonly "10": {
            readonly "5": "#2B000C";
            readonly "15": "#52001E";
            readonly "25": "#6E1D34";
            readonly "35": "#893749";
            readonly "45": "#A55061";
            readonly "55": "#C16A7A";
            readonly "65": "#DF8493";
            readonly "75": "#FB9EAD";
            readonly "85": "#FFC7CE";
            readonly "95": "#FFECEE";
            readonly "98": "#FEF7F7";
        };
        readonly "40": {
            readonly "5": "#2E0002";
            readonly "15": "#4E0D05";
            readonly "25": "#69241C";
            readonly "35": "#853E31";
            readonly "45": "#A0554A";
            readonly "55": "#BD6F60";
            readonly "65": "#D9877A";
            readonly "75": "#F7A392";
            readonly "85": "#FFC8BD";
            readonly "95": "#FFEDEA";
            readonly "98": "#FFF9F6";
        };
        readonly "70": {
            readonly "5": "#220A00";
            readonly "15": "#3A2000";
            readonly "25": "#53351B";
            readonly "35": "#6B4B2F";
            readonly "45": "#856346";
            readonly "55": "#A37D5E";
            readonly "65": "#BD9776";
            readonly "75": "#DCB192";
            readonly "85": "#F7CCAB";
            readonly "95": "#FFEDDF";
            readonly "98": "#FFF9F4";
        };
        readonly "100": {
            readonly "5": "#121100";
            readonly "15": "#292601";
            readonly "25": "#3E3D19";
            readonly "35": "#57542E";
            readonly "45": "#716C44";
            readonly "55": "#8A855E";
            readonly "65": "#A49F78";
            readonly "75": "#C0B990";
            readonly "85": "#DCD5AC";
            readonly "95": "#F8F2C6";
            readonly "98": "#FFFADA";
        };
        readonly "130": {
            readonly "5": "#021501";
            readonly "15": "#0E2C00";
            readonly "25": "#234318";
            readonly "35": "#3A5A2F";
            readonly "45": "#537346";
            readonly "55": "#6B8E5D";
            readonly "65": "#84A777";
            readonly "75": "#9FC390";
            readonly "85": "#B9DFAC";
            readonly "95": "#D5FBC8";
            readonly "98": "#EBFFE1";
        };
        readonly "160": {
            readonly "5": "#00160A";
            readonly "15": "#002C1B";
            readonly "25": "#184430";
            readonly "35": "#315B46";
            readonly "45": "#47745E";
            readonly "55": "#638D78";
            readonly "65": "#7BA791";
            readonly "75": "#97C4AB";
            readonly "85": "#B0DFC6";
            readonly "95": "#CCFBE2";
            readonly "98": "#E6FFF0";
        };
        readonly "190": {
            readonly "5": "#001414";
            readonly "15": "#022B28";
            readonly "25": "#1A4140";
            readonly "35": "#325957";
            readonly "45": "#4A716F";
            readonly "55": "#628C89";
            readonly "65": "#7CA5A3";
            readonly "75": "#97C0BB";
            readonly "85": "#B1DDD9";
            readonly "95": "#CDF9F5";
            readonly "98": "#E1FFFC";
        };
        readonly "220": {
            readonly "5": "#00131A";
            readonly "15": "#002A32";
            readonly "25": "#1C4149";
            readonly "35": "#335860";
            readonly "45": "#4D7079";
            readonly "55": "#658A92";
            readonly "65": "#7DA4AE";
            readonly "75": "#99BEC9";
            readonly "85": "#B4DBE5";
            readonly "95": "#D7F8FF";
            readonly "98": "#EDFDFE";
        };
        readonly "235": {
            readonly "5": "#011319";
            readonly "15": "#022A36";
            readonly "25": "#19404E";
            readonly "35": "#345765";
            readonly "45": "#4C707E";
            readonly "55": "#668998";
            readonly "65": "#7EA3B4";
            readonly "75": "#99BECF";
            readonly "85": "#B3DAEC";
            readonly "95": "#DEF4FF";
            readonly "98": "#F3FBFE";
        };
        readonly "250": {
            readonly "5": "#011321";
            readonly "15": "#01293C";
            readonly "25": "#1C3F53";
            readonly "35": "#365769";
            readonly "45": "#4D6E83";
            readonly "55": "#69889D";
            readonly "65": "#81A2B9";
            readonly "75": "#9CBDD4";
            readonly "85": "#B6D9F2";
            readonly "95": "#E3F4FE";
            readonly "98": "#F4FAFF";
        };
        readonly "270": {
            readonly "5": "#001126";
            readonly "15": "#002645";
            readonly "25": "#1E3D5E";
            readonly "35": "#3A5477";
            readonly "45": "#526C91";
            readonly "55": "#6B85AA";
            readonly "65": "#869FC6";
            readonly "75": "#A0BAE3";
            readonly "85": "#BCD6FD";
            readonly "95": "#E8F1FF";
            readonly "98": "#F8F9FF";
        };
        readonly "300": {
            readonly "5": "#06093E";
            readonly "15": "#211E55";
            readonly "25": "#3A326E";
            readonly "35": "#524A88";
            readonly "45": "#6C62A3";
            readonly "55": "#887BBC";
            readonly "65": "#A297DA";
            readonly "75": "#BDB0F4";
            readonly "85": "#DBCEFF";
            readonly "95": "#F3EDFF";
            readonly "98": "#F9F8FF";
        };
        readonly "330": {
            readonly "5": "#280024";
            readonly "15": "#440C41";
            readonly "25": "#5E265B";
            readonly "35": "#783E71";
            readonly "45": "#93568B";
            readonly "55": "#AD70A6";
            readonly "65": "#C98AC1";
            readonly "75": "#E6A4DC";
            readonly "85": "#FEC2F6";
            readonly "95": "#FFEBFD";
            readonly "98": "#FFF7FE";
        };
        readonly "350": {
            readonly "5": "#2A0017";
            readonly "15": "#50002F";
            readonly "25": "#691E45";
            readonly "35": "#84375F";
            readonly "45": "#9F5076";
            readonly "55": "#BC6A91";
            readonly "65": "#DA84AA";
            readonly "75": "#F6A0C6";
            readonly "85": "#FFC4DD";
            readonly "95": "#FFEBF4";
            readonly "98": "#FFF8FC";
        };
        readonly gray: {
            readonly "5": "#151011";
            readonly "15": "#262626";
            readonly "25": "#3B3B3B";
            readonly "35": "#525152";
            readonly "45": "#6A6A6A";
            readonly "55": "#848484";
            readonly "65": "#9E9E9E";
            readonly "75": "#B9B9B9";
            readonly "85": "#D4D4D4";
            readonly "95": "#F1F1F1";
            readonly "98": "#F9F9F9";
        };
        readonly white: "#FFFFFF";
        readonly black: "#000000";
        readonly "moss-gray": {
            readonly "5": "#141614";
            readonly "15": "#232724";
            readonly "20": "#2D312E";
            readonly "25": "#383C39";
            readonly "35": "#4F5350";
        };
    };
    readonly dimension: {
        readonly "2": "2px";
        readonly "4": "4px";
        readonly "6": "6px";
        readonly "8": "8px";
        readonly "12": "12px";
        readonly "14": "14px";
        readonly "16": "16px";
        readonly "20": "20px";
        readonly "24": "24px";
        readonly "28": "28px";
        readonly "32": "32px";
        readonly "36": "36px";
        readonly "40": "40px";
        readonly "44": "44px";
        readonly "48": "48px";
        readonly "52": "52px";
        readonly "56": "56px";
        readonly "64": "64px";
        readonly "84": "84px";
        readonly "96": "96px";
        readonly "104": "104px";
        readonly "136": "136px";
        readonly "140": "140px";
        readonly "168": "168px";
        readonly "212": "212px";
        readonly "220": "220px";
        readonly "360": "360px";
        readonly "400": "400px";
        readonly "560": "560px";
        readonly "800": "800px";
        readonly "960": "960px";
        readonly "1200": "1200px";
        readonly "1440": "1440px";
        readonly "1600": "1600px";
    };
    readonly duration: {
        readonly "0": "0ms";
        readonly "100": "100ms";
        readonly "150": "150ms";
        readonly "200": "200ms";
        readonly "250": "250ms";
        readonly "300": "300ms";
        readonly "400": "400ms";
        readonly "500": "500ms";
        readonly "600": "600ms";
        readonly "800": "800ms";
    };
    readonly easing: {
        readonly linear: "cubic-bezier(0, 0, 1, 1)";
        readonly in: "cubic-bezier(0.4, 0, 1, 1)";
        readonly out: "cubic-bezier(0.2, 0, 0, 1)";
        readonly "in-out": "cubic-bezier(0.4, 0, 0.2, 1)";
        readonly "out-gentle": "cubic-bezier(0.05, 0.7, 0.1, 1)";
        readonly "out-buoyant": "cubic-bezier(0.3, 1.6, 0.5, 1)";
        readonly "in-out-gentle": "cubic-bezier(0.45, 0, 0.25, 1)";
        readonly "in-terminal": "cubic-bezier(0.16, 0, 0.42, 0.32)";
        readonly "out-friction": "cubic-bezier(0.33, 0.67, 0.67, 1)";
        readonly "spring-buoyant": "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)";
        readonly "spring-firm": "linear(0, 0.07, 0.223, 0.401, 0.569, 0.711, 0.822, 0.902, 0.956, 0.99, 1.009, 1.018, 1.02, 1.019, 1.016, 1.012, 1.009, 1.006, 1.004, 1.002, 1.001, 1, 1, 1, 1)";
    };
    readonly "font-family": {
        readonly latin: readonly ["Montserrat"];
        readonly ja: readonly ["Noto Sans JP"];
    };
    readonly "font-size": {
        readonly "11": "11px";
        readonly "12": "12px";
        readonly "13": "13px";
        readonly "14": "14px";
        readonly "15": "15px";
        readonly "16": "16px";
        readonly "18": "18px";
        readonly "20": "20px";
        readonly "21": "21px";
        readonly "24": "24px";
        readonly "32": "32px";
        readonly "40": "40px";
        readonly "48": "48px";
        readonly "64": "64px";
        readonly "96": "96px";
        readonly "192": "192px";
    };
    readonly "font-weight": {
        readonly "400": 400;
        readonly "500": 500;
        readonly "600": 600;
        readonly "700": 700;
    };
    readonly "letter-spacing": {
        readonly "0": "0em";
        readonly "4": "0.04em";
        readonly "12": "0.12em";
        readonly "20": "0.2em";
        readonly "minus-2": "-0.02em";
    };
    readonly "line-height": {
        readonly "120": 1.2;
        readonly "130": 1.3;
        readonly "140": 1.4;
        readonly "145": 1.45;
        readonly "150": 1.5;
        readonly "160": 1.6;
        readonly "170": 1.7;
    };
    readonly radius: {
        readonly "0": "0px";
        readonly "4": "4px";
        readonly "6": "6px";
        readonly "8": "8px";
        readonly "12": "12px";
        readonly "16": "16px";
        readonly "24": "24px";
        readonly "9999": "9999px";
    };
    /** @deprecated V1 alias of `ref.dimension`. Removed in V2. */
    readonly spacing: {
        readonly "2": "2px";
        readonly "4": "4px";
        readonly "6": "6px";
        readonly "8": "8px";
        readonly "12": "12px";
        readonly "16": "16px";
        readonly "20": "20px";
        readonly "24": "24px";
        readonly "32": "32px";
        readonly "40": "40px";
        readonly "52": "52px";
        readonly "64": "64px";
        readonly "84": "84px";
        readonly "104": "104px";
        readonly "136": "136px";
        readonly "168": "168px";
        readonly "212": "212px";
        readonly "220": "220px";
    };
    /** @deprecated V1 alias of `ref.dimension`. Removed in V2. */
    readonly size: {
        readonly "140": "140px";
        readonly "360": "360px";
        readonly "960": "960px";
        readonly "1200": "1200px";
        readonly "1440": "1440px";
        readonly "1600": "1600px";
    };
};
/** Semantic raw values (resolved, base theme). Responsive tokens hold one value per breakpoint; mode tokens one per mode. */
export declare const tokens: {
    readonly color: {
        readonly primary: {
            readonly fill: {
                readonly light: "#211E55";
                readonly dark: "#DBCEFF";
            };
            readonly "on-fill": {
                readonly light: "#F9F8FF";
                readonly dark: "#211E55";
            };
        };
        readonly "primary-container": {
            readonly fill: {
                readonly light: "#F3EDFF";
                readonly dark: "#3A326E";
            };
            readonly "on-fill": {
                readonly light: "#211E55";
                readonly dark: "#F3EDFF";
            };
        };
        readonly secondary: {
            readonly fill: {
                readonly light: "#3A5477";
                readonly dark: "#BCD6FD";
            };
            readonly "on-fill": {
                readonly light: "#F8F9FF";
                readonly dark: "#002645";
            };
        };
        readonly "secondary-container": {
            readonly fill: {
                readonly light: "#E8F1FF";
                readonly dark: "#1E3D5E";
            };
            readonly "on-fill": {
                readonly light: "#002645";
                readonly dark: "#E8F1FF";
            };
        };
        readonly "secondary-container-icon": {
            readonly light: "#3A5477";
            readonly dark: "#BCD6FD";
        };
        readonly tertiary: {
            readonly fill: {
                readonly light: "#3A5A2F";
                readonly dark: "#B9DFAC";
            };
            readonly "on-fill": {
                readonly light: "#EBFFE1";
                readonly dark: "#0E2C00";
            };
        };
        readonly "tertiary-container": {
            readonly fill: {
                readonly light: "#D5FBC8";
                readonly dark: "#234318";
            };
            readonly "on-fill": {
                readonly light: "#0E2C00";
                readonly dark: "#D5FBC8";
            };
        };
        readonly error: {
            readonly fill: {
                readonly light: "#893749";
                readonly dark: "#FFC7CE";
            };
            readonly "on-fill": {
                readonly light: "#FEF7F7";
                readonly dark: "#52001E";
            };
        };
        readonly "error-container": {
            readonly fill: {
                readonly light: "#FFECEE";
                readonly dark: "#6E1D34";
            };
            readonly "on-fill": {
                readonly light: "#52001E";
                readonly dark: "#FFECEE";
            };
        };
        readonly "error-container-icon": {
            readonly light: "#893749";
            readonly dark: "#FFC7CE";
        };
        readonly success: {
            readonly fill: {
                readonly light: "#315B46";
                readonly dark: "#B0DFC6";
            };
            readonly "on-fill": {
                readonly light: "#E6FFF0";
                readonly dark: "#002C1B";
            };
        };
        readonly "success-container": {
            readonly fill: {
                readonly light: "#CCFBE2";
                readonly dark: "#184430";
            };
            readonly "on-fill": {
                readonly light: "#002C1B";
                readonly dark: "#CCFBE2";
            };
        };
        readonly "success-container-icon": {
            readonly light: "#315B46";
            readonly dark: "#B0DFC6";
        };
        readonly warning: {
            readonly fill: {
                readonly light: "#6B4B2F";
                readonly dark: "#F7CCAB";
            };
            readonly "on-fill": {
                readonly light: "#FFF9F4";
                readonly dark: "#3A2000";
            };
        };
        readonly "warning-container": {
            readonly fill: {
                readonly light: "#FFEDDF";
                readonly dark: "#53351B";
            };
            readonly "on-fill": {
                readonly light: "#3A2000";
                readonly dark: "#FFEDDF";
            };
        };
        readonly "warning-container-icon": {
            readonly light: "#6B4B2F";
            readonly dark: "#F7CCAB";
        };
        readonly data: {
            readonly fill: {
                readonly light: "#524A88";
                readonly dark: "#A297DA";
            };
            readonly "on-fill": {
                readonly light: "#F9F8FF";
                readonly dark: "#06093E";
            };
        };
        readonly surface: {
            readonly fill: {
                readonly light: "#FFFFFF";
                readonly dark: "#151011";
            };
            readonly "on-fill": {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
        };
        readonly "surface-container-low": {
            readonly fill: {
                readonly light: "#F9F9F9";
                readonly dark: "#262626";
            };
            readonly "on-fill": {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
        };
        readonly "surface-container": {
            readonly fill: {
                readonly light: "#F1F1F1";
                readonly dark: "#3B3B3B";
            };
            readonly "on-fill": {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
        };
        readonly "surface-container-high": {
            readonly fill: {
                readonly light: "#D4D4D4";
                readonly dark: "#525152";
            };
            readonly "on-fill": {
                readonly light: "#262626";
                readonly dark: "#F9F9F9";
            };
        };
        readonly "surface-overlay": {
            readonly fill: {
                readonly light: "#FFFFFF";
                readonly dark: "#3B3B3B";
            };
            readonly "on-fill": {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
        };
        readonly "card-fill": {
            readonly light: "#FFFFFF";
            readonly dark: "#151011";
        };
        readonly "inverse-surface": {
            readonly fill: {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
            readonly "on-fill": {
                readonly light: "#F1F1F1";
                readonly dark: "#262626";
            };
        };
        readonly "on-surface-variant": {
            readonly light: "#525152";
            readonly dark: "#B9B9B9";
        };
        readonly outline: {
            readonly light: "#848484";
            readonly dark: "#9E9E9E";
        };
        readonly "outline-variant": {
            readonly light: "#D4D4D4";
            readonly dark: "#525152";
        };
        readonly "outline-disabled": {
            readonly light: "#D4D4D4";
            readonly dark: "#525152";
        };
        readonly "table-stripe": {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly "inverse-primary": {
            readonly light: "#DBCEFF";
            readonly dark: "#211E55";
        };
        readonly "link-visited": {
            readonly light: "#3A5477";
            readonly dark: "#A0BAE3";
        };
        readonly scrim: "#000000";
        readonly "effect-blossom": {
            readonly light: "#DA84AA";
            readonly dark: "#FFC4DD";
        };
        readonly "effect-ember": {
            readonly light: "#D9877A";
            readonly dark: "#F7A392";
        };
        readonly "effect-sunlight": "#F7CCAB";
        readonly "focus-ring": {
            readonly light: "#211E55";
            readonly dark: "#DBCEFF";
        };
        readonly "scene-light": {
            readonly light: "#F7CCAB";
            readonly dark: "color-mix(in oklab, #F1F1F1, #F7CCAB 12%)";
        };
        readonly "scene-sky": {
            readonly light: "color-mix(in oklab, color-mix(in oklab, #3A5A2F, #F7CCAB 65%) 52%, #FFFFFF)";
            readonly dark: "color-mix(in oklab, #3A326E 55%, #151011)";
        };
        readonly "scene-beam": {
            readonly light: "color-mix(in oklab, #F7CCAB 22%, #FFFFFF)";
            readonly dark: "color-mix(in oklab, color-mix(in oklab, #F1F1F1, #F7CCAB 12%) 20%, transparent)";
        };
        readonly "scene-dust": {
            readonly light: "#FFFFFF";
            readonly dark: "color-mix(in oklab, color-mix(in oklab, #F1F1F1, #F7CCAB 12%) 75%, transparent)";
        };
        readonly "scene-leaf": {
            readonly light: "color-mix(in oklab, #3A5A2F 30%, transparent)";
            readonly dark: "color-mix(in oklab, #151011 70%, transparent)";
        };
        readonly "scene-earth": {
            readonly light: "color-mix(in oklab, #3A5A2F 12%, #D4D4D4)";
            readonly dark: "color-mix(in oklab, #B9DFAC 12%, #525152)";
        };
        readonly "scene-glint": {
            readonly light: "#FFFFFF";
            readonly dark: "#F1F1F1";
        };
    };
    readonly elevation: {
        readonly level0: "0px 0px 0px rgb(0 0 0 / 0)";
        readonly level1: {
            readonly light: "2px 4px 16px rgb(0 0 0 / 0.14)";
            readonly dark: "2px 4px 16px rgb(0 0 0 / 0.4)";
        };
        readonly level2: {
            readonly light: "5px 9px 40px rgb(0 0 0 / 0.182)";
            readonly dark: "5px 9px 40px rgb(0 0 0 / 0.52)";
        };
    };
    readonly "font-family": {
        readonly base: readonly ["Montserrat", "Noto Sans JP", "sans-serif"];
    };
    readonly "font-feature": {
        readonly heading: "normal";
    };
    readonly "font-weight": {
        readonly regular: 400;
        readonly medium: 500;
        readonly semibold: 600;
        readonly bold: 700;
    };
    readonly grid: {
        readonly columns: {
            readonly sp: 4;
            readonly tablet: 8;
            readonly pc: 12;
            readonly wide: 12;
        };
        readonly gutter: {
            readonly sp: "16px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly margin: {
            readonly sp: "20px";
            readonly tablet: "32px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
        readonly "max-width": "1200px";
        readonly offset: {
            readonly sp: 0;
            readonly tablet: 0;
            readonly pc: 4;
            readonly wide: 4;
        };
    };
    readonly icon: {
        readonly weight: 400;
        readonly "line-cap": "round";
        readonly "line-join": "round";
        readonly "info-fill": "1";
    };
    readonly layer: {
        readonly sticky: 40;
        readonly header: 50;
        readonly overlay: 100;
        readonly dialog: 101;
        readonly popover: 110;
    };
    readonly "letter-spacing": {
        readonly tight: "-0.02em";
        readonly normal: "0em";
        readonly wide: "0.04em";
        readonly wider: "0.12em";
        readonly widest: "0.2em";
        readonly heading: "0em";
    };
    readonly light: {
        readonly angle: "27deg";
        readonly intensity: {
            readonly light: 0.35;
            readonly dark: 1;
        };
        readonly softness: 1;
    };
    readonly material: {
        readonly blur: "12px";
        readonly opacity: {
            readonly light: "86%";
            readonly dark: "80%";
        };
        readonly "edge-color": {
            readonly light: "#FFFFFF";
            readonly dark: "color-mix(in oklab, #F1F1F1 22%, transparent)";
        };
        readonly edge: {
            readonly light: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 #FFFFFF";
            readonly dark: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 color-mix(in oklab, #F1F1F1 22%, transparent)";
        };
        readonly grain: {
            readonly light: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.112 0 0 0 -0.032'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14 0 0 0 -0.04'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)";
            readonly dark: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.078 0 0 0 -0.022'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.098 0 0 0 -0.028'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)";
        };
        readonly "scrim-blur": "2px";
    };
    readonly motion: {
        readonly shimmer: {
            readonly duration: "150ms";
            readonly easing: "cubic-bezier(0.2, 0, 0, 1)";
            readonly distance: "0px";
            readonly from: "0px 0px 0px rgb(0 0 0 / 0)";
            readonly to: "0px 0px 0px rgb(0 0 0 / 0)";
        };
        readonly surface: {
            readonly duration: "200ms";
            readonly easing: "cubic-bezier(0.2, 0, 0, 1)";
            readonly distance: "4px";
            readonly from: "0px 0px 0px rgb(0 0 0 / 0)";
            readonly to: {
                readonly light: "2px 4px 16px rgb(0 0 0 / 0.14)";
                readonly dark: "2px 4px 16px rgb(0 0 0 / 0.4)";
            };
        };
        readonly swell: {
            readonly duration: "250ms";
            readonly easing: "cubic-bezier(0.2, 0, 0, 1)";
            readonly distance: "16px";
            readonly from: "0px 0px 0px rgb(0 0 0 / 0)";
            readonly to: {
                readonly light: "5px 9px 40px rgb(0 0 0 / 0.182)";
                readonly dark: "5px 9px 40px rgb(0 0 0 / 0.52)";
            };
        };
        readonly settle: {
            readonly duration: "150ms";
            readonly easing: "cubic-bezier(0.4, 0, 1, 1)";
            readonly distance: "4px";
            readonly from: {
                readonly light: "2px 4px 16px rgb(0 0 0 / 0.14)";
                readonly dark: "2px 4px 16px rgb(0 0 0 / 0.4)";
            };
            readonly to: "0px 0px 0px rgb(0 0 0 / 0)";
        };
        readonly current: {
            readonly duration: "200ms";
            readonly easing: "cubic-bezier(0.4, 0, 0.2, 1)";
            readonly distance: "0px";
            readonly from: "0px 0px 0px rgb(0 0 0 / 0)";
            readonly to: "0px 0px 0px rgb(0 0 0 / 0)";
        };
    };
    readonly "motion-instant": {
        readonly duration: "0ms";
    };
    readonly "motion-linear": {
        readonly easing: "cubic-bezier(0, 0, 1, 1)";
    };
    readonly "motion-ambient": {
        readonly duration: "12000ms";
    };
    readonly opacity: {
        readonly scrim: {
            readonly light: "40%";
            readonly dark: "64%";
        };
    };
    readonly rhythm: {
        readonly tight: {
            readonly sp: "12px";
            readonly tablet: "16px";
            readonly pc: "16px";
            readonly wide: "16px";
        };
        readonly group: {
            readonly sp: "52px";
            readonly tablet: "52px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly lead: {
            readonly sp: "84px";
            readonly tablet: "104px";
            readonly pc: "104px";
            readonly wide: "104px";
        };
        readonly section: {
            readonly sp: "136px";
            readonly tablet: "168px";
            readonly pc: "220px";
            readonly wide: "220px";
        };
    };
    readonly shape: {
        readonly "corner-none": "0px";
        readonly "corner-xs": "4px";
        readonly "corner-s": "8px";
        readonly "corner-m": "12px";
        readonly "corner-l": "16px";
        readonly "corner-full": "9999px";
        readonly card: "12px";
        readonly control: "8px";
        readonly button: "9999px";
        readonly inner: "4px";
        readonly drawer: "16px";
        readonly "menu-button": "12px";
    };
    readonly size: {
        readonly indicator: "3px";
        readonly "control-xs": "36px";
        readonly "control-s": "36px";
        readonly "control-m": "48px";
        readonly "control-l": "48px";
        readonly "control-item": "44px";
        readonly "icon-xs": "16px";
        readonly "icon-s": "16px";
        readonly "icon-m": "20px";
        readonly "icon-l": "24px";
        readonly "drawer-width": "360px";
        readonly "dialog-width": "560px";
        readonly "hero-height": "88vh";
        readonly "hero-max-height": "960px";
        readonly "footer-column-min": "140px";
        readonly "effect-glow": "280px";
        readonly "effect-afterglow": "200px";
        readonly "effect-reveal": "170px";
        readonly "effect-reveal-trail": "120px";
        readonly "card-plain-row-gap": {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
        readonly "line-surface": "1px";
        readonly "line-rule": "1px";
        readonly "control-focus-offset": "-1px";
        readonly "field-error-icon": "0px";
        readonly "header-gap": "16px";
        readonly "header-actions-gap": "8px";
        readonly "header-button-padding": "16px";
        readonly "menu-button": "48px";
        readonly "footer-link-column-min": "0px";
        readonly "card-padding": "24px";
        readonly "banner-stack-gap": "0px";
        readonly "calendar-error-dot-hole": "0%";
    };
    readonly space: {
        readonly "4xs": "4px";
        readonly "3xs": "8px";
        readonly "2xs": {
            readonly sp: "12px";
            readonly tablet: "16px";
            readonly pc: "16px";
            readonly wide: "16px";
        };
        readonly xs: {
            readonly sp: "20px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly s: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
        readonly m: {
            readonly sp: "52px";
            readonly tablet: "52px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly l: {
            readonly sp: "64px";
            readonly tablet: "84px";
            readonly pc: "84px";
            readonly wide: "84px";
        };
        readonly xl: {
            readonly sp: "84px";
            readonly tablet: "104px";
            readonly pc: "104px";
            readonly wide: "104px";
        };
        readonly "2xl": {
            readonly sp: "104px";
            readonly tablet: "136px";
            readonly pc: "136px";
            readonly wide: "136px";
        };
        readonly "3xl": {
            readonly sp: "136px";
            readonly tablet: "168px";
            readonly pc: "168px";
            readonly wide: "168px";
        };
        readonly "4xl": {
            readonly sp: "212px";
            readonly tablet: "212px";
            readonly pc: "220px";
            readonly wide: "220px";
        };
        readonly component: {
            readonly xs: "4px";
            readonly s: "8px";
            readonly m: "12px";
            readonly l: "16px";
            readonly xl: "24px";
        };
    };
    readonly typescale: {
        readonly "display-xl": {
            readonly size: {
                readonly sp: "64px";
                readonly tablet: "96px";
                readonly pc: "192px";
                readonly wide: "192px";
            };
            readonly "line-height": 1.2;
            readonly weight: 700;
        };
        readonly "display-lg": {
            readonly size: {
                readonly sp: "64px";
                readonly tablet: "96px";
                readonly pc: "192px";
                readonly wide: "192px";
            };
            readonly "line-height": 1.2;
            readonly weight: 700;
        };
        readonly "display-md": {
            readonly size: {
                readonly sp: "32px";
                readonly tablet: "64px";
                readonly pc: "96px";
                readonly wide: "96px";
            };
            readonly "line-height": 1.2;
            readonly weight: 700;
        };
        readonly "display-sm": {
            readonly size: {
                readonly sp: "32px";
                readonly tablet: "32px";
                readonly pc: "64px";
                readonly wide: "64px";
            };
            readonly "line-height": 1.2;
            readonly weight: 700;
        };
        readonly headline: {
            readonly size: {
                readonly sp: "24px";
                readonly tablet: "32px";
                readonly pc: "32px";
                readonly wide: "32px";
            };
            readonly "line-height": 1.4;
            readonly weight: 700;
        };
        readonly "headline-sm": {
            readonly size: {
                readonly sp: "24px";
                readonly tablet: "32px";
                readonly pc: "32px";
                readonly wide: "32px";
            };
            readonly "line-height": 1.4;
            readonly weight: 700;
        };
        readonly "title-xl": {
            readonly size: {
                readonly sp: "21px";
                readonly tablet: "24px";
                readonly pc: "24px";
                readonly wide: "24px";
            };
            readonly "line-height": 1.5;
            readonly weight: 700;
        };
        readonly "title-lg": {
            readonly size: {
                readonly sp: "21px";
                readonly tablet: "24px";
                readonly pc: "24px";
                readonly wide: "24px";
            };
            readonly "line-height": 1.5;
            readonly weight: 700;
        };
        readonly "title-md": {
            readonly size: "21px";
            readonly "line-height": 1.5;
            readonly weight: 700;
        };
        readonly "title-sm": {
            readonly size: "21px";
            readonly "line-height": 1.5;
            readonly weight: 700;
        };
        readonly "body-lg": {
            readonly size: "21px";
            readonly "line-height": 1.7;
            readonly weight: 400;
        };
        readonly "body-md": {
            readonly size: "16px";
            readonly "line-height": 1.7;
            readonly weight: 400;
        };
        readonly "body-sm": {
            readonly size: "14px";
            readonly "line-height": 1.7;
            readonly weight: 400;
        };
        readonly "body-xs": {
            readonly size: "14px";
            readonly "line-height": 1.7;
            readonly weight: 400;
        };
        readonly "label-lg": {
            readonly size: "16px";
            readonly "line-height": 1.4;
            readonly weight: 500;
        };
        readonly "label-md": {
            readonly size: "14px";
            readonly "line-height": 1.4;
            readonly weight: 500;
        };
        readonly "label-sm": {
            readonly size: "12px";
            readonly "line-height": 1.4;
            readonly weight: 500;
        };
        readonly "label-xs": {
            readonly size: "12px";
            readonly "line-height": 1.4;
            readonly weight: 500;
        };
    };
    readonly accordion: {
        readonly height: "56px";
    };
    readonly "anchor-nav": {
        readonly width: "212px";
    };
    readonly calendar: {
        readonly "target-coarse": "44px";
        readonly "dot-size": "5px";
        readonly "count-size": "0.6875rem";
        readonly "count-gap": "1px";
    };
    readonly "date-grid": {
        readonly "ring-width": "1.5px";
        readonly "row-coarse": "44px";
    };
    readonly "depth-gauge": {
        readonly tick: "12px";
    };
    readonly "depth-section": {
        readonly "min-height": "100svh";
        readonly "gauge-room": "48px";
    };
    readonly dialog: {
        readonly edge: "32px";
        readonly "width-s": "400px";
        readonly "width-l": "800px";
    };
    readonly footer: {
        readonly "scene-min": "0.36";
        readonly "scene-max": "0.54";
        readonly "scene-compact": "0.96";
    };
    readonly header: {
        readonly height: "64px";
        readonly "drawer-edge": "48px";
        readonly "menu-button-min-width": "7.75em";
        readonly "mist-menu-button-min-width": "8.5em";
        readonly "menu-button-icon-size": "48px";
        readonly "ocean-height": "56px";
    };
    readonly hero: {
        readonly "ocean-height": "100svh";
        readonly "ocean-min-height": "560px";
        readonly "mist-text-width": "32rem";
        readonly "mist-title-compact-size": "40px";
    };
    readonly kasumi: {
        readonly "text-width": "32rem";
        readonly "media-width": "48rem";
        readonly "layer-min-height": "88svh";
        readonly "layer-short-min-height": "56svh";
    };
    readonly "nav-rail": {
        readonly width: "168px";
        readonly "compact-width": "84px";
    };
    readonly prose: {
        readonly measure: "40rem";
    };
    readonly sheet: {
        readonly width: "400px";
        readonly edge: "48px";
        readonly "bottom-max-width": "800px";
        readonly "grabber-width": "36px";
        readonly "grabber-height": "4px";
        readonly "grabber-area": "24px";
        readonly "sink-easing": "linear(0, 0.07, 0.223, 0.401, 0.569, 0.711, 0.822, 0.902, 0.956, 0.99, 1.009, 1.018, 1.02, 1.019, 1.016, 1.012, 1.009, 1.006, 1.004, 1.002, 1.001, 1, 1, 1, 1)";
        readonly "rise-easing": "cubic-bezier(0.05, 0.7, 0.1, 1)";
    };
    readonly switch: {
        readonly travel: "12px";
        readonly "thumb-gap": "2px";
    };
    readonly table: {
        readonly "row-header-min-width": "6em";
    };
    readonly toast: {
        readonly width: "360px";
        readonly peek: "8px";
        readonly "beside-min-width": "280px";
    };
    readonly tooltip: {
        readonly "max-width": "220px";
    };
    readonly utakata: {
        readonly blur: "0.18em";
        readonly drift: "0.25em";
        readonly "rise-blur": "0.09em";
        readonly "rise-drift": "0.15em";
        readonly "fit-compact-size": "21cqi";
    };
    /** @deprecated V1 alias of `tokens.space`. Removed in V2. */
    readonly spacing: {
        readonly "4xs": "4px";
        readonly "3xs": "8px";
        readonly "2xs": {
            readonly sp: "12px";
            readonly tablet: "16px";
            readonly pc: "16px";
            readonly wide: "16px";
        };
        readonly xs: {
            readonly sp: "20px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly s: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
        readonly m: {
            readonly sp: "52px";
            readonly tablet: "52px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly l: {
            readonly sp: "64px";
            readonly tablet: "84px";
            readonly pc: "84px";
            readonly wide: "84px";
        };
        readonly xl: {
            readonly sp: "84px";
            readonly tablet: "104px";
            readonly pc: "104px";
            readonly wide: "104px";
        };
        readonly "2xl": {
            readonly sp: "104px";
            readonly tablet: "136px";
            readonly pc: "136px";
            readonly wide: "136px";
        };
        readonly "3xl": {
            readonly sp: "136px";
            readonly tablet: "168px";
            readonly pc: "168px";
            readonly wide: "168px";
        };
        readonly "4xl": {
            readonly sp: "212px";
            readonly tablet: "212px";
            readonly pc: "220px";
            readonly wide: "220px";
        };
        readonly component: {
            readonly xs: "4px";
            readonly s: "8px";
            readonly m: "12px";
            readonly l: "16px";
            readonly xl: "24px";
        };
    };
    /** @deprecated V1 alias of `tokens.size`. Removed in V2. */
    readonly component: {
        readonly "control-s": "36px";
        readonly "control-m": "48px";
        readonly "control-item": "44px";
        readonly indicator: "3px";
        readonly "drawer-width": "360px";
        readonly "hero-height": "88vh";
        readonly "hero-max-height": "960px";
        readonly "footer-column-min": "140px";
        readonly "effect-glow": "280px";
        readonly "effect-afterglow": "200px";
        readonly "effect-reveal": "170px";
        readonly "effect-reveal-trail": "120px";
        readonly "header-blur": "12px";
    };
};
/** Semantic raw values that differ from base, per theme (in the theme's own modes). */
export declare const themeTokens: {
    readonly base: {};
    readonly mist: {
        readonly color: {
            readonly primary: {
                readonly fill: {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#262626";
                };
            };
            readonly "primary-container": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#3B3B3B";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
            };
            readonly secondary: {
                readonly fill: {
                    readonly light: "#3B3B3B";
                    readonly dark: "#B9B9B9";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#262626";
                };
            };
            readonly "secondary-container": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#3B3B3B";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
            };
            readonly "secondary-container-icon": {
                readonly light: "#3B3B3B";
                readonly dark: "#B9B9B9";
            };
            readonly tertiary: {
                readonly fill: {
                    readonly light: "#3B3B3B";
                    readonly dark: "#D4D4D4";
                };
                readonly "on-fill": {
                    readonly light: "#F9F9F9";
                    readonly dark: "#262626";
                };
            };
            readonly "tertiary-container": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#3B3B3B";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#F9F9F9";
                };
            };
            readonly error: {
                readonly fill: {
                    readonly light: "#000000";
                    readonly dark: "#FFFFFF";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#000000";
                };
            };
            readonly "error-container": {
                readonly fill: {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#000000";
                };
            };
            readonly "error-container-icon": {
                readonly light: "#FFFFFF";
                readonly dark: "#000000";
            };
            readonly success: {
                readonly fill: {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#262626";
                };
            };
            readonly "success-container": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#3B3B3B";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
            };
            readonly "success-container-icon": {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
            readonly warning: {
                readonly fill: {
                    readonly light: "#3B3B3B";
                    readonly dark: "#D4D4D4";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#262626";
                };
            };
            readonly "warning-container": {
                readonly fill: {
                    readonly light: "#B9B9B9";
                    readonly dark: "#9E9E9E";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#000000";
                };
            };
            readonly "warning-container-icon": {
                readonly light: "#3B3B3B";
                readonly dark: "#262626";
            };
            readonly data: {
                readonly fill: {
                    readonly light: "#6A6A6A";
                    readonly dark: "#9E9E9E";
                };
                readonly "on-fill": {
                    readonly light: "#FFFFFF";
                    readonly dark: "#000000";
                };
            };
            readonly surface: {
                readonly fill: {
                    readonly light: "#FFFFFF";
                    readonly dark: "#000000";
                };
            };
            readonly "surface-container-high": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#3B3B3B";
                };
            };
            readonly "card-fill": {
                readonly light: "#F1F1F1";
                readonly dark: "#262626";
            };
            readonly "on-surface-variant": {
                readonly light: "#6A6A6A";
                readonly dark: "#B9B9B9";
            };
            readonly "outline-variant": {
                readonly light: "#D4D4D4";
                readonly dark: "#262626";
            };
            readonly "outline-disabled": {
                readonly light: "#D4D4D4";
                readonly dark: "#3B3B3B";
            };
            readonly "inverse-primary": {
                readonly light: "#D4D4D4";
                readonly dark: "#3B3B3B";
            };
            readonly "link-visited": {
                readonly light: "#6A6A6A";
                readonly dark: "#B9B9B9";
            };
            readonly "effect-blossom": {
                readonly light: "#9E9E9E";
                readonly dark: "#D4D4D4";
            };
            readonly "effect-ember": {
                readonly light: "#848484";
                readonly dark: "#B9B9B9";
            };
            readonly "effect-sunlight": "#D4D4D4";
            readonly "focus-ring": {
                readonly light: "#262626";
                readonly dark: "#F1F1F1";
            };
            readonly "scene-light": {
                readonly light: "#FFFFFF";
                readonly dark: "#D4D4D4";
            };
            readonly "scene-sky": {
                readonly light: "#F1F1F1";
                readonly dark: "#262626";
            };
            readonly "scene-beam": {
                readonly light: "color-mix(in oklab, #FFFFFF 40%, transparent)";
                readonly dark: "color-mix(in oklab, #D4D4D4 40%, transparent)";
            };
            readonly "scene-dust": {
                readonly light: "color-mix(in oklab, #6A6A6A 40%, transparent)";
                readonly dark: "color-mix(in oklab, #B9B9B9 40%, transparent)";
            };
            readonly "scene-leaf": {
                readonly light: "color-mix(in oklab, #262626 10%, transparent)";
                readonly dark: "color-mix(in oklab, #F1F1F1 10%, transparent)";
            };
            readonly "scene-earth": {
                readonly light: "#F1F1F1";
                readonly dark: "#3B3B3B";
            };
        };
        readonly grid: {
            readonly gutter: {
                readonly sp: "20px";
                readonly tablet: "36px";
                readonly pc: "48px";
                readonly wide: "48px";
            };
            readonly margin: {
                readonly sp: "28px";
                readonly tablet: "56px";
                readonly pc: "104px";
                readonly wide: "104px";
            };
        };
        readonly icon: {
            readonly "info-fill": "0";
        };
        readonly material: {
            readonly opacity: {
                readonly light: "94%";
                readonly dark: "80%";
            };
            readonly "edge-color": "transparent";
            readonly edge: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 transparent";
            readonly grain: "none";
        };
        readonly motion: {
            readonly surface: {
                readonly distance: "2px";
            };
            readonly swell: {
                readonly distance: "8px";
            };
            readonly settle: {
                readonly distance: "2px";
            };
        };
        readonly rhythm: {
            readonly tight: {
                readonly sp: "16px";
                readonly tablet: "20px";
                readonly pc: "20px";
                readonly wide: "20px";
            };
            readonly group: {
                readonly sp: "64px";
                readonly tablet: "64px";
                readonly pc: "84px";
                readonly wide: "84px";
            };
            readonly lead: {
                readonly sp: "104px";
                readonly tablet: "136px";
                readonly pc: "136px";
                readonly wide: "136px";
            };
            readonly section: {
                readonly sp: "168px";
                readonly tablet: "212px";
                readonly pc: "220px";
                readonly wide: "220px";
            };
        };
        readonly shape: {
            readonly "corner-s": "4px";
            readonly "corner-m": "4px";
            readonly "corner-l": "8px";
            readonly card: "4px";
            readonly control: "4px";
            readonly button: "4px";
            readonly drawer: "8px";
            readonly "menu-button": "4px";
        };
        readonly size: {
            readonly "card-plain-row-gap": {
                readonly sp: "64px";
                readonly tablet: "64px";
                readonly pc: "84px";
                readonly wide: "84px";
            };
            readonly "line-surface": "0px";
            readonly "line-rule": "0px";
            readonly "control-focus-offset": "2px";
            readonly "field-error-icon": "16px";
            readonly "footer-link-column-min": "96px";
            readonly "banner-stack-gap": "6px";
            readonly "calendar-error-dot-hole": "45%";
        };
        readonly space: {
            readonly "4xs": "6px";
            readonly "3xs": "12px";
            readonly "2xs": {
                readonly sp: "16px";
                readonly tablet: "20px";
                readonly pc: "20px";
                readonly wide: "20px";
            };
            readonly xs: {
                readonly sp: "24px";
                readonly tablet: "28px";
                readonly pc: "32px";
                readonly wide: "32px";
            };
            readonly s: {
                readonly sp: "40px";
                readonly tablet: "40px";
                readonly pc: "52px";
                readonly wide: "52px";
            };
            readonly m: {
                readonly sp: "64px";
                readonly tablet: "64px";
                readonly pc: "84px";
                readonly wide: "84px";
            };
            readonly l: {
                readonly sp: "84px";
                readonly tablet: "104px";
                readonly pc: "104px";
                readonly wide: "104px";
            };
            readonly xl: {
                readonly sp: "104px";
                readonly tablet: "136px";
                readonly pc: "136px";
                readonly wide: "136px";
            };
            readonly "2xl": {
                readonly sp: "136px";
                readonly tablet: "168px";
                readonly pc: "168px";
                readonly wide: "168px";
            };
            readonly "3xl": {
                readonly sp: "168px";
                readonly tablet: "212px";
                readonly pc: "212px";
                readonly wide: "212px";
            };
            readonly "4xl": "220px";
            readonly component: {
                readonly xs: "6px";
                readonly s: "12px";
                readonly m: "16px";
                readonly l: "20px";
                readonly xl: "28px";
            };
        };
        /** @deprecated V1 alias of `themeTokens.mist.space`. Removed in V2. */
        readonly spacing: {
            readonly "4xs": "6px";
            readonly "3xs": "12px";
            readonly "2xs": {
                readonly sp: "16px";
                readonly tablet: "20px";
                readonly pc: "20px";
                readonly wide: "20px";
            };
            readonly xs: {
                readonly sp: "24px";
                readonly tablet: "28px";
                readonly pc: "32px";
                readonly wide: "32px";
            };
            readonly s: {
                readonly sp: "40px";
                readonly tablet: "40px";
                readonly pc: "52px";
                readonly wide: "52px";
            };
            readonly m: {
                readonly sp: "64px";
                readonly tablet: "64px";
                readonly pc: "84px";
                readonly wide: "84px";
            };
            readonly l: {
                readonly sp: "84px";
                readonly tablet: "104px";
                readonly pc: "104px";
                readonly wide: "104px";
            };
            readonly xl: {
                readonly sp: "104px";
                readonly tablet: "136px";
                readonly pc: "136px";
                readonly wide: "136px";
            };
            readonly "2xl": {
                readonly sp: "136px";
                readonly tablet: "168px";
                readonly pc: "168px";
                readonly wide: "168px";
            };
            readonly "3xl": {
                readonly sp: "168px";
                readonly tablet: "212px";
                readonly pc: "212px";
                readonly wide: "212px";
            };
            readonly "4xl": "220px";
            readonly component: {
                readonly xs: "6px";
                readonly s: "12px";
                readonly m: "16px";
                readonly l: "20px";
                readonly xl: "28px";
            };
        };
    };
    readonly moss: {
        readonly color: {
            readonly primary: {
                readonly fill: {
                    readonly light: "#3A5A2F";
                    readonly dark: "#9FC390";
                };
                readonly "on-fill": {
                    readonly light: "#EBFFE1";
                    readonly dark: "#0E2C00";
                };
            };
            readonly "primary-container": {
                readonly fill: {
                    readonly light: "#D5FBC8";
                    readonly dark: "#234318";
                };
                readonly "on-fill": {
                    readonly light: "#0E2C00";
                    readonly dark: "#D5FBC8";
                };
            };
            readonly secondary: {
                readonly fill: {
                    readonly light: "#525152";
                    readonly dark: "#B9B9B9";
                };
                readonly "on-fill": {
                    readonly light: "#F9F9F9";
                    readonly dark: "#262626";
                };
            };
            readonly "secondary-container": {
                readonly fill: {
                    readonly light: "#F1F1F1";
                    readonly dark: "#383C39";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#F1F1F1";
                };
            };
            readonly "secondary-container-icon": {
                readonly light: "#525152";
                readonly dark: "#B9B9B9";
            };
            readonly tertiary: {
                readonly fill: {
                    readonly light: "#3B3B3B";
                    readonly dark: "#D4D4D4";
                };
                readonly "on-fill": {
                    readonly light: "#F9F9F9";
                    readonly dark: "#262626";
                };
            };
            readonly "tertiary-container": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#4F5350";
                };
                readonly "on-fill": {
                    readonly light: "#262626";
                    readonly dark: "#F9F9F9";
                };
            };
            readonly error: {
                readonly fill: {
                    readonly light: "#853E31";
                    readonly dark: "#F7A392";
                };
                readonly "on-fill": {
                    readonly light: "#FFF9F6";
                    readonly dark: "#4E0D05";
                };
            };
            readonly "error-container": {
                readonly fill: {
                    readonly light: "#FFEDEA";
                    readonly dark: "#69241C";
                };
                readonly "on-fill": {
                    readonly light: "#4E0D05";
                    readonly dark: "#FFEDEA";
                };
            };
            readonly "error-container-icon": {
                readonly light: "#853E31";
                readonly dark: "#F7A392";
            };
            readonly success: {
                readonly fill: {
                    readonly light: "#3A5A2F";
                    readonly dark: "#9FC390";
                };
                readonly "on-fill": {
                    readonly light: "#EBFFE1";
                    readonly dark: "#0E2C00";
                };
            };
            readonly "success-container": {
                readonly fill: {
                    readonly light: "#D5FBC8";
                    readonly dark: "#234318";
                };
                readonly "on-fill": {
                    readonly light: "#0E2C00";
                    readonly dark: "#D5FBC8";
                };
            };
            readonly "success-container-icon": {
                readonly light: "#3A5A2F";
                readonly dark: "#9FC390";
            };
            readonly warning: {
                readonly fill: {
                    readonly light: "#57542E";
                    readonly dark: "#DCD5AC";
                };
                readonly "on-fill": {
                    readonly light: "#FFFADA";
                    readonly dark: "#292601";
                };
            };
            readonly "warning-container": {
                readonly fill: {
                    readonly light: "#F8F2C6";
                    readonly dark: "#3E3D19";
                };
                readonly "on-fill": {
                    readonly light: "#292601";
                    readonly dark: "#F8F2C6";
                };
            };
            readonly "warning-container-icon": {
                readonly light: "#57542E";
                readonly dark: "#DCD5AC";
            };
            readonly data: {
                readonly fill: {
                    readonly light: "#537346";
                    readonly dark: "#84A777";
                };
                readonly "on-fill": {
                    readonly light: "#EBFFE1";
                    readonly dark: "#021501";
                };
            };
            readonly surface: {
                readonly fill: {
                    readonly light: "#FFFFFF";
                    readonly dark: "#232724";
                };
            };
            readonly "surface-container-low": {
                readonly fill: {
                    readonly light: "#F9F9F9";
                    readonly dark: "#141614";
                };
            };
            readonly "surface-container": {
                readonly fill: {
                    readonly light: "#F1F1F1";
                    readonly dark: "#383C39";
                };
            };
            readonly "surface-container-high": {
                readonly fill: {
                    readonly light: "#D4D4D4";
                    readonly dark: "#4F5350";
                };
            };
            readonly "surface-overlay": {
                readonly fill: {
                    readonly light: "#FFFFFF";
                    readonly dark: "#383C39";
                };
            };
            readonly "card-fill": {
                readonly light: "#FFFFFF";
                readonly dark: "#232724";
            };
            readonly "inverse-surface": {
                readonly "on-fill": {
                    readonly light: "#F1F1F1";
                    readonly dark: "#232724";
                };
            };
            readonly "on-surface-variant": {
                readonly light: "#6A6A6A";
                readonly dark: "#B9B9B9";
            };
            readonly "outline-variant": {
                readonly light: "#D4D4D4";
                readonly dark: "#4F5350";
            };
            readonly "outline-disabled": {
                readonly light: "#D4D4D4";
                readonly dark: "#4F5350";
            };
            readonly "table-stripe": {
                readonly light: "#F9F9F9";
                readonly dark: "#2D312E";
            };
            readonly "inverse-primary": {
                readonly light: "#B9DFAC";
                readonly dark: "#3A5A2F";
            };
            readonly "link-visited": {
                readonly light: "#234318";
                readonly dark: "#B9DFAC";
            };
            readonly "focus-ring": {
                readonly light: "#3A5A2F";
                readonly dark: "#9FC390";
            };
            readonly "scene-light": {
                readonly light: "#D5FBC8";
                readonly dark: "#234318";
            };
            readonly "scene-sky": {
                readonly light: "color-mix(in oklab, #D5FBC8 60%, #F9F9F9)";
                readonly dark: "color-mix(in oklab, #234318 60%, #141614)";
            };
            readonly "scene-beam": {
                readonly light: "color-mix(in oklab, #F7CCAB 22%, #FFFFFF)";
                readonly dark: "color-mix(in oklab, #234318 20%, transparent)";
            };
            readonly "scene-dust": {
                readonly light: "#FFFFFF";
                readonly dark: "color-mix(in oklab, #234318 75%, transparent)";
            };
            readonly "scene-leaf": {
                readonly light: "color-mix(in oklab, #3A5A2F 38%, transparent)";
                readonly dark: "color-mix(in oklab, #9FC390 38%, transparent)";
            };
            readonly "scene-earth": {
                readonly light: "color-mix(in oklab, #3A5A2F 6%, #F1F1F1)";
                readonly dark: "color-mix(in oklab, #9FC390 6%, #383C39)";
            };
        };
        readonly elevation: {
            readonly level1: {
                readonly light: "1px 2px 8px rgb(0 0 0 / 0.09)";
                readonly dark: "1px 2px 8px rgb(0 0 0 / 0.288)";
            };
            readonly level2: {
                readonly light: "4px 7px 32px rgb(0 0 0 / 0.12)";
                readonly dark: "4px 7px 32px rgb(0 0 0 / 0.384)";
            };
        };
        readonly grid: {
            readonly columns: {
                readonly sp: 1;
                readonly tablet: 2;
                readonly pc: 3;
                readonly wide: 6;
            };
            readonly gutter: "12px";
            readonly margin: {
                readonly sp: "12px";
                readonly tablet: "16px";
                readonly pc: "24px";
                readonly wide: "24px";
            };
            readonly "max-width": "1600px";
            readonly offset: {
                readonly sp: 0;
                readonly tablet: 0;
                readonly pc: 1;
                readonly wide: 2;
            };
        };
        readonly light: {
            readonly intensity: {
                readonly light: 0.25;
                readonly dark: 0.8;
            };
        };
        readonly material: {
            readonly blur: "8px";
            readonly opacity: "92%";
            readonly "edge-color": {
                readonly light: "#FFFFFF";
                readonly dark: "color-mix(in oklab, #F1F1F1 14%, transparent)";
            };
            readonly edge: {
                readonly light: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 #FFFFFF";
                readonly dark: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 color-mix(in oklab, #F1F1F1 14%, transparent)";
            };
            readonly grain: {
                readonly light: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0 0 0 -0.016'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0 0 0 -0.02'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)";
                readonly dark: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.072 0 0 0 -0.014'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.09 0 0 0 -0.018'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)";
            };
            readonly "scrim-blur": "4px";
        };
        readonly motion: {
            readonly shimmer: {
                readonly duration: "100ms";
            };
            readonly surface: {
                readonly duration: "150ms";
                readonly distance: "2px";
                readonly to: {
                    readonly light: "1px 2px 8px rgb(0 0 0 / 0.09)";
                    readonly dark: "1px 2px 8px rgb(0 0 0 / 0.288)";
                };
            };
            readonly swell: {
                readonly duration: "200ms";
                readonly distance: "8px";
                readonly to: {
                    readonly light: "4px 7px 32px rgb(0 0 0 / 0.12)";
                    readonly dark: "4px 7px 32px rgb(0 0 0 / 0.384)";
                };
            };
            readonly settle: {
                readonly duration: "100ms";
                readonly distance: "2px";
                readonly from: {
                    readonly light: "1px 2px 8px rgb(0 0 0 / 0.09)";
                    readonly dark: "1px 2px 8px rgb(0 0 0 / 0.288)";
                };
            };
            readonly current: {
                readonly duration: "150ms";
                readonly easing: "cubic-bezier(0.33, 0.67, 0.67, 1)";
            };
        };
        readonly rhythm: {
            readonly tight: "8px";
            readonly group: "24px";
            readonly lead: "40px";
            readonly section: "64px";
        };
        readonly shape: {
            readonly "corner-s": "4px";
            readonly "corner-m": "6px";
            readonly "corner-l": "8px";
            readonly card: "8px";
            readonly control: "6px";
            readonly button: "6px";
            readonly drawer: "8px";
            readonly "menu-button": "6px";
        };
        readonly size: {
            readonly "control-xs": "24px";
            readonly "control-s": "28px";
            readonly "control-m": "32px";
            readonly "control-l": "40px";
            readonly "control-item": "32px";
            readonly "icon-xs": "12px";
            readonly "icon-s": "14px";
            readonly "icon-m": "16px";
            readonly "icon-l": "20px";
            readonly "card-plain-row-gap": "24px";
            readonly "header-gap": "12px";
            readonly "header-actions-gap": "6px";
            readonly "header-button-padding": "12px";
            readonly "menu-button": "28px";
            readonly "card-padding": "16px";
        };
        readonly space: {
            readonly "4xs": "2px";
            readonly "3xs": "4px";
            readonly "2xs": "8px";
            readonly xs: "12px";
            readonly s: "16px";
            readonly m: "24px";
            readonly l: "32px";
            readonly xl: "40px";
            readonly "2xl": "52px";
            readonly "3xl": "64px";
            readonly "4xl": "84px";
            readonly component: {
                readonly s: "6px";
                readonly m: "8px";
                readonly l: "12px";
                readonly xl: "16px";
            };
        };
        readonly typescale: {
            readonly "display-xl": {
                readonly size: {
                    readonly sp: "48px";
                    readonly tablet: "48px";
                    readonly pc: "64px";
                    readonly wide: "64px";
                };
            };
            readonly "display-lg": {
                readonly size: "32px";
            };
            readonly "display-md": {
                readonly size: "24px";
                readonly "line-height": 1.3;
            };
            readonly "display-sm": {
                readonly size: "24px";
                readonly "line-height": 1.3;
            };
            readonly headline: {
                readonly size: "24px";
                readonly "line-height": 1.3;
                readonly weight: 600;
            };
            readonly "headline-sm": {
                readonly size: "20px";
                readonly "line-height": 1.3;
                readonly weight: 600;
            };
            readonly "title-xl": {
                readonly size: "18px";
                readonly "line-height": 1.3;
            };
            readonly "title-lg": {
                readonly size: "16px";
                readonly "line-height": 1.4;
            };
            readonly "title-md": {
                readonly size: "16px";
                readonly "line-height": 1.4;
                readonly weight: 600;
            };
            readonly "title-sm": {
                readonly size: "15px";
                readonly "line-height": 1.45;
                readonly weight: 600;
            };
            readonly "body-lg": {
                readonly size: "16px";
                readonly "line-height": 1.6;
            };
            readonly "body-md": {
                readonly size: "14px";
                readonly "line-height": 1.6;
            };
            readonly "body-sm": {
                readonly size: "12px";
                readonly "line-height": 1.5;
            };
            readonly "body-xs": {
                readonly size: "11px";
                readonly "line-height": 1.5;
            };
            readonly "label-lg": {
                readonly size: "14px";
            };
            readonly "label-md": {
                readonly size: "13px";
            };
            readonly "label-sm": {
                readonly "line-height": 1.3;
            };
            readonly "label-xs": {
                readonly size: "11px";
                readonly "line-height": 1.3;
            };
        };
        /** @deprecated V1 alias of `themeTokens.moss.space`. Removed in V2. */
        readonly spacing: {
            readonly "4xs": "2px";
            readonly "3xs": "4px";
            readonly "2xs": "8px";
            readonly xs: "12px";
            readonly s: "16px";
            readonly m: "24px";
            readonly l: "32px";
            readonly xl: "40px";
            readonly "2xl": "52px";
            readonly "3xl": "64px";
            readonly "4xl": "84px";
            readonly component: {
                readonly s: "6px";
                readonly m: "8px";
                readonly l: "12px";
                readonly xl: "16px";
            };
        };
        /** @deprecated V1 alias of `themeTokens.moss.size`. Removed in V2. */
        readonly component: {
            readonly "control-s": "28px";
            readonly "control-m": "32px";
            readonly "control-item": "32px";
            readonly "header-blur": "8px";
        };
    };
    readonly ocean: {
        readonly color: {
            readonly primary: {
                readonly fill: "#B3DAEC";
                readonly "on-fill": "#022A36";
            };
            readonly "primary-container": {
                readonly fill: "#19404E";
                readonly "on-fill": "#DEF4FF";
            };
            readonly secondary: {
                readonly fill: "#9CBDD4";
                readonly "on-fill": "#01293C";
            };
            readonly "secondary-container": {
                readonly fill: "#365769";
                readonly "on-fill": "#F4FAFF";
            };
            readonly "secondary-container-icon": "#9CBDD4";
            readonly tertiary: {
                readonly fill: "#B1DDD9";
                readonly "on-fill": "#022B28";
            };
            readonly "tertiary-container": {
                readonly fill: "#1A4140";
                readonly "on-fill": "#CDF9F5";
            };
            readonly data: {
                readonly fill: "#7EA3B4";
                readonly "on-fill": "#011319";
            };
            readonly surface: {
                readonly fill: "#011321";
                readonly "on-fill": "#F9F9F9";
            };
            readonly "surface-container-low": {
                readonly fill: "#01293C";
                readonly "on-fill": "#F9F9F9";
            };
            readonly "surface-container": {
                readonly fill: "#1C3F53";
                readonly "on-fill": "#F9F9F9";
            };
            readonly "surface-container-high": {
                readonly fill: "#365769";
            };
            readonly "surface-overlay": {
                readonly fill: "#1C3F53";
                readonly "on-fill": "#F9F9F9";
            };
            readonly "card-fill": "#011321";
            readonly "inverse-surface": {
                readonly fill: "#E3F4FE";
                readonly "on-fill": "#01293C";
            };
            readonly "on-surface-variant": "#9CBDD4";
            readonly outline: "#81A2B9";
            readonly "outline-variant": "#365769";
            readonly "outline-disabled": "#365769";
            readonly "table-stripe": "#01293C";
            readonly "inverse-primary": "#345765";
            readonly "effect-blossom": "#FEC2F6";
            readonly "effect-sunlight": "#FFEDDF";
            readonly "focus-ring": "#B3DAEC";
            readonly "scene-light": "#B1DDD9";
            readonly "scene-sky": "color-mix(in oklab, #19404E 70%, #011321)";
            readonly "scene-beam": "color-mix(in oklab, #B1DDD9 7%, transparent)";
            readonly "scene-dust": "color-mix(in oklab, #B1DDD9 75%, transparent)";
            readonly "scene-leaf": "color-mix(in oklab, #011321 70%, transparent)";
            readonly "scene-earth": "#011321";
            readonly "scene-glint": "#F9F9F9";
        };
        readonly elevation: {
            readonly level1: "1px 4px 24px rgb(0 0 0 / 0.28)";
            readonly level2: "1px 10px 60px rgb(0 0 0 / 0.364)";
        };
        readonly "font-feature": {
            readonly heading: "\"palt\"";
        };
        readonly grid: {
            readonly gutter: {
                readonly sp: "16px";
                readonly tablet: "32px";
                readonly pc: "40px";
                readonly wide: "40px";
            };
            readonly margin: {
                readonly sp: "24px";
                readonly tablet: "52px";
                readonly pc: "84px";
                readonly wide: "84px";
            };
            readonly "max-width": "1440px";
        };
        readonly "letter-spacing": {
            readonly heading: "0.04em";
        };
        readonly light: {
            readonly angle: "8deg";
            readonly intensity: 0.7;
            readonly softness: 1.5;
        };
        readonly material: {
            readonly blur: "20px";
            readonly opacity: "78%";
            readonly "edge-color": "color-mix(in oklab, #B1DDD9 36%, transparent)";
            readonly edge: "inset calc(sin(8deg) * 1px) calc(cos(8deg) * 1px) 0 color-mix(in oklab, #B1DDD9 36%, transparent)";
            readonly grain: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.202 0 0 0 -0.112'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.252 0 0 0 -0.14'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)";
            readonly "scrim-blur": "6px";
        };
        readonly motion: {
            readonly shimmer: {
                readonly duration: "200ms";
            };
            readonly surface: {
                readonly duration: "400ms";
                readonly easing: "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)";
                readonly distance: "8px";
                readonly to: "1px 4px 24px rgb(0 0 0 / 0.28)";
            };
            readonly swell: {
                readonly duration: "600ms";
                readonly easing: "cubic-bezier(0.05, 0.7, 0.1, 1)";
                readonly distance: "24px";
                readonly to: "1px 10px 60px rgb(0 0 0 / 0.364)";
            };
            readonly settle: {
                readonly duration: "300ms";
                readonly easing: "cubic-bezier(0.16, 0, 0.42, 0.32)";
                readonly distance: "8px";
                readonly from: "1px 4px 24px rgb(0 0 0 / 0.28)";
            };
            readonly current: {
                readonly duration: "400ms";
                readonly easing: "cubic-bezier(0.45, 0, 0.25, 1)";
            };
        };
        readonly "motion-ambient": {
            readonly duration: "15000ms";
        };
        readonly rhythm: {
            readonly tight: {
                readonly sp: "8px";
                readonly tablet: "12px";
                readonly pc: "12px";
                readonly wide: "12px";
            };
            readonly lead: {
                readonly sp: "104px";
                readonly tablet: "104px";
                readonly pc: "136px";
                readonly wide: "136px";
            };
            readonly section: {
                readonly sp: "168px";
                readonly tablet: "212px";
                readonly pc: "220px";
                readonly wide: "220px";
            };
        };
        readonly shape: {
            readonly "corner-m": "16px";
            readonly "corner-l": "24px";
            readonly card: "24px";
            readonly drawer: "24px";
            readonly "menu-button": "16px";
        };
        readonly space: {
            readonly "3xs": {
                readonly sp: "6px";
                readonly tablet: "6px";
                readonly pc: "8px";
                readonly wide: "8px";
            };
            readonly "2xs": {
                readonly sp: "8px";
                readonly tablet: "12px";
                readonly pc: "12px";
                readonly wide: "12px";
            };
            readonly l: {
                readonly sp: "84px";
                readonly tablet: "84px";
                readonly pc: "96px";
                readonly wide: "96px";
            };
            readonly xl: {
                readonly sp: "104px";
                readonly tablet: "104px";
                readonly pc: "136px";
                readonly wide: "136px";
            };
            readonly "2xl": {
                readonly sp: "136px";
                readonly tablet: "168px";
                readonly pc: "168px";
                readonly wide: "168px";
            };
            readonly "3xl": {
                readonly sp: "168px";
                readonly tablet: "212px";
                readonly pc: "212px";
                readonly wide: "212px";
            };
        };
        readonly typescale: {
            readonly headline: {
                readonly size: {
                    readonly sp: "24px";
                    readonly tablet: "40px";
                    readonly pc: "40px";
                    readonly wide: "40px";
                };
                readonly weight: 500;
            };
            readonly "headline-sm": {
                readonly size: {
                    readonly sp: "24px";
                    readonly tablet: "40px";
                    readonly pc: "40px";
                    readonly wide: "40px";
                };
                readonly weight: 500;
            };
            readonly "title-xl": {
                readonly weight: 500;
            };
            readonly "title-lg": {
                readonly weight: 500;
            };
            readonly "title-md": {
                readonly weight: 500;
            };
            readonly "title-sm": {
                readonly weight: 500;
            };
            readonly "body-md": {
                readonly size: {
                    readonly sp: "16px";
                    readonly tablet: "18px";
                    readonly pc: "18px";
                    readonly wide: "18px";
                };
            };
        };
        /** @deprecated V1 alias of `themeTokens.ocean.space`. Removed in V2. */
        readonly spacing: {
            readonly "3xs": {
                readonly sp: "6px";
                readonly tablet: "6px";
                readonly pc: "8px";
                readonly wide: "8px";
            };
            readonly "2xs": {
                readonly sp: "8px";
                readonly tablet: "12px";
                readonly pc: "12px";
                readonly wide: "12px";
            };
            readonly l: {
                readonly sp: "84px";
                readonly tablet: "84px";
                readonly pc: "96px";
                readonly wide: "96px";
            };
            readonly xl: {
                readonly sp: "104px";
                readonly tablet: "104px";
                readonly pc: "136px";
                readonly wide: "136px";
            };
            readonly "2xl": {
                readonly sp: "136px";
                readonly tablet: "168px";
                readonly pc: "168px";
                readonly wide: "168px";
            };
            readonly "3xl": {
                readonly sp: "168px";
                readonly tablet: "212px";
                readonly pc: "212px";
                readonly wide: "212px";
            };
        };
        /** @deprecated V1 alias of `themeTokens.ocean.material.blur`. Removed in V2. */
        readonly component: {
            readonly "header-blur": "20px";
        };
    };
};
/** Semantic CSS custom properties — use these in styles. */
export declare const vars: {
    readonly color: {
        readonly primary: {
            readonly fill: "var(--nf-color-primary-fill)";
            readonly "on-fill": "var(--nf-color-primary-on-fill)";
        };
        readonly "primary-container": {
            readonly fill: "var(--nf-color-primary-container-fill)";
            readonly "on-fill": "var(--nf-color-primary-container-on-fill)";
        };
        readonly secondary: {
            readonly fill: "var(--nf-color-secondary-fill)";
            readonly "on-fill": "var(--nf-color-secondary-on-fill)";
        };
        readonly "secondary-container": {
            readonly fill: "var(--nf-color-secondary-container-fill)";
            readonly "on-fill": "var(--nf-color-secondary-container-on-fill)";
        };
        readonly "secondary-container-icon": "var(--nf-color-secondary-container-icon)";
        readonly tertiary: {
            readonly fill: "var(--nf-color-tertiary-fill)";
            readonly "on-fill": "var(--nf-color-tertiary-on-fill)";
        };
        readonly "tertiary-container": {
            readonly fill: "var(--nf-color-tertiary-container-fill)";
            readonly "on-fill": "var(--nf-color-tertiary-container-on-fill)";
        };
        readonly error: {
            readonly fill: "var(--nf-color-error-fill)";
            readonly "on-fill": "var(--nf-color-error-on-fill)";
        };
        readonly "error-container": {
            readonly fill: "var(--nf-color-error-container-fill)";
            readonly "on-fill": "var(--nf-color-error-container-on-fill)";
        };
        readonly "error-container-icon": "var(--nf-color-error-container-icon)";
        readonly success: {
            readonly fill: "var(--nf-color-success-fill)";
            readonly "on-fill": "var(--nf-color-success-on-fill)";
        };
        readonly "success-container": {
            readonly fill: "var(--nf-color-success-container-fill)";
            readonly "on-fill": "var(--nf-color-success-container-on-fill)";
        };
        readonly "success-container-icon": "var(--nf-color-success-container-icon)";
        readonly warning: {
            readonly fill: "var(--nf-color-warning-fill)";
            readonly "on-fill": "var(--nf-color-warning-on-fill)";
        };
        readonly "warning-container": {
            readonly fill: "var(--nf-color-warning-container-fill)";
            readonly "on-fill": "var(--nf-color-warning-container-on-fill)";
        };
        readonly "warning-container-icon": "var(--nf-color-warning-container-icon)";
        readonly data: {
            readonly fill: "var(--nf-color-data-fill)";
            readonly "on-fill": "var(--nf-color-data-on-fill)";
        };
        readonly surface: {
            readonly fill: "var(--nf-color-surface-fill)";
            readonly "on-fill": "var(--nf-color-surface-on-fill)";
        };
        readonly "surface-container-low": {
            readonly fill: "var(--nf-color-surface-container-low-fill)";
            readonly "on-fill": "var(--nf-color-surface-container-low-on-fill)";
        };
        readonly "surface-container": {
            readonly fill: "var(--nf-color-surface-container-fill)";
            readonly "on-fill": "var(--nf-color-surface-container-on-fill)";
        };
        readonly "surface-container-high": {
            readonly fill: "var(--nf-color-surface-container-high-fill)";
            readonly "on-fill": "var(--nf-color-surface-container-high-on-fill)";
        };
        readonly "surface-overlay": {
            readonly fill: "var(--nf-color-surface-overlay-fill)";
            readonly "on-fill": "var(--nf-color-surface-overlay-on-fill)";
        };
        readonly "card-fill": "var(--nf-color-card-fill)";
        readonly "inverse-surface": {
            readonly fill: "var(--nf-color-inverse-surface-fill)";
            readonly "on-fill": "var(--nf-color-inverse-surface-on-fill)";
        };
        readonly "on-surface-variant": "var(--nf-color-on-surface-variant)";
        readonly outline: "var(--nf-color-outline)";
        readonly "outline-variant": "var(--nf-color-outline-variant)";
        readonly "outline-disabled": "var(--nf-color-outline-disabled)";
        readonly "table-stripe": "var(--nf-color-table-stripe)";
        readonly "inverse-primary": "var(--nf-color-inverse-primary)";
        readonly "link-visited": "var(--nf-color-link-visited)";
        readonly scrim: "var(--nf-color-scrim)";
        readonly "effect-blossom": "var(--nf-color-effect-blossom)";
        readonly "effect-ember": "var(--nf-color-effect-ember)";
        readonly "effect-sunlight": "var(--nf-color-effect-sunlight)";
        readonly "focus-ring": "var(--nf-color-focus-ring)";
        readonly "scene-light": "var(--nf-color-scene-light)";
        readonly "scene-sky": "var(--nf-color-scene-sky)";
        readonly "scene-beam": "var(--nf-color-scene-beam)";
        readonly "scene-dust": "var(--nf-color-scene-dust)";
        readonly "scene-leaf": "var(--nf-color-scene-leaf)";
        readonly "scene-earth": "var(--nf-color-scene-earth)";
        readonly "scene-glint": "var(--nf-color-scene-glint)";
    };
    readonly elevation: {
        readonly level0: "var(--nf-elevation-level0)";
        readonly level1: "var(--nf-elevation-level1)";
        readonly level2: "var(--nf-elevation-level2)";
    };
    readonly "font-family": {
        readonly base: "var(--nf-font-family-base)";
    };
    readonly "font-feature": {
        readonly heading: "var(--nf-font-feature-heading)";
    };
    readonly "font-weight": {
        readonly regular: "var(--nf-font-weight-regular)";
        readonly medium: "var(--nf-font-weight-medium)";
        readonly semibold: "var(--nf-font-weight-semibold)";
        readonly bold: "var(--nf-font-weight-bold)";
    };
    readonly grid: {
        readonly columns: "var(--nf-grid-columns)";
        readonly gutter: "var(--nf-grid-gutter)";
        readonly margin: "var(--nf-grid-margin)";
        readonly "max-width": "var(--nf-grid-max-width)";
        readonly offset: "var(--nf-grid-offset)";
    };
    readonly icon: {
        readonly weight: "var(--nf-icon-weight)";
        readonly "line-cap": "var(--nf-icon-line-cap)";
        readonly "line-join": "var(--nf-icon-line-join)";
        readonly "info-fill": "var(--nf-icon-info-fill)";
    };
    readonly layer: {
        readonly sticky: "var(--nf-layer-sticky)";
        readonly header: "var(--nf-layer-header)";
        readonly overlay: "var(--nf-layer-overlay)";
        readonly dialog: "var(--nf-layer-dialog)";
        readonly popover: "var(--nf-layer-popover)";
    };
    readonly "letter-spacing": {
        readonly tight: "var(--nf-letter-spacing-tight)";
        readonly normal: "var(--nf-letter-spacing-normal)";
        readonly wide: "var(--nf-letter-spacing-wide)";
        readonly wider: "var(--nf-letter-spacing-wider)";
        readonly widest: "var(--nf-letter-spacing-widest)";
        readonly heading: "var(--nf-letter-spacing-heading)";
    };
    readonly light: {
        readonly angle: "var(--nf-light-angle)";
        readonly intensity: "var(--nf-light-intensity)";
        readonly softness: "var(--nf-light-softness)";
    };
    readonly material: {
        readonly blur: "var(--nf-material-blur)";
        readonly opacity: "var(--nf-material-opacity)";
        readonly "edge-color": "var(--nf-material-edge-color)";
        readonly edge: "var(--nf-material-edge)";
        readonly grain: "var(--nf-material-grain)";
        readonly "scrim-blur": "var(--nf-material-scrim-blur)";
    };
    readonly motion: {
        readonly shimmer: {
            readonly duration: "var(--nf-motion-shimmer-duration)";
            readonly easing: "var(--nf-motion-shimmer-easing)";
            readonly distance: "var(--nf-motion-shimmer-distance)";
            readonly from: "var(--nf-motion-shimmer-from)";
            readonly to: "var(--nf-motion-shimmer-to)";
        };
        readonly surface: {
            readonly duration: "var(--nf-motion-surface-duration)";
            readonly easing: "var(--nf-motion-surface-easing)";
            readonly distance: "var(--nf-motion-surface-distance)";
            readonly from: "var(--nf-motion-surface-from)";
            readonly to: "var(--nf-motion-surface-to)";
        };
        readonly swell: {
            readonly duration: "var(--nf-motion-swell-duration)";
            readonly easing: "var(--nf-motion-swell-easing)";
            readonly distance: "var(--nf-motion-swell-distance)";
            readonly from: "var(--nf-motion-swell-from)";
            readonly to: "var(--nf-motion-swell-to)";
        };
        readonly settle: {
            readonly duration: "var(--nf-motion-settle-duration)";
            readonly easing: "var(--nf-motion-settle-easing)";
            readonly distance: "var(--nf-motion-settle-distance)";
            readonly from: "var(--nf-motion-settle-from)";
            readonly to: "var(--nf-motion-settle-to)";
        };
        readonly current: {
            readonly duration: "var(--nf-motion-current-duration)";
            readonly easing: "var(--nf-motion-current-easing)";
            readonly distance: "var(--nf-motion-current-distance)";
            readonly from: "var(--nf-motion-current-from)";
            readonly to: "var(--nf-motion-current-to)";
        };
    };
    readonly "motion-instant": {
        readonly duration: "var(--nf-motion-instant-duration)";
    };
    readonly "motion-linear": {
        readonly easing: "var(--nf-motion-linear-easing)";
    };
    readonly "motion-ambient": {
        readonly duration: "var(--nf-motion-ambient-duration)";
    };
    readonly opacity: {
        readonly scrim: "var(--nf-opacity-scrim)";
    };
    readonly rhythm: {
        readonly tight: "var(--nf-rhythm-tight)";
        readonly group: "var(--nf-rhythm-group)";
        readonly lead: "var(--nf-rhythm-lead)";
        readonly section: "var(--nf-rhythm-section)";
    };
    readonly shape: {
        readonly "corner-none": "var(--nf-shape-corner-none)";
        readonly "corner-xs": "var(--nf-shape-corner-xs)";
        readonly "corner-s": "var(--nf-shape-corner-s)";
        readonly "corner-m": "var(--nf-shape-corner-m)";
        readonly "corner-l": "var(--nf-shape-corner-l)";
        readonly "corner-full": "var(--nf-shape-corner-full)";
        readonly card: "var(--nf-shape-card)";
        readonly control: "var(--nf-shape-control)";
        readonly button: "var(--nf-shape-button)";
        readonly inner: "var(--nf-shape-inner)";
        readonly drawer: "var(--nf-shape-drawer)";
        readonly "menu-button": "var(--nf-shape-menu-button)";
    };
    readonly size: {
        readonly indicator: "var(--nf-size-indicator)";
        readonly "control-xs": "var(--nf-size-control-xs)";
        readonly "control-s": "var(--nf-size-control-s)";
        readonly "control-m": "var(--nf-size-control-m)";
        readonly "control-l": "var(--nf-size-control-l)";
        readonly "control-item": "var(--nf-size-control-item)";
        readonly "icon-xs": "var(--nf-size-icon-xs)";
        readonly "icon-s": "var(--nf-size-icon-s)";
        readonly "icon-m": "var(--nf-size-icon-m)";
        readonly "icon-l": "var(--nf-size-icon-l)";
        readonly "drawer-width": "var(--nf-size-drawer-width)";
        readonly "dialog-width": "var(--nf-size-dialog-width)";
        readonly "hero-height": "var(--nf-size-hero-height)";
        readonly "hero-max-height": "var(--nf-size-hero-max-height)";
        readonly "footer-column-min": "var(--nf-size-footer-column-min)";
        readonly "effect-glow": "var(--nf-size-effect-glow)";
        readonly "effect-afterglow": "var(--nf-size-effect-afterglow)";
        readonly "effect-reveal": "var(--nf-size-effect-reveal)";
        readonly "effect-reveal-trail": "var(--nf-size-effect-reveal-trail)";
        readonly "card-plain-row-gap": "var(--nf-size-card-plain-row-gap)";
        readonly "line-surface": "var(--nf-size-line-surface)";
        readonly "line-rule": "var(--nf-size-line-rule)";
        readonly "control-focus-offset": "var(--nf-size-control-focus-offset)";
        readonly "field-error-icon": "var(--nf-size-field-error-icon)";
        readonly "header-gap": "var(--nf-size-header-gap)";
        readonly "header-actions-gap": "var(--nf-size-header-actions-gap)";
        readonly "header-button-padding": "var(--nf-size-header-button-padding)";
        readonly "menu-button": "var(--nf-size-menu-button)";
        readonly "footer-link-column-min": "var(--nf-size-footer-link-column-min)";
        readonly "card-padding": "var(--nf-size-card-padding)";
        readonly "banner-stack-gap": "var(--nf-size-banner-stack-gap)";
        readonly "calendar-error-dot-hole": "var(--nf-size-calendar-error-dot-hole)";
    };
    readonly space: {
        readonly "4xs": "var(--nf-space-4xs)";
        readonly "3xs": "var(--nf-space-3xs)";
        readonly "2xs": "var(--nf-space-2xs)";
        readonly xs: "var(--nf-space-xs)";
        readonly s: "var(--nf-space-s)";
        readonly m: "var(--nf-space-m)";
        readonly l: "var(--nf-space-l)";
        readonly xl: "var(--nf-space-xl)";
        readonly "2xl": "var(--nf-space-2xl)";
        readonly "3xl": "var(--nf-space-3xl)";
        readonly "4xl": "var(--nf-space-4xl)";
        readonly component: {
            readonly xs: "var(--nf-space-component-xs)";
            readonly s: "var(--nf-space-component-s)";
            readonly m: "var(--nf-space-component-m)";
            readonly l: "var(--nf-space-component-l)";
            readonly xl: "var(--nf-space-component-xl)";
        };
    };
    readonly typescale: {
        readonly "display-xl": {
            readonly size: "var(--nf-typescale-display-xl-size)";
            readonly "line-height": "var(--nf-typescale-display-xl-line-height)";
            readonly weight: "var(--nf-typescale-display-xl-weight)";
        };
        readonly "display-lg": {
            readonly size: "var(--nf-typescale-display-lg-size)";
            readonly "line-height": "var(--nf-typescale-display-lg-line-height)";
            readonly weight: "var(--nf-typescale-display-lg-weight)";
        };
        readonly "display-md": {
            readonly size: "var(--nf-typescale-display-md-size)";
            readonly "line-height": "var(--nf-typescale-display-md-line-height)";
            readonly weight: "var(--nf-typescale-display-md-weight)";
        };
        readonly "display-sm": {
            readonly size: "var(--nf-typescale-display-sm-size)";
            readonly "line-height": "var(--nf-typescale-display-sm-line-height)";
            readonly weight: "var(--nf-typescale-display-sm-weight)";
        };
        readonly headline: {
            readonly size: "var(--nf-typescale-headline-size)";
            readonly "line-height": "var(--nf-typescale-headline-line-height)";
            readonly weight: "var(--nf-typescale-headline-weight)";
        };
        readonly "headline-sm": {
            readonly size: "var(--nf-typescale-headline-sm-size)";
            readonly "line-height": "var(--nf-typescale-headline-sm-line-height)";
            readonly weight: "var(--nf-typescale-headline-sm-weight)";
        };
        readonly "title-xl": {
            readonly size: "var(--nf-typescale-title-xl-size)";
            readonly "line-height": "var(--nf-typescale-title-xl-line-height)";
            readonly weight: "var(--nf-typescale-title-xl-weight)";
        };
        readonly "title-lg": {
            readonly size: "var(--nf-typescale-title-lg-size)";
            readonly "line-height": "var(--nf-typescale-title-lg-line-height)";
            readonly weight: "var(--nf-typescale-title-lg-weight)";
        };
        readonly "title-md": {
            readonly size: "var(--nf-typescale-title-md-size)";
            readonly "line-height": "var(--nf-typescale-title-md-line-height)";
            readonly weight: "var(--nf-typescale-title-md-weight)";
        };
        readonly "title-sm": {
            readonly size: "var(--nf-typescale-title-sm-size)";
            readonly "line-height": "var(--nf-typescale-title-sm-line-height)";
            readonly weight: "var(--nf-typescale-title-sm-weight)";
        };
        readonly "body-lg": {
            readonly size: "var(--nf-typescale-body-lg-size)";
            readonly "line-height": "var(--nf-typescale-body-lg-line-height)";
            readonly weight: "var(--nf-typescale-body-lg-weight)";
        };
        readonly "body-md": {
            readonly size: "var(--nf-typescale-body-md-size)";
            readonly "line-height": "var(--nf-typescale-body-md-line-height)";
            readonly weight: "var(--nf-typescale-body-md-weight)";
        };
        readonly "body-sm": {
            readonly size: "var(--nf-typescale-body-sm-size)";
            readonly "line-height": "var(--nf-typescale-body-sm-line-height)";
            readonly weight: "var(--nf-typescale-body-sm-weight)";
        };
        readonly "body-xs": {
            readonly size: "var(--nf-typescale-body-xs-size)";
            readonly "line-height": "var(--nf-typescale-body-xs-line-height)";
            readonly weight: "var(--nf-typescale-body-xs-weight)";
        };
        readonly "label-lg": {
            readonly size: "var(--nf-typescale-label-lg-size)";
            readonly "line-height": "var(--nf-typescale-label-lg-line-height)";
            readonly weight: "var(--nf-typescale-label-lg-weight)";
        };
        readonly "label-md": {
            readonly size: "var(--nf-typescale-label-md-size)";
            readonly "line-height": "var(--nf-typescale-label-md-line-height)";
            readonly weight: "var(--nf-typescale-label-md-weight)";
        };
        readonly "label-sm": {
            readonly size: "var(--nf-typescale-label-sm-size)";
            readonly "line-height": "var(--nf-typescale-label-sm-line-height)";
            readonly weight: "var(--nf-typescale-label-sm-weight)";
        };
        readonly "label-xs": {
            readonly size: "var(--nf-typescale-label-xs-size)";
            readonly "line-height": "var(--nf-typescale-label-xs-line-height)";
            readonly weight: "var(--nf-typescale-label-xs-weight)";
        };
    };
    readonly accordion: {
        readonly height: "var(--nf-accordion-height)";
    };
    readonly "anchor-nav": {
        readonly width: "var(--nf-anchor-nav-width)";
    };
    readonly calendar: {
        readonly "target-coarse": "var(--nf-calendar-target-coarse)";
        readonly "dot-size": "var(--nf-calendar-dot-size)";
        readonly "count-size": "var(--nf-calendar-count-size)";
        readonly "count-gap": "var(--nf-calendar-count-gap)";
    };
    readonly "date-grid": {
        readonly "ring-width": "var(--nf-date-grid-ring-width)";
        readonly "row-coarse": "var(--nf-date-grid-row-coarse)";
    };
    readonly "depth-gauge": {
        readonly tick: "var(--nf-depth-gauge-tick)";
    };
    readonly "depth-section": {
        readonly "min-height": "var(--nf-depth-section-min-height)";
        readonly "gauge-room": "var(--nf-depth-section-gauge-room)";
    };
    readonly dialog: {
        readonly edge: "var(--nf-dialog-edge)";
        readonly "width-s": "var(--nf-dialog-width-s)";
        readonly "width-l": "var(--nf-dialog-width-l)";
    };
    readonly footer: {
        readonly "scene-min": "var(--nf-footer-scene-min)";
        readonly "scene-max": "var(--nf-footer-scene-max)";
        readonly "scene-compact": "var(--nf-footer-scene-compact)";
    };
    readonly header: {
        readonly height: "var(--nf-header-height)";
        readonly "drawer-edge": "var(--nf-header-drawer-edge)";
        readonly "menu-button-min-width": "var(--nf-header-menu-button-min-width)";
        readonly "mist-menu-button-min-width": "var(--nf-header-mist-menu-button-min-width)";
        readonly "menu-button-icon-size": "var(--nf-header-menu-button-icon-size)";
        readonly "ocean-height": "var(--nf-header-ocean-height)";
    };
    readonly hero: {
        readonly "ocean-height": "var(--nf-hero-ocean-height)";
        readonly "ocean-min-height": "var(--nf-hero-ocean-min-height)";
        readonly "mist-text-width": "var(--nf-hero-mist-text-width)";
        readonly "mist-title-compact-size": "var(--nf-hero-mist-title-compact-size)";
    };
    readonly kasumi: {
        readonly "text-width": "var(--nf-kasumi-text-width)";
        readonly "media-width": "var(--nf-kasumi-media-width)";
        readonly "layer-min-height": "var(--nf-kasumi-layer-min-height)";
        readonly "layer-short-min-height": "var(--nf-kasumi-layer-short-min-height)";
    };
    readonly "nav-rail": {
        readonly width: "var(--nf-nav-rail-width)";
        readonly "compact-width": "var(--nf-nav-rail-compact-width)";
    };
    readonly prose: {
        readonly measure: "var(--nf-prose-measure)";
    };
    readonly sheet: {
        readonly width: "var(--nf-sheet-width)";
        readonly edge: "var(--nf-sheet-edge)";
        readonly "bottom-max-width": "var(--nf-sheet-bottom-max-width)";
        readonly "grabber-width": "var(--nf-sheet-grabber-width)";
        readonly "grabber-height": "var(--nf-sheet-grabber-height)";
        readonly "grabber-area": "var(--nf-sheet-grabber-area)";
        readonly "sink-easing": "var(--nf-sheet-sink-easing)";
        readonly "rise-easing": "var(--nf-sheet-rise-easing)";
    };
    readonly switch: {
        readonly travel: "var(--nf-switch-travel)";
        readonly "thumb-gap": "var(--nf-switch-thumb-gap)";
    };
    readonly table: {
        readonly "row-header-min-width": "var(--nf-table-row-header-min-width)";
    };
    readonly toast: {
        readonly width: "var(--nf-toast-width)";
        readonly peek: "var(--nf-toast-peek)";
        readonly "beside-min-width": "var(--nf-toast-beside-min-width)";
    };
    readonly tooltip: {
        readonly "max-width": "var(--nf-tooltip-max-width)";
    };
    readonly utakata: {
        readonly blur: "var(--nf-utakata-blur)";
        readonly drift: "var(--nf-utakata-drift)";
        readonly "rise-blur": "var(--nf-utakata-rise-blur)";
        readonly "rise-drift": "var(--nf-utakata-rise-drift)";
        readonly "fit-compact-size": "var(--nf-utakata-fit-compact-size)";
    };
    /** @deprecated V1 alias of `vars.space`. Removed in V2. */
    readonly spacing: {
        readonly "4xs": "var(--nf-spacing-4xs)";
        readonly "3xs": "var(--nf-spacing-3xs)";
        readonly "2xs": "var(--nf-spacing-2xs)";
        readonly xs: "var(--nf-spacing-xs)";
        readonly s: "var(--nf-spacing-s)";
        readonly m: "var(--nf-spacing-m)";
        readonly l: "var(--nf-spacing-l)";
        readonly xl: "var(--nf-spacing-xl)";
        readonly "2xl": "var(--nf-spacing-2xl)";
        readonly "3xl": "var(--nf-spacing-3xl)";
        readonly "4xl": "var(--nf-spacing-4xl)";
        readonly component: {
            readonly xs: "var(--nf-spacing-component-xs)";
            readonly s: "var(--nf-spacing-component-s)";
            readonly m: "var(--nf-spacing-component-m)";
            readonly l: "var(--nf-spacing-component-l)";
            readonly xl: "var(--nf-spacing-component-xl)";
        };
    };
    /** @deprecated V1 alias of `vars.size`. Removed in V2. */
    readonly component: {
        readonly "control-s": "var(--nf-component-control-s)";
        readonly "control-m": "var(--nf-component-control-m)";
        readonly "control-item": "var(--nf-component-control-item)";
        readonly indicator: "var(--nf-component-indicator)";
        readonly "drawer-width": "var(--nf-component-drawer-width)";
        readonly "hero-height": "var(--nf-component-hero-height)";
        readonly "hero-max-height": "var(--nf-component-hero-max-height)";
        readonly "footer-column-min": "var(--nf-component-footer-column-min)";
        readonly "effect-glow": "var(--nf-component-effect-glow)";
        readonly "effect-afterglow": "var(--nf-component-effect-afterglow)";
        readonly "effect-reveal": "var(--nf-component-effect-reveal)";
        readonly "effect-reveal-trail": "var(--nf-component-effect-reveal-trail)";
        readonly "header-blur": "var(--nf-component-header-blur)";
    };
};
/** Tailwind v4 theme variables in dist/tailwind.css: name, source token, raw value per theme. */
export declare const tailwindTokens: readonly [{
    readonly name: "--color-nf-primary";
    readonly source: "--nf-color-primary-fill";
    readonly token: "color.primary.fill";
    readonly values: {
        readonly base: {
            readonly light: "#211E55";
            readonly dark: "#DBCEFF";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#3A5A2F";
            readonly dark: "#9FC390";
        };
        readonly ocean: "#B3DAEC";
    };
}, {
    readonly name: "--color-nf-on-primary";
    readonly source: "--nf-color-primary-on-fill";
    readonly token: "color.primary.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#F9F8FF";
            readonly dark: "#211E55";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#EBFFE1";
            readonly dark: "#0E2C00";
        };
        readonly ocean: "#022A36";
    };
}, {
    readonly name: "--color-nf-primary-container";
    readonly source: "--nf-color-primary-container-fill";
    readonly token: "color.primary-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#F3EDFF";
            readonly dark: "#3A326E";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#D5FBC8";
            readonly dark: "#234318";
        };
        readonly ocean: "#19404E";
    };
}, {
    readonly name: "--color-nf-on-primary-container";
    readonly source: "--nf-color-primary-container-on-fill";
    readonly token: "color.primary-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#211E55";
            readonly dark: "#F3EDFF";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#0E2C00";
            readonly dark: "#D5FBC8";
        };
        readonly ocean: "#DEF4FF";
    };
}, {
    readonly name: "--color-nf-secondary";
    readonly source: "--nf-color-secondary-fill";
    readonly token: "color.secondary.fill";
    readonly values: {
        readonly base: {
            readonly light: "#3A5477";
            readonly dark: "#BCD6FD";
        };
        readonly mist: {
            readonly light: "#3B3B3B";
            readonly dark: "#B9B9B9";
        };
        readonly moss: {
            readonly light: "#525152";
            readonly dark: "#B9B9B9";
        };
        readonly ocean: "#9CBDD4";
    };
}, {
    readonly name: "--color-nf-on-secondary";
    readonly source: "--nf-color-secondary-on-fill";
    readonly token: "color.secondary.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#F8F9FF";
            readonly dark: "#002645";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly ocean: "#01293C";
    };
}, {
    readonly name: "--color-nf-secondary-container";
    readonly source: "--nf-color-secondary-container-fill";
    readonly token: "color.secondary-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#E8F1FF";
            readonly dark: "#1E3D5E";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#F1F1F1";
            readonly dark: "#383C39";
        };
        readonly ocean: "#365769";
    };
}, {
    readonly name: "--color-nf-on-secondary-container";
    readonly source: "--nf-color-secondary-container-on-fill";
    readonly token: "color.secondary-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#002645";
            readonly dark: "#E8F1FF";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly ocean: "#F4FAFF";
    };
}, {
    readonly name: "--color-nf-secondary-container-icon";
    readonly source: "--nf-color-secondary-container-icon";
    readonly token: "color.secondary-container-icon";
    readonly values: {
        readonly base: {
            readonly light: "#3A5477";
            readonly dark: "#BCD6FD";
        };
        readonly mist: {
            readonly light: "#3B3B3B";
            readonly dark: "#B9B9B9";
        };
        readonly moss: {
            readonly light: "#525152";
            readonly dark: "#B9B9B9";
        };
        readonly ocean: "#9CBDD4";
    };
}, {
    readonly name: "--color-nf-tertiary";
    readonly source: "--nf-color-tertiary-fill";
    readonly token: "color.tertiary.fill";
    readonly values: {
        readonly base: {
            readonly light: "#3A5A2F";
            readonly dark: "#B9DFAC";
        };
        readonly mist: {
            readonly light: "#3B3B3B";
            readonly dark: "#D4D4D4";
        };
        readonly moss: {
            readonly light: "#3B3B3B";
            readonly dark: "#D4D4D4";
        };
        readonly ocean: "#B1DDD9";
    };
}, {
    readonly name: "--color-nf-on-tertiary";
    readonly source: "--nf-color-tertiary-on-fill";
    readonly token: "color.tertiary.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#EBFFE1";
            readonly dark: "#0E2C00";
        };
        readonly mist: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly ocean: "#022B28";
    };
}, {
    readonly name: "--color-nf-tertiary-container";
    readonly source: "--nf-color-tertiary-container-fill";
    readonly token: "color.tertiary-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#D5FBC8";
            readonly dark: "#234318";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#D4D4D4";
            readonly dark: "#4F5350";
        };
        readonly ocean: "#1A4140";
    };
}, {
    readonly name: "--color-nf-on-tertiary-container";
    readonly source: "--nf-color-tertiary-container-on-fill";
    readonly token: "color.tertiary-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#0E2C00";
            readonly dark: "#D5FBC8";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F9F9F9";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F9F9F9";
        };
        readonly ocean: "#CDF9F5";
    };
}, {
    readonly name: "--color-nf-error";
    readonly source: "--nf-color-error-fill";
    readonly token: "color.error.fill";
    readonly values: {
        readonly base: {
            readonly light: "#893749";
            readonly dark: "#FFC7CE";
        };
        readonly mist: {
            readonly light: "#000000";
            readonly dark: "#FFFFFF";
        };
        readonly moss: {
            readonly light: "#853E31";
            readonly dark: "#F7A392";
        };
        readonly ocean: "#FFC7CE";
    };
}, {
    readonly name: "--color-nf-on-error";
    readonly source: "--nf-color-error-on-fill";
    readonly token: "color.error.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#FEF7F7";
            readonly dark: "#52001E";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#000000";
        };
        readonly moss: {
            readonly light: "#FFF9F6";
            readonly dark: "#4E0D05";
        };
        readonly ocean: "#52001E";
    };
}, {
    readonly name: "--color-nf-error-container";
    readonly source: "--nf-color-error-container-fill";
    readonly token: "color.error-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#FFECEE";
            readonly dark: "#6E1D34";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#FFEDEA";
            readonly dark: "#69241C";
        };
        readonly ocean: "#6E1D34";
    };
}, {
    readonly name: "--color-nf-on-error-container";
    readonly source: "--nf-color-error-container-on-fill";
    readonly token: "color.error-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#52001E";
            readonly dark: "#FFECEE";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#000000";
        };
        readonly moss: {
            readonly light: "#4E0D05";
            readonly dark: "#FFEDEA";
        };
        readonly ocean: "#FFECEE";
    };
}, {
    readonly name: "--color-nf-error-container-icon";
    readonly source: "--nf-color-error-container-icon";
    readonly token: "color.error-container-icon";
    readonly values: {
        readonly base: {
            readonly light: "#893749";
            readonly dark: "#FFC7CE";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#000000";
        };
        readonly moss: {
            readonly light: "#853E31";
            readonly dark: "#F7A392";
        };
        readonly ocean: "#FFC7CE";
    };
}, {
    readonly name: "--color-nf-success";
    readonly source: "--nf-color-success-fill";
    readonly token: "color.success.fill";
    readonly values: {
        readonly base: {
            readonly light: "#315B46";
            readonly dark: "#B0DFC6";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#3A5A2F";
            readonly dark: "#9FC390";
        };
        readonly ocean: "#B0DFC6";
    };
}, {
    readonly name: "--color-nf-on-success";
    readonly source: "--nf-color-success-on-fill";
    readonly token: "color.success.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#E6FFF0";
            readonly dark: "#002C1B";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#EBFFE1";
            readonly dark: "#0E2C00";
        };
        readonly ocean: "#002C1B";
    };
}, {
    readonly name: "--color-nf-success-container";
    readonly source: "--nf-color-success-container-fill";
    readonly token: "color.success-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#CCFBE2";
            readonly dark: "#184430";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#D5FBC8";
            readonly dark: "#234318";
        };
        readonly ocean: "#184430";
    };
}, {
    readonly name: "--color-nf-on-success-container";
    readonly source: "--nf-color-success-container-on-fill";
    readonly token: "color.success-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#002C1B";
            readonly dark: "#CCFBE2";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#0E2C00";
            readonly dark: "#D5FBC8";
        };
        readonly ocean: "#CCFBE2";
    };
}, {
    readonly name: "--color-nf-success-container-icon";
    readonly source: "--nf-color-success-container-icon";
    readonly token: "color.success-container-icon";
    readonly values: {
        readonly base: {
            readonly light: "#315B46";
            readonly dark: "#B0DFC6";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#3A5A2F";
            readonly dark: "#9FC390";
        };
        readonly ocean: "#B0DFC6";
    };
}, {
    readonly name: "--color-nf-warning";
    readonly source: "--nf-color-warning-fill";
    readonly token: "color.warning.fill";
    readonly values: {
        readonly base: {
            readonly light: "#6B4B2F";
            readonly dark: "#F7CCAB";
        };
        readonly mist: {
            readonly light: "#3B3B3B";
            readonly dark: "#D4D4D4";
        };
        readonly moss: {
            readonly light: "#57542E";
            readonly dark: "#DCD5AC";
        };
        readonly ocean: "#F7CCAB";
    };
}, {
    readonly name: "--color-nf-on-warning";
    readonly source: "--nf-color-warning-on-fill";
    readonly token: "color.warning.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#FFF9F4";
            readonly dark: "#3A2000";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#FFFADA";
            readonly dark: "#292601";
        };
        readonly ocean: "#3A2000";
    };
}, {
    readonly name: "--color-nf-warning-container";
    readonly source: "--nf-color-warning-container-fill";
    readonly token: "color.warning-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#FFEDDF";
            readonly dark: "#53351B";
        };
        readonly mist: {
            readonly light: "#B9B9B9";
            readonly dark: "#9E9E9E";
        };
        readonly moss: {
            readonly light: "#F8F2C6";
            readonly dark: "#3E3D19";
        };
        readonly ocean: "#53351B";
    };
}, {
    readonly name: "--color-nf-on-warning-container";
    readonly source: "--nf-color-warning-container-on-fill";
    readonly token: "color.warning-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#3A2000";
            readonly dark: "#FFEDDF";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#000000";
        };
        readonly moss: {
            readonly light: "#292601";
            readonly dark: "#F8F2C6";
        };
        readonly ocean: "#FFEDDF";
    };
}, {
    readonly name: "--color-nf-warning-container-icon";
    readonly source: "--nf-color-warning-container-icon";
    readonly token: "color.warning-container-icon";
    readonly values: {
        readonly base: {
            readonly light: "#6B4B2F";
            readonly dark: "#F7CCAB";
        };
        readonly mist: {
            readonly light: "#3B3B3B";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#57542E";
            readonly dark: "#DCD5AC";
        };
        readonly ocean: "#F7CCAB";
    };
}, {
    readonly name: "--color-nf-data";
    readonly source: "--nf-color-data-fill";
    readonly token: "color.data.fill";
    readonly values: {
        readonly base: {
            readonly light: "#524A88";
            readonly dark: "#A297DA";
        };
        readonly mist: {
            readonly light: "#6A6A6A";
            readonly dark: "#9E9E9E";
        };
        readonly moss: {
            readonly light: "#537346";
            readonly dark: "#84A777";
        };
        readonly ocean: "#7EA3B4";
    };
}, {
    readonly name: "--color-nf-on-data";
    readonly source: "--nf-color-data-on-fill";
    readonly token: "color.data.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#F9F8FF";
            readonly dark: "#06093E";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#000000";
        };
        readonly moss: {
            readonly light: "#EBFFE1";
            readonly dark: "#021501";
        };
        readonly ocean: "#011319";
    };
}, {
    readonly name: "--color-nf-surface";
    readonly source: "--nf-color-surface-fill";
    readonly token: "color.surface.fill";
    readonly values: {
        readonly base: {
            readonly light: "#FFFFFF";
            readonly dark: "#151011";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#000000";
        };
        readonly moss: {
            readonly light: "#FFFFFF";
            readonly dark: "#232724";
        };
        readonly ocean: "#011321";
    };
}, {
    readonly name: "--color-nf-on-surface";
    readonly source: "--nf-color-surface-on-fill";
    readonly token: "color.surface.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly ocean: "#F9F9F9";
    };
}, {
    readonly name: "--color-nf-surface-container-low";
    readonly source: "--nf-color-surface-container-low-fill";
    readonly token: "color.surface-container-low.fill";
    readonly values: {
        readonly base: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly mist: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#F9F9F9";
            readonly dark: "#141614";
        };
        readonly ocean: "#01293C";
    };
}, {
    readonly name: "--color-nf-on-surface-container-low";
    readonly source: "--nf-color-surface-container-low-on-fill";
    readonly token: "color.surface-container-low.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly ocean: "#F9F9F9";
    };
}, {
    readonly name: "--color-nf-surface-container";
    readonly source: "--nf-color-surface-container-fill";
    readonly token: "color.surface-container.fill";
    readonly values: {
        readonly base: {
            readonly light: "#F1F1F1";
            readonly dark: "#3B3B3B";
        };
        readonly mist: {
            readonly light: "#F1F1F1";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#F1F1F1";
            readonly dark: "#383C39";
        };
        readonly ocean: "#1C3F53";
    };
}, {
    readonly name: "--color-nf-on-surface-container";
    readonly source: "--nf-color-surface-container-on-fill";
    readonly token: "color.surface-container.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly ocean: "#F9F9F9";
    };
}, {
    readonly name: "--color-nf-surface-container-high";
    readonly source: "--nf-color-surface-container-high-fill";
    readonly token: "color.surface-container-high.fill";
    readonly values: {
        readonly base: {
            readonly light: "#D4D4D4";
            readonly dark: "#525152";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#D4D4D4";
            readonly dark: "#4F5350";
        };
        readonly ocean: "#365769";
    };
}, {
    readonly name: "--color-nf-on-surface-container-high";
    readonly source: "--nf-color-surface-container-high-on-fill";
    readonly token: "color.surface-container-high.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#262626";
            readonly dark: "#F9F9F9";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F9F9F9";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F9F9F9";
        };
        readonly ocean: "#F9F9F9";
    };
}, {
    readonly name: "--color-nf-surface-overlay";
    readonly source: "--nf-color-surface-overlay-fill";
    readonly token: "color.surface-overlay.fill";
    readonly values: {
        readonly base: {
            readonly light: "#FFFFFF";
            readonly dark: "#3B3B3B";
        };
        readonly mist: {
            readonly light: "#FFFFFF";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#FFFFFF";
            readonly dark: "#383C39";
        };
        readonly ocean: "#1C3F53";
    };
}, {
    readonly name: "--color-nf-on-surface-overlay";
    readonly source: "--nf-color-surface-overlay-on-fill";
    readonly token: "color.surface-overlay.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly ocean: "#F9F9F9";
    };
}, {
    readonly name: "--color-nf-card-fill";
    readonly source: "--nf-color-card-fill";
    readonly token: "color.card-fill";
    readonly values: {
        readonly base: {
            readonly light: "#FFFFFF";
            readonly dark: "#151011";
        };
        readonly mist: {
            readonly light: "#F1F1F1";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#FFFFFF";
            readonly dark: "#232724";
        };
        readonly ocean: "#011321";
    };
}, {
    readonly name: "--color-nf-inverse-surface";
    readonly source: "--nf-color-inverse-surface-fill";
    readonly token: "color.inverse-surface.fill";
    readonly values: {
        readonly base: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly ocean: "#E3F4FE";
    };
}, {
    readonly name: "--color-nf-on-inverse-surface";
    readonly source: "--nf-color-inverse-surface-on-fill";
    readonly token: "color.inverse-surface.on-fill";
    readonly values: {
        readonly base: {
            readonly light: "#F1F1F1";
            readonly dark: "#262626";
        };
        readonly mist: {
            readonly light: "#F1F1F1";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#F1F1F1";
            readonly dark: "#232724";
        };
        readonly ocean: "#01293C";
    };
}, {
    readonly name: "--color-nf-on-surface-variant";
    readonly source: "--nf-color-on-surface-variant";
    readonly token: "color.on-surface-variant";
    readonly values: {
        readonly base: {
            readonly light: "#525152";
            readonly dark: "#B9B9B9";
        };
        readonly mist: {
            readonly light: "#6A6A6A";
            readonly dark: "#B9B9B9";
        };
        readonly moss: {
            readonly light: "#6A6A6A";
            readonly dark: "#B9B9B9";
        };
        readonly ocean: "#9CBDD4";
    };
}, {
    readonly name: "--color-nf-outline";
    readonly source: "--nf-color-outline";
    readonly token: "color.outline";
    readonly values: {
        readonly base: {
            readonly light: "#848484";
            readonly dark: "#9E9E9E";
        };
        readonly mist: {
            readonly light: "#848484";
            readonly dark: "#9E9E9E";
        };
        readonly moss: {
            readonly light: "#848484";
            readonly dark: "#9E9E9E";
        };
        readonly ocean: "#81A2B9";
    };
}, {
    readonly name: "--color-nf-outline-variant";
    readonly source: "--nf-color-outline-variant";
    readonly token: "color.outline-variant";
    readonly values: {
        readonly base: {
            readonly light: "#D4D4D4";
            readonly dark: "#525152";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#D4D4D4";
            readonly dark: "#4F5350";
        };
        readonly ocean: "#365769";
    };
}, {
    readonly name: "--color-nf-outline-disabled";
    readonly source: "--nf-color-outline-disabled";
    readonly token: "color.outline-disabled";
    readonly values: {
        readonly base: {
            readonly light: "#D4D4D4";
            readonly dark: "#525152";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#D4D4D4";
            readonly dark: "#4F5350";
        };
        readonly ocean: "#365769";
    };
}, {
    readonly name: "--color-nf-table-stripe";
    readonly source: "--nf-color-table-stripe";
    readonly token: "color.table-stripe";
    readonly values: {
        readonly base: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly mist: {
            readonly light: "#F9F9F9";
            readonly dark: "#262626";
        };
        readonly moss: {
            readonly light: "#F9F9F9";
            readonly dark: "#2D312E";
        };
        readonly ocean: "#01293C";
    };
}, {
    readonly name: "--color-nf-inverse-primary";
    readonly source: "--nf-color-inverse-primary";
    readonly token: "color.inverse-primary";
    readonly values: {
        readonly base: {
            readonly light: "#DBCEFF";
            readonly dark: "#211E55";
        };
        readonly mist: {
            readonly light: "#D4D4D4";
            readonly dark: "#3B3B3B";
        };
        readonly moss: {
            readonly light: "#B9DFAC";
            readonly dark: "#3A5A2F";
        };
        readonly ocean: "#345765";
    };
}, {
    readonly name: "--color-nf-link-visited";
    readonly source: "--nf-color-link-visited";
    readonly token: "color.link-visited";
    readonly values: {
        readonly base: {
            readonly light: "#3A5477";
            readonly dark: "#A0BAE3";
        };
        readonly mist: {
            readonly light: "#6A6A6A";
            readonly dark: "#B9B9B9";
        };
        readonly moss: {
            readonly light: "#234318";
            readonly dark: "#B9DFAC";
        };
        readonly ocean: "#A0BAE3";
    };
}, {
    readonly name: "--color-nf-scrim";
    readonly source: "--nf-color-scrim";
    readonly token: "color.scrim";
    readonly values: {
        readonly base: "#000000";
        readonly mist: "#000000";
        readonly moss: "#000000";
        readonly ocean: "#000000";
    };
}, {
    readonly name: "--color-nf-focus-ring";
    readonly source: "--nf-color-focus-ring";
    readonly token: "color.focus-ring";
    readonly values: {
        readonly base: {
            readonly light: "#211E55";
            readonly dark: "#DBCEFF";
        };
        readonly mist: {
            readonly light: "#262626";
            readonly dark: "#F1F1F1";
        };
        readonly moss: {
            readonly light: "#3A5A2F";
            readonly dark: "#9FC390";
        };
        readonly ocean: "#B3DAEC";
    };
}, {
    readonly name: "--text-nf-display-xl";
    readonly source: "--nf-typescale-display-xl-size";
    readonly token: "typescale.display-xl.size";
    readonly values: {
        readonly base: {
            readonly sp: "64px";
            readonly tablet: "96px";
            readonly pc: "192px";
            readonly wide: "192px";
        };
        readonly mist: {
            readonly sp: "64px";
            readonly tablet: "96px";
            readonly pc: "192px";
            readonly wide: "192px";
        };
        readonly moss: {
            readonly sp: "48px";
            readonly tablet: "48px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly ocean: {
            readonly sp: "64px";
            readonly tablet: "96px";
            readonly pc: "192px";
            readonly wide: "192px";
        };
    };
}, {
    readonly name: "--text-nf-display-xl--line-height";
    readonly source: "--nf-typescale-display-xl-line-height";
    readonly token: "typescale.display-xl.line-height";
    readonly values: {
        readonly base: 1.2;
        readonly mist: 1.2;
        readonly moss: 1.2;
        readonly ocean: 1.2;
    };
}, {
    readonly name: "--text-nf-display-xl--font-weight";
    readonly source: "--nf-typescale-display-xl-weight";
    readonly token: "typescale.display-xl.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 700;
    };
}, {
    readonly name: "--text-nf-display-lg";
    readonly source: "--nf-typescale-display-lg-size";
    readonly token: "typescale.display-lg.size";
    readonly values: {
        readonly base: {
            readonly sp: "64px";
            readonly tablet: "96px";
            readonly pc: "192px";
            readonly wide: "192px";
        };
        readonly mist: {
            readonly sp: "64px";
            readonly tablet: "96px";
            readonly pc: "192px";
            readonly wide: "192px";
        };
        readonly moss: "32px";
        readonly ocean: {
            readonly sp: "64px";
            readonly tablet: "96px";
            readonly pc: "192px";
            readonly wide: "192px";
        };
    };
}, {
    readonly name: "--text-nf-display-lg--line-height";
    readonly source: "--nf-typescale-display-lg-line-height";
    readonly token: "typescale.display-lg.line-height";
    readonly values: {
        readonly base: 1.2;
        readonly mist: 1.2;
        readonly moss: 1.2;
        readonly ocean: 1.2;
    };
}, {
    readonly name: "--text-nf-display-lg--font-weight";
    readonly source: "--nf-typescale-display-lg-weight";
    readonly token: "typescale.display-lg.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 700;
    };
}, {
    readonly name: "--text-nf-display-md";
    readonly source: "--nf-typescale-display-md-size";
    readonly token: "typescale.display-md.size";
    readonly values: {
        readonly base: {
            readonly sp: "32px";
            readonly tablet: "64px";
            readonly pc: "96px";
            readonly wide: "96px";
        };
        readonly mist: {
            readonly sp: "32px";
            readonly tablet: "64px";
            readonly pc: "96px";
            readonly wide: "96px";
        };
        readonly moss: "24px";
        readonly ocean: {
            readonly sp: "32px";
            readonly tablet: "64px";
            readonly pc: "96px";
            readonly wide: "96px";
        };
    };
}, {
    readonly name: "--text-nf-display-md--line-height";
    readonly source: "--nf-typescale-display-md-line-height";
    readonly token: "typescale.display-md.line-height";
    readonly values: {
        readonly base: 1.2;
        readonly mist: 1.2;
        readonly moss: 1.3;
        readonly ocean: 1.2;
    };
}, {
    readonly name: "--text-nf-display-md--font-weight";
    readonly source: "--nf-typescale-display-md-weight";
    readonly token: "typescale.display-md.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 700;
    };
}, {
    readonly name: "--text-nf-display-sm";
    readonly source: "--nf-typescale-display-sm-size";
    readonly token: "typescale.display-sm.size";
    readonly values: {
        readonly base: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly mist: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly moss: "24px";
        readonly ocean: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
    };
}, {
    readonly name: "--text-nf-display-sm--line-height";
    readonly source: "--nf-typescale-display-sm-line-height";
    readonly token: "typescale.display-sm.line-height";
    readonly values: {
        readonly base: 1.2;
        readonly mist: 1.2;
        readonly moss: 1.3;
        readonly ocean: 1.2;
    };
}, {
    readonly name: "--text-nf-display-sm--font-weight";
    readonly source: "--nf-typescale-display-sm-weight";
    readonly token: "typescale.display-sm.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 700;
    };
}, {
    readonly name: "--text-nf-headline";
    readonly source: "--nf-typescale-headline-size";
    readonly token: "typescale.headline.size";
    readonly values: {
        readonly base: {
            readonly sp: "24px";
            readonly tablet: "32px";
            readonly pc: "32px";
            readonly wide: "32px";
        };
        readonly mist: {
            readonly sp: "24px";
            readonly tablet: "32px";
            readonly pc: "32px";
            readonly wide: "32px";
        };
        readonly moss: "24px";
        readonly ocean: {
            readonly sp: "24px";
            readonly tablet: "40px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
    };
}, {
    readonly name: "--text-nf-headline--line-height";
    readonly source: "--nf-typescale-headline-line-height";
    readonly token: "typescale.headline.line-height";
    readonly values: {
        readonly base: 1.4;
        readonly mist: 1.4;
        readonly moss: 1.3;
        readonly ocean: 1.4;
    };
}, {
    readonly name: "--text-nf-headline--font-weight";
    readonly source: "--nf-typescale-headline-weight";
    readonly token: "typescale.headline.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 600;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-headline-sm";
    readonly source: "--nf-typescale-headline-sm-size";
    readonly token: "typescale.headline-sm.size";
    readonly values: {
        readonly base: {
            readonly sp: "24px";
            readonly tablet: "32px";
            readonly pc: "32px";
            readonly wide: "32px";
        };
        readonly mist: {
            readonly sp: "24px";
            readonly tablet: "32px";
            readonly pc: "32px";
            readonly wide: "32px";
        };
        readonly moss: "20px";
        readonly ocean: {
            readonly sp: "24px";
            readonly tablet: "40px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
    };
}, {
    readonly name: "--text-nf-headline-sm--line-height";
    readonly source: "--nf-typescale-headline-sm-line-height";
    readonly token: "typescale.headline-sm.line-height";
    readonly values: {
        readonly base: 1.4;
        readonly mist: 1.4;
        readonly moss: 1.3;
        readonly ocean: 1.4;
    };
}, {
    readonly name: "--text-nf-headline-sm--font-weight";
    readonly source: "--nf-typescale-headline-sm-weight";
    readonly token: "typescale.headline-sm.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 600;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-title-xl";
    readonly source: "--nf-typescale-title-xl-size";
    readonly token: "typescale.title-xl.size";
    readonly values: {
        readonly base: {
            readonly sp: "21px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly mist: {
            readonly sp: "21px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly moss: "18px";
        readonly ocean: {
            readonly sp: "21px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
    };
}, {
    readonly name: "--text-nf-title-xl--line-height";
    readonly source: "--nf-typescale-title-xl-line-height";
    readonly token: "typescale.title-xl.line-height";
    readonly values: {
        readonly base: 1.5;
        readonly mist: 1.5;
        readonly moss: 1.3;
        readonly ocean: 1.5;
    };
}, {
    readonly name: "--text-nf-title-xl--font-weight";
    readonly source: "--nf-typescale-title-xl-weight";
    readonly token: "typescale.title-xl.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-title-lg";
    readonly source: "--nf-typescale-title-lg-size";
    readonly token: "typescale.title-lg.size";
    readonly values: {
        readonly base: {
            readonly sp: "21px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly mist: {
            readonly sp: "21px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly moss: "16px";
        readonly ocean: {
            readonly sp: "21px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
    };
}, {
    readonly name: "--text-nf-title-lg--line-height";
    readonly source: "--nf-typescale-title-lg-line-height";
    readonly token: "typescale.title-lg.line-height";
    readonly values: {
        readonly base: 1.5;
        readonly mist: 1.5;
        readonly moss: 1.4;
        readonly ocean: 1.5;
    };
}, {
    readonly name: "--text-nf-title-lg--font-weight";
    readonly source: "--nf-typescale-title-lg-weight";
    readonly token: "typescale.title-lg.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-title-md";
    readonly source: "--nf-typescale-title-md-size";
    readonly token: "typescale.title-md.size";
    readonly values: {
        readonly base: "21px";
        readonly mist: "21px";
        readonly moss: "16px";
        readonly ocean: "21px";
    };
}, {
    readonly name: "--text-nf-title-md--line-height";
    readonly source: "--nf-typescale-title-md-line-height";
    readonly token: "typescale.title-md.line-height";
    readonly values: {
        readonly base: 1.5;
        readonly mist: 1.5;
        readonly moss: 1.4;
        readonly ocean: 1.5;
    };
}, {
    readonly name: "--text-nf-title-md--font-weight";
    readonly source: "--nf-typescale-title-md-weight";
    readonly token: "typescale.title-md.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 600;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-title-sm";
    readonly source: "--nf-typescale-title-sm-size";
    readonly token: "typescale.title-sm.size";
    readonly values: {
        readonly base: "21px";
        readonly mist: "21px";
        readonly moss: "15px";
        readonly ocean: "21px";
    };
}, {
    readonly name: "--text-nf-title-sm--line-height";
    readonly source: "--nf-typescale-title-sm-line-height";
    readonly token: "typescale.title-sm.line-height";
    readonly values: {
        readonly base: 1.5;
        readonly mist: 1.5;
        readonly moss: 1.45;
        readonly ocean: 1.5;
    };
}, {
    readonly name: "--text-nf-title-sm--font-weight";
    readonly source: "--nf-typescale-title-sm-weight";
    readonly token: "typescale.title-sm.weight";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 600;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-body-lg";
    readonly source: "--nf-typescale-body-lg-size";
    readonly token: "typescale.body-lg.size";
    readonly values: {
        readonly base: "21px";
        readonly mist: "21px";
        readonly moss: "16px";
        readonly ocean: "21px";
    };
}, {
    readonly name: "--text-nf-body-lg--line-height";
    readonly source: "--nf-typescale-body-lg-line-height";
    readonly token: "typescale.body-lg.line-height";
    readonly values: {
        readonly base: 1.7;
        readonly mist: 1.7;
        readonly moss: 1.6;
        readonly ocean: 1.7;
    };
}, {
    readonly name: "--text-nf-body-lg--font-weight";
    readonly source: "--nf-typescale-body-lg-weight";
    readonly token: "typescale.body-lg.weight";
    readonly values: {
        readonly base: 400;
        readonly mist: 400;
        readonly moss: 400;
        readonly ocean: 400;
    };
}, {
    readonly name: "--text-nf-body-md";
    readonly source: "--nf-typescale-body-md-size";
    readonly token: "typescale.body-md.size";
    readonly values: {
        readonly base: "16px";
        readonly mist: "16px";
        readonly moss: "14px";
        readonly ocean: {
            readonly sp: "16px";
            readonly tablet: "18px";
            readonly pc: "18px";
            readonly wide: "18px";
        };
    };
}, {
    readonly name: "--text-nf-body-md--line-height";
    readonly source: "--nf-typescale-body-md-line-height";
    readonly token: "typescale.body-md.line-height";
    readonly values: {
        readonly base: 1.7;
        readonly mist: 1.7;
        readonly moss: 1.6;
        readonly ocean: 1.7;
    };
}, {
    readonly name: "--text-nf-body-md--font-weight";
    readonly source: "--nf-typescale-body-md-weight";
    readonly token: "typescale.body-md.weight";
    readonly values: {
        readonly base: 400;
        readonly mist: 400;
        readonly moss: 400;
        readonly ocean: 400;
    };
}, {
    readonly name: "--text-nf-body-sm";
    readonly source: "--nf-typescale-body-sm-size";
    readonly token: "typescale.body-sm.size";
    readonly values: {
        readonly base: "14px";
        readonly mist: "14px";
        readonly moss: "12px";
        readonly ocean: "14px";
    };
}, {
    readonly name: "--text-nf-body-sm--line-height";
    readonly source: "--nf-typescale-body-sm-line-height";
    readonly token: "typescale.body-sm.line-height";
    readonly values: {
        readonly base: 1.7;
        readonly mist: 1.7;
        readonly moss: 1.5;
        readonly ocean: 1.7;
    };
}, {
    readonly name: "--text-nf-body-sm--font-weight";
    readonly source: "--nf-typescale-body-sm-weight";
    readonly token: "typescale.body-sm.weight";
    readonly values: {
        readonly base: 400;
        readonly mist: 400;
        readonly moss: 400;
        readonly ocean: 400;
    };
}, {
    readonly name: "--text-nf-body-xs";
    readonly source: "--nf-typescale-body-xs-size";
    readonly token: "typescale.body-xs.size";
    readonly values: {
        readonly base: "14px";
        readonly mist: "14px";
        readonly moss: "11px";
        readonly ocean: "14px";
    };
}, {
    readonly name: "--text-nf-body-xs--line-height";
    readonly source: "--nf-typescale-body-xs-line-height";
    readonly token: "typescale.body-xs.line-height";
    readonly values: {
        readonly base: 1.7;
        readonly mist: 1.7;
        readonly moss: 1.5;
        readonly ocean: 1.7;
    };
}, {
    readonly name: "--text-nf-body-xs--font-weight";
    readonly source: "--nf-typescale-body-xs-weight";
    readonly token: "typescale.body-xs.weight";
    readonly values: {
        readonly base: 400;
        readonly mist: 400;
        readonly moss: 400;
        readonly ocean: 400;
    };
}, {
    readonly name: "--text-nf-label-lg";
    readonly source: "--nf-typescale-label-lg-size";
    readonly token: "typescale.label-lg.size";
    readonly values: {
        readonly base: "16px";
        readonly mist: "16px";
        readonly moss: "14px";
        readonly ocean: "16px";
    };
}, {
    readonly name: "--text-nf-label-lg--line-height";
    readonly source: "--nf-typescale-label-lg-line-height";
    readonly token: "typescale.label-lg.line-height";
    readonly values: {
        readonly base: 1.4;
        readonly mist: 1.4;
        readonly moss: 1.4;
        readonly ocean: 1.4;
    };
}, {
    readonly name: "--text-nf-label-lg--font-weight";
    readonly source: "--nf-typescale-label-lg-weight";
    readonly token: "typescale.label-lg.weight";
    readonly values: {
        readonly base: 500;
        readonly mist: 500;
        readonly moss: 500;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-label-md";
    readonly source: "--nf-typescale-label-md-size";
    readonly token: "typescale.label-md.size";
    readonly values: {
        readonly base: "14px";
        readonly mist: "14px";
        readonly moss: "13px";
        readonly ocean: "14px";
    };
}, {
    readonly name: "--text-nf-label-md--line-height";
    readonly source: "--nf-typescale-label-md-line-height";
    readonly token: "typescale.label-md.line-height";
    readonly values: {
        readonly base: 1.4;
        readonly mist: 1.4;
        readonly moss: 1.4;
        readonly ocean: 1.4;
    };
}, {
    readonly name: "--text-nf-label-md--font-weight";
    readonly source: "--nf-typescale-label-md-weight";
    readonly token: "typescale.label-md.weight";
    readonly values: {
        readonly base: 500;
        readonly mist: 500;
        readonly moss: 500;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-label-sm";
    readonly source: "--nf-typescale-label-sm-size";
    readonly token: "typescale.label-sm.size";
    readonly values: {
        readonly base: "12px";
        readonly mist: "12px";
        readonly moss: "12px";
        readonly ocean: "12px";
    };
}, {
    readonly name: "--text-nf-label-sm--line-height";
    readonly source: "--nf-typescale-label-sm-line-height";
    readonly token: "typescale.label-sm.line-height";
    readonly values: {
        readonly base: 1.4;
        readonly mist: 1.4;
        readonly moss: 1.3;
        readonly ocean: 1.4;
    };
}, {
    readonly name: "--text-nf-label-sm--font-weight";
    readonly source: "--nf-typescale-label-sm-weight";
    readonly token: "typescale.label-sm.weight";
    readonly values: {
        readonly base: 500;
        readonly mist: 500;
        readonly moss: 500;
        readonly ocean: 500;
    };
}, {
    readonly name: "--text-nf-label-xs";
    readonly source: "--nf-typescale-label-xs-size";
    readonly token: "typescale.label-xs.size";
    readonly values: {
        readonly base: "12px";
        readonly mist: "12px";
        readonly moss: "11px";
        readonly ocean: "12px";
    };
}, {
    readonly name: "--text-nf-label-xs--line-height";
    readonly source: "--nf-typescale-label-xs-line-height";
    readonly token: "typescale.label-xs.line-height";
    readonly values: {
        readonly base: 1.4;
        readonly mist: 1.4;
        readonly moss: 1.3;
        readonly ocean: 1.4;
    };
}, {
    readonly name: "--text-nf-label-xs--font-weight";
    readonly source: "--nf-typescale-label-xs-weight";
    readonly token: "typescale.label-xs.weight";
    readonly values: {
        readonly base: 500;
        readonly mist: 500;
        readonly moss: 500;
        readonly ocean: 500;
    };
}, {
    readonly name: "--font-weight-nf-regular";
    readonly source: "--nf-font-weight-regular";
    readonly token: "font-weight.regular";
    readonly values: {
        readonly base: 400;
        readonly mist: 400;
        readonly moss: 400;
        readonly ocean: 400;
    };
}, {
    readonly name: "--font-weight-nf-medium";
    readonly source: "--nf-font-weight-medium";
    readonly token: "font-weight.medium";
    readonly values: {
        readonly base: 500;
        readonly mist: 500;
        readonly moss: 500;
        readonly ocean: 500;
    };
}, {
    readonly name: "--font-weight-nf-semibold";
    readonly source: "--nf-font-weight-semibold";
    readonly token: "font-weight.semibold";
    readonly values: {
        readonly base: 600;
        readonly mist: 600;
        readonly moss: 600;
        readonly ocean: 600;
    };
}, {
    readonly name: "--font-weight-nf-bold";
    readonly source: "--nf-font-weight-bold";
    readonly token: "font-weight.bold";
    readonly values: {
        readonly base: 700;
        readonly mist: 700;
        readonly moss: 700;
        readonly ocean: 700;
    };
}, {
    readonly name: "--tracking-nf-tight";
    readonly source: "--nf-letter-spacing-tight";
    readonly token: "letter-spacing.tight";
    readonly values: {
        readonly base: "-0.02em";
        readonly mist: "-0.02em";
        readonly moss: "-0.02em";
        readonly ocean: "-0.02em";
    };
}, {
    readonly name: "--tracking-nf-normal";
    readonly source: "--nf-letter-spacing-normal";
    readonly token: "letter-spacing.normal";
    readonly values: {
        readonly base: "0em";
        readonly mist: "0em";
        readonly moss: "0em";
        readonly ocean: "0em";
    };
}, {
    readonly name: "--tracking-nf-wide";
    readonly source: "--nf-letter-spacing-wide";
    readonly token: "letter-spacing.wide";
    readonly values: {
        readonly base: "0.04em";
        readonly mist: "0.04em";
        readonly moss: "0.04em";
        readonly ocean: "0.04em";
    };
}, {
    readonly name: "--tracking-nf-wider";
    readonly source: "--nf-letter-spacing-wider";
    readonly token: "letter-spacing.wider";
    readonly values: {
        readonly base: "0.12em";
        readonly mist: "0.12em";
        readonly moss: "0.12em";
        readonly ocean: "0.12em";
    };
}, {
    readonly name: "--tracking-nf-widest";
    readonly source: "--nf-letter-spacing-widest";
    readonly token: "letter-spacing.widest";
    readonly values: {
        readonly base: "0.2em";
        readonly mist: "0.2em";
        readonly moss: "0.2em";
        readonly ocean: "0.2em";
    };
}, {
    readonly name: "--tracking-nf-heading";
    readonly source: "--nf-letter-spacing-heading";
    readonly token: "letter-spacing.heading";
    readonly values: {
        readonly base: "0em";
        readonly mist: "0em";
        readonly moss: "0em";
        readonly ocean: "0.04em";
    };
}, {
    readonly name: "--spacing-nf-control-xs";
    readonly source: "--nf-size-control-xs";
    readonly token: "size.control-xs";
    readonly values: {
        readonly base: "36px";
        readonly mist: "36px";
        readonly moss: "24px";
        readonly ocean: "36px";
    };
}, {
    readonly name: "--spacing-nf-control-s";
    readonly source: "--nf-size-control-s";
    readonly token: "size.control-s";
    readonly values: {
        readonly base: "36px";
        readonly mist: "36px";
        readonly moss: "28px";
        readonly ocean: "36px";
    };
}, {
    readonly name: "--spacing-nf-control-m";
    readonly source: "--nf-size-control-m";
    readonly token: "size.control-m";
    readonly values: {
        readonly base: "48px";
        readonly mist: "48px";
        readonly moss: "32px";
        readonly ocean: "48px";
    };
}, {
    readonly name: "--spacing-nf-control-l";
    readonly source: "--nf-size-control-l";
    readonly token: "size.control-l";
    readonly values: {
        readonly base: "48px";
        readonly mist: "48px";
        readonly moss: "40px";
        readonly ocean: "48px";
    };
}, {
    readonly name: "--spacing-nf-control-item";
    readonly source: "--nf-size-control-item";
    readonly token: "size.control-item";
    readonly values: {
        readonly base: "44px";
        readonly mist: "44px";
        readonly moss: "32px";
        readonly ocean: "44px";
    };
}, {
    readonly name: "--spacing-nf-icon-xs";
    readonly source: "--nf-size-icon-xs";
    readonly token: "size.icon-xs";
    readonly values: {
        readonly base: "16px";
        readonly mist: "16px";
        readonly moss: "12px";
        readonly ocean: "16px";
    };
}, {
    readonly name: "--spacing-nf-icon-s";
    readonly source: "--nf-size-icon-s";
    readonly token: "size.icon-s";
    readonly values: {
        readonly base: "16px";
        readonly mist: "16px";
        readonly moss: "14px";
        readonly ocean: "16px";
    };
}, {
    readonly name: "--spacing-nf-icon-m";
    readonly source: "--nf-size-icon-m";
    readonly token: "size.icon-m";
    readonly values: {
        readonly base: "20px";
        readonly mist: "20px";
        readonly moss: "16px";
        readonly ocean: "20px";
    };
}, {
    readonly name: "--spacing-nf-icon-l";
    readonly source: "--nf-size-icon-l";
    readonly token: "size.icon-l";
    readonly values: {
        readonly base: "24px";
        readonly mist: "24px";
        readonly moss: "20px";
        readonly ocean: "24px";
    };
}, {
    readonly name: "--spacing-nf-control-focus-offset";
    readonly source: "--nf-size-control-focus-offset";
    readonly token: "size.control-focus-offset";
    readonly values: {
        readonly base: "-1px";
        readonly mist: "2px";
        readonly moss: "-1px";
        readonly ocean: "-1px";
    };
}, {
    readonly name: "--spacing-nf-4xs";
    readonly source: "--nf-space-4xs";
    readonly token: "space.4xs";
    readonly values: {
        readonly base: "4px";
        readonly mist: "6px";
        readonly moss: "2px";
        readonly ocean: "4px";
    };
}, {
    readonly name: "--spacing-nf-3xs";
    readonly source: "--nf-space-3xs";
    readonly token: "space.3xs";
    readonly values: {
        readonly base: "8px";
        readonly mist: "12px";
        readonly moss: "4px";
        readonly ocean: {
            readonly sp: "6px";
            readonly tablet: "6px";
            readonly pc: "8px";
            readonly wide: "8px";
        };
    };
}, {
    readonly name: "--spacing-nf-2xs";
    readonly source: "--nf-space-2xs";
    readonly token: "space.2xs";
    readonly values: {
        readonly base: {
            readonly sp: "12px";
            readonly tablet: "16px";
            readonly pc: "16px";
            readonly wide: "16px";
        };
        readonly mist: {
            readonly sp: "16px";
            readonly tablet: "20px";
            readonly pc: "20px";
            readonly wide: "20px";
        };
        readonly moss: "8px";
        readonly ocean: {
            readonly sp: "8px";
            readonly tablet: "12px";
            readonly pc: "12px";
            readonly wide: "12px";
        };
    };
}, {
    readonly name: "--spacing-nf-xs";
    readonly source: "--nf-space-xs";
    readonly token: "space.xs";
    readonly values: {
        readonly base: {
            readonly sp: "20px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
        readonly mist: {
            readonly sp: "24px";
            readonly tablet: "28px";
            readonly pc: "32px";
            readonly wide: "32px";
        };
        readonly moss: "12px";
        readonly ocean: {
            readonly sp: "20px";
            readonly tablet: "24px";
            readonly pc: "24px";
            readonly wide: "24px";
        };
    };
}, {
    readonly name: "--spacing-nf-s";
    readonly source: "--nf-space-s";
    readonly token: "space.s";
    readonly values: {
        readonly base: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
        readonly mist: {
            readonly sp: "40px";
            readonly tablet: "40px";
            readonly pc: "52px";
            readonly wide: "52px";
        };
        readonly moss: "16px";
        readonly ocean: {
            readonly sp: "32px";
            readonly tablet: "32px";
            readonly pc: "40px";
            readonly wide: "40px";
        };
    };
}, {
    readonly name: "--spacing-nf-m";
    readonly source: "--nf-space-m";
    readonly token: "space.m";
    readonly values: {
        readonly base: {
            readonly sp: "52px";
            readonly tablet: "52px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
        readonly mist: {
            readonly sp: "64px";
            readonly tablet: "64px";
            readonly pc: "84px";
            readonly wide: "84px";
        };
        readonly moss: "24px";
        readonly ocean: {
            readonly sp: "52px";
            readonly tablet: "52px";
            readonly pc: "64px";
            readonly wide: "64px";
        };
    };
}, {
    readonly name: "--spacing-nf-l";
    readonly source: "--nf-space-l";
    readonly token: "space.l";
    readonly values: {
        readonly base: {
            readonly sp: "64px";
            readonly tablet: "84px";
            readonly pc: "84px";
            readonly wide: "84px";
        };
        readonly mist: {
            readonly sp: "84px";
            readonly tablet: "104px";
            readonly pc: "104px";
            readonly wide: "104px";
        };
        readonly moss: "32px";
        readonly ocean: {
            readonly sp: "84px";
            readonly tablet: "84px";
            readonly pc: "96px";
            readonly wide: "96px";
        };
    };
}, {
    readonly name: "--spacing-nf-xl";
    readonly source: "--nf-space-xl";
    readonly token: "space.xl";
    readonly values: {
        readonly base: {
            readonly sp: "84px";
            readonly tablet: "104px";
            readonly pc: "104px";
            readonly wide: "104px";
        };
        readonly mist: {
            readonly sp: "104px";
            readonly tablet: "136px";
            readonly pc: "136px";
            readonly wide: "136px";
        };
        readonly moss: "40px";
        readonly ocean: {
            readonly sp: "104px";
            readonly tablet: "104px";
            readonly pc: "136px";
            readonly wide: "136px";
        };
    };
}, {
    readonly name: "--spacing-nf-2xl";
    readonly source: "--nf-space-2xl";
    readonly token: "space.2xl";
    readonly values: {
        readonly base: {
            readonly sp: "104px";
            readonly tablet: "136px";
            readonly pc: "136px";
            readonly wide: "136px";
        };
        readonly mist: {
            readonly sp: "136px";
            readonly tablet: "168px";
            readonly pc: "168px";
            readonly wide: "168px";
        };
        readonly moss: "52px";
        readonly ocean: {
            readonly sp: "136px";
            readonly tablet: "168px";
            readonly pc: "168px";
            readonly wide: "168px";
        };
    };
}, {
    readonly name: "--spacing-nf-3xl";
    readonly source: "--nf-space-3xl";
    readonly token: "space.3xl";
    readonly values: {
        readonly base: {
            readonly sp: "136px";
            readonly tablet: "168px";
            readonly pc: "168px";
            readonly wide: "168px";
        };
        readonly mist: {
            readonly sp: "168px";
            readonly tablet: "212px";
            readonly pc: "212px";
            readonly wide: "212px";
        };
        readonly moss: "64px";
        readonly ocean: {
            readonly sp: "168px";
            readonly tablet: "212px";
            readonly pc: "212px";
            readonly wide: "212px";
        };
    };
}, {
    readonly name: "--spacing-nf-4xl";
    readonly source: "--nf-space-4xl";
    readonly token: "space.4xl";
    readonly values: {
        readonly base: {
            readonly sp: "212px";
            readonly tablet: "212px";
            readonly pc: "220px";
            readonly wide: "220px";
        };
        readonly mist: "220px";
        readonly moss: "84px";
        readonly ocean: {
            readonly sp: "212px";
            readonly tablet: "212px";
            readonly pc: "220px";
            readonly wide: "220px";
        };
    };
}, {
    readonly name: "--spacing-nf-component-xs";
    readonly source: "--nf-space-component-xs";
    readonly token: "space.component.xs";
    readonly values: {
        readonly base: "4px";
        readonly mist: "6px";
        readonly moss: "4px";
        readonly ocean: "4px";
    };
}, {
    readonly name: "--spacing-nf-component-s";
    readonly source: "--nf-space-component-s";
    readonly token: "space.component.s";
    readonly values: {
        readonly base: "8px";
        readonly mist: "12px";
        readonly moss: "6px";
        readonly ocean: "8px";
    };
}, {
    readonly name: "--spacing-nf-component-m";
    readonly source: "--nf-space-component-m";
    readonly token: "space.component.m";
    readonly values: {
        readonly base: "12px";
        readonly mist: "16px";
        readonly moss: "8px";
        readonly ocean: "12px";
    };
}, {
    readonly name: "--spacing-nf-component-l";
    readonly source: "--nf-space-component-l";
    readonly token: "space.component.l";
    readonly values: {
        readonly base: "16px";
        readonly mist: "20px";
        readonly moss: "12px";
        readonly ocean: "16px";
    };
}, {
    readonly name: "--spacing-nf-component-xl";
    readonly source: "--nf-space-component-xl";
    readonly token: "space.component.xl";
    readonly values: {
        readonly base: "24px";
        readonly mist: "28px";
        readonly moss: "16px";
        readonly ocean: "24px";
    };
}, {
    readonly name: "--radius-nf-none";
    readonly source: "--nf-shape-corner-none";
    readonly token: "shape.corner-none";
    readonly values: {
        readonly base: "0px";
        readonly mist: "0px";
        readonly moss: "0px";
        readonly ocean: "0px";
    };
}, {
    readonly name: "--radius-nf-xs";
    readonly source: "--nf-shape-corner-xs";
    readonly token: "shape.corner-xs";
    readonly values: {
        readonly base: "4px";
        readonly mist: "4px";
        readonly moss: "4px";
        readonly ocean: "4px";
    };
}, {
    readonly name: "--radius-nf-s";
    readonly source: "--nf-shape-corner-s";
    readonly token: "shape.corner-s";
    readonly values: {
        readonly base: "8px";
        readonly mist: "4px";
        readonly moss: "4px";
        readonly ocean: "8px";
    };
}, {
    readonly name: "--radius-nf-m";
    readonly source: "--nf-shape-corner-m";
    readonly token: "shape.corner-m";
    readonly values: {
        readonly base: "12px";
        readonly mist: "4px";
        readonly moss: "6px";
        readonly ocean: "16px";
    };
}, {
    readonly name: "--radius-nf-l";
    readonly source: "--nf-shape-corner-l";
    readonly token: "shape.corner-l";
    readonly values: {
        readonly base: "16px";
        readonly mist: "8px";
        readonly moss: "8px";
        readonly ocean: "24px";
    };
}, {
    readonly name: "--radius-nf-full";
    readonly source: "--nf-shape-corner-full";
    readonly token: "shape.corner-full";
    readonly values: {
        readonly base: "9999px";
        readonly mist: "9999px";
        readonly moss: "9999px";
        readonly ocean: "9999px";
    };
}, {
    readonly name: "--radius-nf-card";
    readonly source: "--nf-shape-card";
    readonly token: "shape.card";
    readonly values: {
        readonly base: "12px";
        readonly mist: "4px";
        readonly moss: "8px";
        readonly ocean: "24px";
    };
}, {
    readonly name: "--radius-nf-control";
    readonly source: "--nf-shape-control";
    readonly token: "shape.control";
    readonly values: {
        readonly base: "8px";
        readonly mist: "4px";
        readonly moss: "6px";
        readonly ocean: "8px";
    };
}, {
    readonly name: "--radius-nf-button";
    readonly source: "--nf-shape-button";
    readonly token: "shape.button";
    readonly values: {
        readonly base: "9999px";
        readonly mist: "4px";
        readonly moss: "6px";
        readonly ocean: "9999px";
    };
}, {
    readonly name: "--radius-nf-inner";
    readonly source: "--nf-shape-inner";
    readonly token: "shape.inner";
    readonly values: {
        readonly base: "4px";
        readonly mist: "4px";
        readonly moss: "4px";
        readonly ocean: "4px";
    };
}, {
    readonly name: "--radius-nf-drawer";
    readonly source: "--nf-shape-drawer";
    readonly token: "shape.drawer";
    readonly values: {
        readonly base: "16px";
        readonly mist: "8px";
        readonly moss: "8px";
        readonly ocean: "24px";
    };
}, {
    readonly name: "--radius-nf-menu-button";
    readonly source: "--nf-shape-menu-button";
    readonly token: "shape.menu-button";
    readonly values: {
        readonly base: "12px";
        readonly mist: "4px";
        readonly moss: "6px";
        readonly ocean: "16px";
    };
}, {
    readonly name: "--shadow-nf-level0";
    readonly source: "--nf-elevation-level0";
    readonly token: "elevation.level0";
    readonly values: {
        readonly base: "0px 0px 0px rgb(0 0 0 / 0)";
        readonly mist: "0px 0px 0px rgb(0 0 0 / 0)";
        readonly moss: "0px 0px 0px rgb(0 0 0 / 0)";
        readonly ocean: "0px 0px 0px rgb(0 0 0 / 0)";
    };
}, {
    readonly name: "--shadow-nf-level1";
    readonly source: "--nf-elevation-level1";
    readonly token: "elevation.level1";
    readonly values: {
        readonly base: {
            readonly light: "2px 4px 16px rgb(0 0 0 / 0.14)";
            readonly dark: "2px 4px 16px rgb(0 0 0 / 0.4)";
        };
        readonly mist: {
            readonly light: "2px 4px 16px rgb(0 0 0 / 0.14)";
            readonly dark: "2px 4px 16px rgb(0 0 0 / 0.4)";
        };
        readonly moss: {
            readonly light: "1px 2px 8px rgb(0 0 0 / 0.09)";
            readonly dark: "1px 2px 8px rgb(0 0 0 / 0.288)";
        };
        readonly ocean: "1px 4px 24px rgb(0 0 0 / 0.28)";
    };
}, {
    readonly name: "--shadow-nf-level2";
    readonly source: "--nf-elevation-level2";
    readonly token: "elevation.level2";
    readonly values: {
        readonly base: {
            readonly light: "5px 9px 40px rgb(0 0 0 / 0.182)";
            readonly dark: "5px 9px 40px rgb(0 0 0 / 0.52)";
        };
        readonly mist: {
            readonly light: "5px 9px 40px rgb(0 0 0 / 0.182)";
            readonly dark: "5px 9px 40px rgb(0 0 0 / 0.52)";
        };
        readonly moss: {
            readonly light: "4px 7px 32px rgb(0 0 0 / 0.12)";
            readonly dark: "4px 7px 32px rgb(0 0 0 / 0.384)";
        };
        readonly ocean: "1px 10px 60px rgb(0 0 0 / 0.364)";
    };
}, {
    readonly name: "--ease-nf-shimmer";
    readonly source: "--nf-motion-shimmer-easing";
    readonly token: "motion.shimmer.easing";
    readonly values: {
        readonly base: "cubic-bezier(0.2, 0, 0, 1)";
        readonly mist: "cubic-bezier(0.2, 0, 0, 1)";
        readonly moss: "cubic-bezier(0.2, 0, 0, 1)";
        readonly ocean: "cubic-bezier(0.2, 0, 0, 1)";
    };
}, {
    readonly name: "--ease-nf-surface";
    readonly source: "--nf-motion-surface-easing";
    readonly token: "motion.surface.easing";
    readonly values: {
        readonly base: "cubic-bezier(0.2, 0, 0, 1)";
        readonly mist: "cubic-bezier(0.2, 0, 0, 1)";
        readonly moss: "cubic-bezier(0.2, 0, 0, 1)";
        readonly ocean: "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)";
    };
}, {
    readonly name: "--ease-nf-swell";
    readonly source: "--nf-motion-swell-easing";
    readonly token: "motion.swell.easing";
    readonly values: {
        readonly base: "cubic-bezier(0.2, 0, 0, 1)";
        readonly mist: "cubic-bezier(0.2, 0, 0, 1)";
        readonly moss: "cubic-bezier(0.2, 0, 0, 1)";
        readonly ocean: "cubic-bezier(0.05, 0.7, 0.1, 1)";
    };
}, {
    readonly name: "--ease-nf-settle";
    readonly source: "--nf-motion-settle-easing";
    readonly token: "motion.settle.easing";
    readonly values: {
        readonly base: "cubic-bezier(0.4, 0, 1, 1)";
        readonly mist: "cubic-bezier(0.4, 0, 1, 1)";
        readonly moss: "cubic-bezier(0.4, 0, 1, 1)";
        readonly ocean: "cubic-bezier(0.16, 0, 0.42, 0.32)";
    };
}, {
    readonly name: "--ease-nf-current";
    readonly source: "--nf-motion-current-easing";
    readonly token: "motion.current.easing";
    readonly values: {
        readonly base: "cubic-bezier(0.4, 0, 0.2, 1)";
        readonly mist: "cubic-bezier(0.4, 0, 0.2, 1)";
        readonly moss: "cubic-bezier(0.33, 0.67, 0.67, 1)";
        readonly ocean: "cubic-bezier(0.45, 0, 0.25, 1)";
    };
}, {
    readonly name: "--container-nf-grid";
    readonly source: "--nf-grid-max-width";
    readonly token: "grid.max-width";
    readonly values: {
        readonly base: "1200px";
        readonly mist: "1200px";
        readonly moss: "1600px";
        readonly ocean: "1440px";
    };
}, {
    readonly name: "--z-index-nf-sticky";
    readonly source: "--nf-layer-sticky";
    readonly token: "layer.sticky";
    readonly values: {
        readonly base: 40;
        readonly mist: 40;
        readonly moss: 40;
        readonly ocean: 40;
    };
}, {
    readonly name: "--z-index-nf-header";
    readonly source: "--nf-layer-header";
    readonly token: "layer.header";
    readonly values: {
        readonly base: 50;
        readonly mist: 50;
        readonly moss: 50;
        readonly ocean: 50;
    };
}, {
    readonly name: "--z-index-nf-overlay";
    readonly source: "--nf-layer-overlay";
    readonly token: "layer.overlay";
    readonly values: {
        readonly base: 100;
        readonly mist: 100;
        readonly moss: 100;
        readonly ocean: 100;
    };
}, {
    readonly name: "--z-index-nf-dialog";
    readonly source: "--nf-layer-dialog";
    readonly token: "layer.dialog";
    readonly values: {
        readonly base: 101;
        readonly mist: 101;
        readonly moss: 101;
        readonly ocean: 101;
    };
}, {
    readonly name: "--z-index-nf-popover";
    readonly source: "--nf-layer-popover";
    readonly token: "layer.popover";
    readonly values: {
        readonly base: 110;
        readonly mist: 110;
        readonly moss: 110;
        readonly ocean: 110;
    };
}];
/** Old names (V1 aliases, removed in V2) → new names. tokens.css writes both with the same value in every block. */
export declare const tokenAliases: readonly [{
    readonly old: "--nf-spacing-4xs";
    readonly new: "--nf-space-4xs";
}, {
    readonly old: "--nf-spacing-3xs";
    readonly new: "--nf-space-3xs";
}, {
    readonly old: "--nf-spacing-2xs";
    readonly new: "--nf-space-2xs";
}, {
    readonly old: "--nf-spacing-xs";
    readonly new: "--nf-space-xs";
}, {
    readonly old: "--nf-spacing-s";
    readonly new: "--nf-space-s";
}, {
    readonly old: "--nf-spacing-m";
    readonly new: "--nf-space-m";
}, {
    readonly old: "--nf-spacing-l";
    readonly new: "--nf-space-l";
}, {
    readonly old: "--nf-spacing-xl";
    readonly new: "--nf-space-xl";
}, {
    readonly old: "--nf-spacing-2xl";
    readonly new: "--nf-space-2xl";
}, {
    readonly old: "--nf-spacing-3xl";
    readonly new: "--nf-space-3xl";
}, {
    readonly old: "--nf-spacing-4xl";
    readonly new: "--nf-space-4xl";
}, {
    readonly old: "--nf-spacing-component-xs";
    readonly new: "--nf-space-component-xs";
}, {
    readonly old: "--nf-spacing-component-s";
    readonly new: "--nf-space-component-s";
}, {
    readonly old: "--nf-spacing-component-m";
    readonly new: "--nf-space-component-m";
}, {
    readonly old: "--nf-spacing-component-l";
    readonly new: "--nf-space-component-l";
}, {
    readonly old: "--nf-spacing-component-xl";
    readonly new: "--nf-space-component-xl";
}, {
    readonly old: "--nf-component-control-s";
    readonly new: "--nf-size-control-s";
}, {
    readonly old: "--nf-component-control-m";
    readonly new: "--nf-size-control-m";
}, {
    readonly old: "--nf-component-control-item";
    readonly new: "--nf-size-control-item";
}, {
    readonly old: "--nf-component-indicator";
    readonly new: "--nf-size-indicator";
}, {
    readonly old: "--nf-component-drawer-width";
    readonly new: "--nf-size-drawer-width";
}, {
    readonly old: "--nf-component-hero-height";
    readonly new: "--nf-size-hero-height";
}, {
    readonly old: "--nf-component-hero-max-height";
    readonly new: "--nf-size-hero-max-height";
}, {
    readonly old: "--nf-component-footer-column-min";
    readonly new: "--nf-size-footer-column-min";
}, {
    readonly old: "--nf-component-effect-glow";
    readonly new: "--nf-size-effect-glow";
}, {
    readonly old: "--nf-component-effect-afterglow";
    readonly new: "--nf-size-effect-afterglow";
}, {
    readonly old: "--nf-component-effect-reveal";
    readonly new: "--nf-size-effect-reveal";
}, {
    readonly old: "--nf-component-effect-reveal-trail";
    readonly new: "--nf-size-effect-reveal-trail";
}, {
    readonly old: "--nf-component-header-blur";
    readonly new: "--nf-material-blur";
}, {
    readonly old: "--nf-ref-spacing-2";
    readonly new: "--nf-ref-dimension-2";
}, {
    readonly old: "--nf-ref-spacing-4";
    readonly new: "--nf-ref-dimension-4";
}, {
    readonly old: "--nf-ref-spacing-6";
    readonly new: "--nf-ref-dimension-6";
}, {
    readonly old: "--nf-ref-spacing-8";
    readonly new: "--nf-ref-dimension-8";
}, {
    readonly old: "--nf-ref-spacing-12";
    readonly new: "--nf-ref-dimension-12";
}, {
    readonly old: "--nf-ref-spacing-16";
    readonly new: "--nf-ref-dimension-16";
}, {
    readonly old: "--nf-ref-spacing-20";
    readonly new: "--nf-ref-dimension-20";
}, {
    readonly old: "--nf-ref-spacing-24";
    readonly new: "--nf-ref-dimension-24";
}, {
    readonly old: "--nf-ref-spacing-32";
    readonly new: "--nf-ref-dimension-32";
}, {
    readonly old: "--nf-ref-spacing-40";
    readonly new: "--nf-ref-dimension-40";
}, {
    readonly old: "--nf-ref-spacing-52";
    readonly new: "--nf-ref-dimension-52";
}, {
    readonly old: "--nf-ref-spacing-64";
    readonly new: "--nf-ref-dimension-64";
}, {
    readonly old: "--nf-ref-spacing-84";
    readonly new: "--nf-ref-dimension-84";
}, {
    readonly old: "--nf-ref-spacing-104";
    readonly new: "--nf-ref-dimension-104";
}, {
    readonly old: "--nf-ref-spacing-136";
    readonly new: "--nf-ref-dimension-136";
}, {
    readonly old: "--nf-ref-spacing-168";
    readonly new: "--nf-ref-dimension-168";
}, {
    readonly old: "--nf-ref-spacing-212";
    readonly new: "--nf-ref-dimension-212";
}, {
    readonly old: "--nf-ref-spacing-220";
    readonly new: "--nf-ref-dimension-220";
}, {
    readonly old: "--nf-ref-size-140";
    readonly new: "--nf-ref-dimension-140";
}, {
    readonly old: "--nf-ref-size-360";
    readonly new: "--nf-ref-dimension-360";
}, {
    readonly old: "--nf-ref-size-960";
    readonly new: "--nf-ref-dimension-960";
}, {
    readonly old: "--nf-ref-size-1200";
    readonly new: "--nf-ref-dimension-1200";
}, {
    readonly old: "--nf-ref-size-1440";
    readonly new: "--nf-ref-dimension-1440";
}, {
    readonly old: "--nf-ref-size-1600";
    readonly new: "--nf-ref-dimension-1600";
}];
export type Mode = (typeof modes)[number];
export type ThemeName = (typeof themeNames)[number];
export type ColorPalette = (typeof colorPalettes)[number]['name'];
export type ColorTone = (typeof colorTones)[number];
export type ColorRole = keyof typeof tokens.color;
export type TypescaleRole = keyof typeof tokens.typescale;
export type ElevationLevel = keyof typeof tokens.elevation;
export type MotionName = keyof typeof tokens.motion;
