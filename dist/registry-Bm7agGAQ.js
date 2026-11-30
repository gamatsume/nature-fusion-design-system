// src/tokens/tokens.ts
var e = {
	sp: "0px",
	tablet: "768px",
	pc: "1024px",
	wide: "1280px"
}, t = ["light", "dark"], n = [
	"base",
	"moss",
	"ocean"
], r = {
	base: ["light", "dark"],
	moss: ["light", "dark"],
	ocean: ["dark"]
}, i = [
	{
		name: "350",
		hue: 350
	},
	{
		name: "330",
		hue: 330
	},
	{
		name: "300",
		hue: 300.6
	},
	{
		name: "270",
		hue: 270
	},
	{
		name: "250",
		hue: 250
	},
	{
		name: "235",
		hue: 235
	},
	{
		name: "220",
		hue: 220
	},
	{
		name: "190",
		hue: 190
	},
	{
		name: "160",
		hue: 160
	},
	{
		name: "130",
		hue: 130
	},
	{
		name: "100",
		hue: 100
	},
	{
		name: "70",
		hue: 70
	},
	{
		name: "40",
		hue: 40
	},
	{
		name: "10",
		hue: 10
	},
	{
		name: "gray",
		hue: null
	}
], a = [
	98,
	95,
	85,
	75,
	65,
	55,
	45,
	35,
	25,
	15,
	5
], o = {
	color: {
		10: {
			5: "#2B000C",
			15: "#52001E",
			25: "#6E1D34",
			35: "#893749",
			45: "#A55061",
			55: "#C16A7A",
			65: "#DF8493",
			75: "#FB9EAD",
			85: "#FFC7CE",
			95: "#FFECEE",
			98: "#FEF7F7"
		},
		40: {
			5: "#2E0002",
			15: "#4E0D05",
			25: "#69241C",
			35: "#853E31",
			45: "#A0554A",
			55: "#BD6F60",
			65: "#D9877A",
			75: "#F7A392",
			85: "#FFC8BD",
			95: "#FFEDEA",
			98: "#FFF9F6"
		},
		70: {
			5: "#220A00",
			15: "#3A2000",
			25: "#53351B",
			35: "#6B4B2F",
			45: "#856346",
			55: "#A37D5E",
			65: "#BD9776",
			75: "#DCB192",
			85: "#F7CCAB",
			95: "#FFEDDF",
			98: "#FFF9F4"
		},
		100: {
			5: "#121100",
			15: "#292601",
			25: "#3E3D19",
			35: "#57542E",
			45: "#716C44",
			55: "#8A855E",
			65: "#A49F78",
			75: "#C0B990",
			85: "#DCD5AC",
			95: "#F8F2C6",
			98: "#FFFADA"
		},
		130: {
			5: "#021501",
			15: "#0E2C00",
			25: "#234318",
			35: "#3A5A2F",
			45: "#537346",
			55: "#6B8E5D",
			65: "#84A777",
			75: "#9FC390",
			85: "#B9DFAC",
			95: "#D5FBC8",
			98: "#EBFFE1"
		},
		160: {
			5: "#00160A",
			15: "#002C1B",
			25: "#184430",
			35: "#315B46",
			45: "#47745E",
			55: "#638D78",
			65: "#7BA791",
			75: "#97C4AB",
			85: "#B0DFC6",
			95: "#CCFBE2",
			98: "#E6FFF0"
		},
		190: {
			5: "#001414",
			15: "#022B28",
			25: "#1A4140",
			35: "#325957",
			45: "#4A716F",
			55: "#628C89",
			65: "#7CA5A3",
			75: "#97C0BB",
			85: "#B1DDD9",
			95: "#CDF9F5",
			98: "#E1FFFC"
		},
		220: {
			5: "#00131A",
			15: "#002A32",
			25: "#1C4149",
			35: "#335860",
			45: "#4D7079",
			55: "#658A92",
			65: "#7DA4AE",
			75: "#99BEC9",
			85: "#B4DBE5",
			95: "#D7F8FF",
			98: "#EDFDFE"
		},
		235: {
			5: "#011319",
			15: "#022A36",
			25: "#19404E",
			35: "#345765",
			45: "#4C707E",
			55: "#668998",
			65: "#7EA3B4",
			75: "#99BECF",
			85: "#B3DAEC",
			95: "#DEF4FF",
			98: "#F3FBFE"
		},
		250: {
			5: "#011321",
			15: "#01293C",
			25: "#1C3F53",
			35: "#365769",
			45: "#4D6E83",
			55: "#69889D",
			65: "#81A2B9",
			75: "#9CBDD4",
			85: "#B6D9F2",
			95: "#E3F4FE",
			98: "#F4FAFF"
		},
		270: {
			5: "#001126",
			15: "#002645",
			25: "#1E3D5E",
			35: "#3A5477",
			45: "#526C91",
			55: "#6B85AA",
			65: "#869FC6",
			75: "#A0BAE3",
			85: "#BCD6FD",
			95: "#E8F1FF",
			98: "#F8F9FF"
		},
		300: {
			5: "#06093E",
			15: "#211E55",
			25: "#3A326E",
			35: "#524A88",
			45: "#6C62A3",
			55: "#887BBC",
			65: "#A297DA",
			75: "#BDB0F4",
			85: "#DBCEFF",
			95: "#F3EDFF",
			98: "#F9F8FF"
		},
		330: {
			5: "#280024",
			15: "#440C41",
			25: "#5E265B",
			35: "#783E71",
			45: "#93568B",
			55: "#AD70A6",
			65: "#C98AC1",
			75: "#E6A4DC",
			85: "#FEC2F6",
			95: "#FFEBFD",
			98: "#FFF7FE"
		},
		350: {
			5: "#2A0017",
			15: "#50002F",
			25: "#691E45",
			35: "#84375F",
			45: "#9F5076",
			55: "#BC6A91",
			65: "#DA84AA",
			75: "#F6A0C6",
			85: "#FFC4DD",
			95: "#FFEBF4",
			98: "#FFF8FC"
		},
		gray: {
			5: "#151011",
			15: "#262626",
			25: "#3B3B3B",
			35: "#525152",
			45: "#6A6A6A",
			55: "#848484",
			65: "#9E9E9E",
			75: "#B9B9B9",
			85: "#D4D4D4",
			95: "#F1F1F1",
			98: "#F9F9F9"
		},
		white: "#FFFFFF",
		black: "#000000",
		"moss-gray": {
			5: "#141614",
			15: "#232724",
			20: "#2D312E",
			25: "#383C39",
			35: "#4F5350"
		}
	},
	duration: {
		0: "0ms",
		100: "100ms",
		150: "150ms",
		200: "200ms",
		250: "250ms",
		300: "300ms",
		400: "400ms",
		500: "500ms",
		600: "600ms",
		800: "800ms"
	},
	easing: {
		linear: "cubic-bezier(0, 0, 1, 1)",
		in: "cubic-bezier(0.4, 0, 1, 1)",
		out: "cubic-bezier(0.2, 0, 0, 1)",
		"in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
		"out-gentle": "cubic-bezier(0.05, 0.7, 0.1, 1)",
		"out-buoyant": "cubic-bezier(0.3, 1.6, 0.5, 1)",
		"in-out-gentle": "cubic-bezier(0.45, 0, 0.25, 1)"
	},
	"font-family": {
		latin: ["Montserrat"],
		ja: ["Noto Sans JP"]
	},
	"font-size": {
		12: "12px",
		13: "13px",
		14: "14px",
		16: "16px",
		21: "21px",
		24: "24px",
		32: "32px",
		64: "64px",
		96: "96px",
		192: "192px"
	},
	"font-weight": {
		400: 400,
		500: 500,
		600: 600,
		700: 700
	},
	"letter-spacing": {
		0: "0em",
		4: "0.04em",
		12: "0.12em",
		20: "0.2em",
		"minus-2": "-0.02em"
	},
	"line-height": {
		120: 1.2,
		130: 1.3,
		140: 1.4,
		150: 1.5,
		160: 1.6,
		170: 1.7
	},
	radius: {
		0: "0px",
		4: "4px",
		6: "6px",
		8: "8px",
		12: "12px",
		16: "16px",
		9999: "9999px"
	},
	size: {
		140: "140px",
		360: "360px",
		960: "960px",
		1200: "1200px",
		1440: "1440px",
		1600: "1600px"
	},
	spacing: {
		2: "2px",
		4: "4px",
		6: "6px",
		8: "8px",
		12: "12px",
		16: "16px",
		20: "20px",
		24: "24px",
		32: "32px",
		40: "40px",
		52: "52px",
		64: "64px",
		84: "84px",
		104: "104px",
		136: "136px",
		168: "168px",
		212: "212px",
		220: "220px"
	}
}, s = {
	color: {
		primary: {
			fill: {
				light: "#211E55",
				dark: "#DBCEFF"
			},
			"on-fill": {
				light: "#F9F8FF",
				dark: "#211E55"
			}
		},
		"primary-container": {
			fill: {
				light: "#F3EDFF",
				dark: "#3A326E"
			},
			"on-fill": {
				light: "#211E55",
				dark: "#F3EDFF"
			}
		},
		secondary: {
			fill: {
				light: "#3A5477",
				dark: "#BCD6FD"
			},
			"on-fill": {
				light: "#F8F9FF",
				dark: "#002645"
			}
		},
		"secondary-container": {
			fill: {
				light: "#E8F1FF",
				dark: "#1E3D5E"
			},
			"on-fill": {
				light: "#002645",
				dark: "#E8F1FF"
			}
		},
		tertiary: {
			fill: {
				light: "#3A5A2F",
				dark: "#B9DFAC"
			},
			"on-fill": {
				light: "#EBFFE1",
				dark: "#0E2C00"
			}
		},
		"tertiary-container": {
			fill: {
				light: "#D5FBC8",
				dark: "#234318"
			},
			"on-fill": {
				light: "#0E2C00",
				dark: "#D5FBC8"
			}
		},
		error: {
			fill: {
				light: "#893749",
				dark: "#FFC7CE"
			},
			"on-fill": {
				light: "#FEF7F7",
				dark: "#52001E"
			}
		},
		"error-container": {
			fill: {
				light: "#FFECEE",
				dark: "#6E1D34"
			},
			"on-fill": {
				light: "#52001E",
				dark: "#FFECEE"
			}
		},
		success: {
			fill: {
				light: "#315B46",
				dark: "#B0DFC6"
			},
			"on-fill": {
				light: "#E6FFF0",
				dark: "#002C1B"
			}
		},
		"success-container": {
			fill: {
				light: "#CCFBE2",
				dark: "#184430"
			},
			"on-fill": {
				light: "#002C1B",
				dark: "#CCFBE2"
			}
		},
		warning: {
			fill: {
				light: "#6B4B2F",
				dark: "#F7CCAB"
			},
			"on-fill": {
				light: "#FFF9F4",
				dark: "#3A2000"
			}
		},
		"warning-container": {
			fill: {
				light: "#FFEDDF",
				dark: "#53351B"
			},
			"on-fill": {
				light: "#3A2000",
				dark: "#FFEDDF"
			}
		},
		data: {
			fill: {
				light: "#524A88",
				dark: "#A297DA"
			},
			"on-fill": {
				light: "#F9F8FF",
				dark: "#06093E"
			}
		},
		surface: {
			fill: {
				light: "#FFFFFF",
				dark: "#151011"
			},
			"on-fill": {
				light: "#262626",
				dark: "#F1F1F1"
			}
		},
		"surface-container-low": {
			fill: {
				light: "#F9F9F9",
				dark: "#262626"
			},
			"on-fill": {
				light: "#262626",
				dark: "#F1F1F1"
			}
		},
		"surface-container": {
			fill: {
				light: "#F1F1F1",
				dark: "#3B3B3B"
			},
			"on-fill": {
				light: "#262626",
				dark: "#F1F1F1"
			}
		},
		"surface-container-high": {
			fill: {
				light: "#D4D4D4",
				dark: "#525152"
			},
			"on-fill": {
				light: "#262626",
				dark: "#F9F9F9"
			}
		},
		"surface-overlay": {
			fill: {
				light: "#FFFFFF",
				dark: "#3B3B3B"
			},
			"on-fill": {
				light: "#262626",
				dark: "#F1F1F1"
			}
		},
		"inverse-surface": {
			fill: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			"on-fill": {
				light: "#F1F1F1",
				dark: "#262626"
			}
		},
		"on-surface-variant": {
			light: "#525152",
			dark: "#B9B9B9"
		},
		outline: {
			light: "#848484",
			dark: "#9E9E9E"
		},
		"outline-variant": {
			light: "#D4D4D4",
			dark: "#525152"
		},
		"table-stripe": {
			light: "#F9F9F9",
			dark: "#262626"
		},
		"inverse-primary": {
			light: "#DBCEFF",
			dark: "#211E55"
		},
		"link-visited": {
			light: "#3A5477",
			dark: "#A0BAE3"
		},
		scrim: "#000000",
		"effect-blossom": {
			light: "#DA84AA",
			dark: "#FFC4DD"
		},
		"effect-ember": {
			light: "#D9877A",
			dark: "#F7A392"
		},
		"effect-sunlight": "#F7CCAB",
		"focus-ring": {
			light: "#211E55",
			dark: "#DBCEFF"
		}
	},
	component: {
		indicator: "3px",
		"control-s": "36px",
		"control-m": "48px",
		"control-item": "44px",
		"drawer-width": "360px",
		"hero-height": "88vh",
		"hero-max-height": "960px",
		"header-blur": "12px",
		"footer-column-min": "140px",
		"effect-glow": "280px",
		"effect-afterglow": "200px",
		"effect-reveal": "170px",
		"effect-reveal-trail": "120px"
	},
	elevation: {
		level0: "0 0px 0px rgb(0 0 0 / 0)",
		level1: {
			light: "0 4px 16px rgb(0 0 0 / 0.14)",
			dark: "0 4px 16px rgb(0 0 0 / 0.4)"
		},
		level2: {
			light: "0 10px 40px rgb(0 0 0 / 0.182)",
			dark: "0 10px 40px rgb(0 0 0 / 0.52)"
		}
	},
	"font-family": { base: [
		"Montserrat",
		"Noto Sans JP",
		"sans-serif"
	] },
	"font-weight": {
		regular: 400,
		medium: 500,
		semibold: 600,
		bold: 700
	},
	grid: {
		columns: {
			sp: 4,
			tablet: 8,
			pc: 12,
			wide: 12
		},
		gutter: {
			sp: "16px",
			tablet: "24px",
			pc: "24px",
			wide: "24px"
		},
		margin: {
			sp: "20px",
			tablet: "32px",
			pc: "40px",
			wide: "40px"
		},
		"max-width": "1200px"
	},
	"letter-spacing": {
		tight: "-0.02em",
		normal: "0em",
		wide: "0.04em",
		wider: "0.12em",
		widest: "0.2em"
	},
	light: {
		angle: "27deg",
		intensity: {
			light: .35,
			dark: 1
		},
		softness: 1
	},
	motion: {
		shimmer: {
			duration: "150ms",
			easing: "cubic-bezier(0.2, 0, 0, 1)",
			distance: "0px",
			from: "0 0px 0px rgb(0 0 0 / 0)",
			to: "0 0px 0px rgb(0 0 0 / 0)"
		},
		surface: {
			duration: "200ms",
			easing: "cubic-bezier(0.2, 0, 0, 1)",
			distance: "4px",
			from: "0 0px 0px rgb(0 0 0 / 0)",
			to: {
				light: "0 4px 16px rgb(0 0 0 / 0.14)",
				dark: "0 4px 16px rgb(0 0 0 / 0.4)"
			}
		},
		swell: {
			duration: "250ms",
			easing: "cubic-bezier(0.2, 0, 0, 1)",
			distance: "16px",
			from: "0 0px 0px rgb(0 0 0 / 0)",
			to: {
				light: "0 10px 40px rgb(0 0 0 / 0.182)",
				dark: "0 10px 40px rgb(0 0 0 / 0.52)"
			}
		},
		settle: {
			duration: "150ms",
			easing: "cubic-bezier(0.4, 0, 1, 1)",
			distance: "4px",
			from: {
				light: "0 4px 16px rgb(0 0 0 / 0.14)",
				dark: "0 4px 16px rgb(0 0 0 / 0.4)"
			},
			to: "0 0px 0px rgb(0 0 0 / 0)"
		},
		current: {
			duration: "200ms",
			easing: "cubic-bezier(0.4, 0, 0.2, 1)",
			distance: "0px",
			from: "0 0px 0px rgb(0 0 0 / 0)",
			to: "0 0px 0px rgb(0 0 0 / 0)"
		}
	},
	opacity: { scrim: {
		light: "40%",
		dark: "64%"
	} },
	shape: {
		"corner-none": "0px",
		"corner-xs": "4px",
		"corner-s": "8px",
		"corner-m": "12px",
		"corner-l": "16px",
		"corner-full": "9999px",
		card: "12px",
		control: "8px",
		button: "9999px",
		inner: "4px"
	},
	spacing: {
		"4xs": "4px",
		"3xs": "8px",
		"2xs": {
			sp: "12px",
			tablet: "16px",
			pc: "16px",
			wide: "16px"
		},
		xs: {
			sp: "20px",
			tablet: "24px",
			pc: "24px",
			wide: "24px"
		},
		s: {
			sp: "32px",
			tablet: "32px",
			pc: "40px",
			wide: "40px"
		},
		m: {
			sp: "52px",
			tablet: "52px",
			pc: "64px",
			wide: "64px"
		},
		l: {
			sp: "64px",
			tablet: "84px",
			pc: "84px",
			wide: "84px"
		},
		xl: {
			sp: "84px",
			tablet: "104px",
			pc: "104px",
			wide: "104px"
		},
		"2xl": {
			sp: "104px",
			tablet: "136px",
			pc: "136px",
			wide: "136px"
		},
		"3xl": {
			sp: "136px",
			tablet: "168px",
			pc: "168px",
			wide: "168px"
		},
		"4xl": {
			sp: "212px",
			tablet: "212px",
			pc: "220px",
			wide: "220px"
		},
		component: {
			xs: "4px",
			s: "8px",
			m: "12px",
			l: "16px",
			xl: "24px"
		}
	},
	typescale: {
		"display-lg": {
			size: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			},
			"line-height": 1.2,
			weight: 700
		},
		"display-md": {
			size: {
				sp: "32px",
				tablet: "64px",
				pc: "96px",
				wide: "96px"
			},
			"line-height": 1.2,
			weight: 700
		},
		"display-sm": {
			size: {
				sp: "32px",
				tablet: "32px",
				pc: "64px",
				wide: "64px"
			},
			"line-height": 1.2,
			weight: 700
		},
		headline: {
			size: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			},
			"line-height": 1.4,
			weight: 700
		},
		"title-lg": {
			size: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			"line-height": 1.5,
			weight: 700
		},
		"title-md": {
			size: "21px",
			"line-height": 1.5,
			weight: 700
		},
		"body-lg": {
			size: "21px",
			"line-height": 1.7,
			weight: 400
		},
		"body-md": {
			size: "16px",
			"line-height": 1.7,
			weight: 400
		},
		"body-sm": {
			size: "14px",
			"line-height": 1.7,
			weight: 400
		},
		"label-lg": {
			size: "16px",
			"line-height": 1.4,
			weight: 500
		},
		"label-md": {
			size: "14px",
			"line-height": 1.4,
			weight: 500
		},
		"label-sm": {
			size: "12px",
			"line-height": 1.4,
			weight: 500
		}
	}
}, c = {
	base: {},
	moss: {
		color: {
			primary: {
				fill: {
					light: "#3A5A2F",
					dark: "#9FC390"
				},
				"on-fill": {
					light: "#EBFFE1",
					dark: "#0E2C00"
				}
			},
			"primary-container": {
				fill: {
					light: "#D5FBC8",
					dark: "#234318"
				},
				"on-fill": {
					light: "#0E2C00",
					dark: "#D5FBC8"
				}
			},
			secondary: {
				fill: {
					light: "#525152",
					dark: "#B9B9B9"
				},
				"on-fill": {
					light: "#F9F9F9",
					dark: "#262626"
				}
			},
			"secondary-container": {
				fill: {
					light: "#F1F1F1",
					dark: "#383C39"
				},
				"on-fill": {
					light: "#262626",
					dark: "#F1F1F1"
				}
			},
			tertiary: {
				fill: {
					light: "#3B3B3B",
					dark: "#D4D4D4"
				},
				"on-fill": {
					light: "#F9F9F9",
					dark: "#262626"
				}
			},
			"tertiary-container": {
				fill: {
					light: "#D4D4D4",
					dark: "#4F5350"
				},
				"on-fill": {
					light: "#262626",
					dark: "#F9F9F9"
				}
			},
			success: {
				fill: {
					light: "#3A5A2F",
					dark: "#9FC390"
				},
				"on-fill": {
					light: "#EBFFE1",
					dark: "#0E2C00"
				}
			},
			"success-container": {
				fill: {
					light: "#D5FBC8",
					dark: "#234318"
				},
				"on-fill": {
					light: "#0E2C00",
					dark: "#D5FBC8"
				}
			},
			warning: {
				fill: {
					light: "#57542E",
					dark: "#DCD5AC"
				},
				"on-fill": {
					light: "#FFFADA",
					dark: "#292601"
				}
			},
			"warning-container": {
				fill: {
					light: "#F8F2C6",
					dark: "#3E3D19"
				},
				"on-fill": {
					light: "#292601",
					dark: "#F8F2C6"
				}
			},
			data: {
				fill: {
					light: "#537346",
					dark: "#84A777"
				},
				"on-fill": {
					light: "#EBFFE1",
					dark: "#021501"
				}
			},
			surface: { fill: {
				light: "#FFFFFF",
				dark: "#232724"
			} },
			"surface-container-low": { fill: {
				light: "#F9F9F9",
				dark: "#141614"
			} },
			"surface-container": { fill: {
				light: "#F1F1F1",
				dark: "#383C39"
			} },
			"surface-container-high": { fill: {
				light: "#D4D4D4",
				dark: "#4F5350"
			} },
			"surface-overlay": { fill: {
				light: "#FFFFFF",
				dark: "#383C39"
			} },
			"inverse-surface": { "on-fill": {
				light: "#F1F1F1",
				dark: "#232724"
			} },
			"on-surface-variant": {
				light: "#6A6A6A",
				dark: "#B9B9B9"
			},
			"outline-variant": {
				light: "#D4D4D4",
				dark: "#383C39"
			},
			"table-stripe": {
				light: "#F9F9F9",
				dark: "#2D312E"
			},
			"inverse-primary": {
				light: "#B9DFAC",
				dark: "#3A5A2F"
			},
			"link-visited": {
				light: "#234318",
				dark: "#B9DFAC"
			},
			"focus-ring": {
				light: "#3A5A2F",
				dark: "#9FC390"
			}
		},
		component: {
			"control-s": "28px",
			"control-m": "32px",
			"control-item": "32px"
		},
		elevation: {
			level1: {
				light: "0 2px 8px rgb(0 0 0 / 0.09)",
				dark: "0 2px 8px rgb(0 0 0 / 0.288)"
			},
			level2: {
				light: "0 8px 32px rgb(0 0 0 / 0.12)",
				dark: "0 8px 32px rgb(0 0 0 / 0.384)"
			}
		},
		grid: {
			columns: {
				sp: 1,
				tablet: 2,
				pc: 3,
				wide: 6
			},
			gutter: {
				sp: "8px",
				tablet: "12px",
				pc: "12px",
				wide: "12px"
			},
			margin: {
				sp: "12px",
				tablet: "16px",
				pc: "24px",
				wide: "24px"
			},
			"max-width": "1600px"
		},
		light: { intensity: {
			light: .25,
			dark: .8
		} },
		motion: {
			shimmer: { duration: "100ms" },
			surface: {
				duration: "150ms",
				distance: "2px",
				to: {
					light: "0 2px 8px rgb(0 0 0 / 0.09)",
					dark: "0 2px 8px rgb(0 0 0 / 0.288)"
				}
			},
			swell: {
				duration: "200ms",
				distance: "8px",
				to: {
					light: "0 8px 32px rgb(0 0 0 / 0.12)",
					dark: "0 8px 32px rgb(0 0 0 / 0.384)"
				}
			},
			settle: {
				duration: "100ms",
				distance: "2px",
				from: {
					light: "0 2px 8px rgb(0 0 0 / 0.09)",
					dark: "0 2px 8px rgb(0 0 0 / 0.288)"
				}
			},
			current: { duration: "150ms" }
		},
		shape: {
			"corner-s": "4px",
			"corner-m": "6px",
			"corner-l": "8px",
			card: "8px",
			control: "6px",
			button: "6px"
		},
		spacing: {
			"4xs": "2px",
			"3xs": "4px",
			"2xs": "8px",
			xs: "12px",
			s: "16px",
			m: "24px",
			l: "32px",
			xl: "40px",
			"2xl": "52px",
			"3xl": "64px",
			"4xl": "84px",
			component: {
				s: "6px",
				m: "8px",
				l: "12px",
				xl: "16px"
			}
		},
		typescale: {
			"display-lg": { size: "32px" },
			"display-md": {
				size: "24px",
				"line-height": 1.3
			},
			"display-sm": {
				size: "24px",
				"line-height": 1.3
			},
			headline: {
				size: "24px",
				"line-height": 1.3,
				weight: 600
			},
			"title-lg": {
				size: "16px",
				"line-height": 1.4
			},
			"title-md": {
				size: "16px",
				"line-height": 1.4,
				weight: 600
			},
			"body-lg": {
				size: "16px",
				"line-height": 1.6
			},
			"body-md": {
				size: "14px",
				"line-height": 1.6
			},
			"body-sm": {
				size: "12px",
				"line-height": 1.5
			},
			"label-lg": { size: "14px" },
			"label-md": { size: "13px" },
			"label-sm": { "line-height": 1.3 }
		}
	},
	ocean: {
		color: {
			primary: {
				fill: "#B3DAEC",
				"on-fill": "#022A36"
			},
			"primary-container": {
				fill: "#19404E",
				"on-fill": "#DEF4FF"
			},
			secondary: {
				fill: "#9CBDD4",
				"on-fill": "#01293C"
			},
			"secondary-container": {
				fill: "#365769",
				"on-fill": "#F4FAFF"
			},
			tertiary: {
				fill: "#B1DDD9",
				"on-fill": "#022B28"
			},
			"tertiary-container": {
				fill: "#1A4140",
				"on-fill": "#CDF9F5"
			},
			data: {
				fill: "#7EA3B4",
				"on-fill": "#011319"
			},
			surface: {
				fill: "#011321",
				"on-fill": "#E3F4FE"
			},
			"surface-container-low": {
				fill: "#01293C",
				"on-fill": "#E3F4FE"
			},
			"surface-container": {
				fill: "#1C3F53",
				"on-fill": "#E3F4FE"
			},
			"surface-container-high": {
				fill: "#365769",
				"on-fill": "#F4FAFF"
			},
			"surface-overlay": {
				fill: "#1C3F53",
				"on-fill": "#E3F4FE"
			},
			"inverse-surface": {
				fill: "#E3F4FE",
				"on-fill": "#01293C"
			},
			"on-surface-variant": "#9CBDD4",
			outline: "#81A2B9",
			"outline-variant": "#365769",
			"table-stripe": "#01293C",
			"inverse-primary": "#345765",
			"effect-blossom": "#FEC2F6",
			"effect-sunlight": "#FFEDDF",
			"focus-ring": "#B3DAEC"
		},
		elevation: {
			level1: "0 1px 24px rgb(0 0 0 / 0.28)",
			level2: "0 3px 60px rgb(0 0 0 / 0.364)"
		},
		grid: {
			gutter: {
				sp: "16px",
				tablet: "32px",
				pc: "40px",
				wide: "40px"
			},
			margin: {
				sp: "24px",
				tablet: "52px",
				pc: "84px",
				wide: "84px"
			},
			"max-width": "1440px"
		},
		light: {
			angle: "8deg",
			intensity: .7,
			softness: 1.5
		},
		motion: {
			shimmer: { duration: "200ms" },
			surface: {
				duration: "400ms",
				easing: "cubic-bezier(0.3, 1.6, 0.5, 1)",
				distance: "8px",
				to: "0 1px 24px rgb(0 0 0 / 0.28)"
			},
			swell: {
				duration: "600ms",
				easing: "cubic-bezier(0.05, 0.7, 0.1, 1)",
				distance: "24px",
				to: "0 3px 60px rgb(0 0 0 / 0.364)"
			},
			settle: {
				duration: "300ms",
				easing: "cubic-bezier(0.45, 0, 0.25, 1)",
				distance: "8px",
				from: "0 1px 24px rgb(0 0 0 / 0.28)"
			},
			current: {
				duration: "400ms",
				easing: "cubic-bezier(0.45, 0, 0.25, 1)"
			}
		}
	}
}, l = {
	color: {
		primary: {
			fill: "var(--nf-color-primary-fill)",
			"on-fill": "var(--nf-color-primary-on-fill)"
		},
		"primary-container": {
			fill: "var(--nf-color-primary-container-fill)",
			"on-fill": "var(--nf-color-primary-container-on-fill)"
		},
		secondary: {
			fill: "var(--nf-color-secondary-fill)",
			"on-fill": "var(--nf-color-secondary-on-fill)"
		},
		"secondary-container": {
			fill: "var(--nf-color-secondary-container-fill)",
			"on-fill": "var(--nf-color-secondary-container-on-fill)"
		},
		tertiary: {
			fill: "var(--nf-color-tertiary-fill)",
			"on-fill": "var(--nf-color-tertiary-on-fill)"
		},
		"tertiary-container": {
			fill: "var(--nf-color-tertiary-container-fill)",
			"on-fill": "var(--nf-color-tertiary-container-on-fill)"
		},
		error: {
			fill: "var(--nf-color-error-fill)",
			"on-fill": "var(--nf-color-error-on-fill)"
		},
		"error-container": {
			fill: "var(--nf-color-error-container-fill)",
			"on-fill": "var(--nf-color-error-container-on-fill)"
		},
		success: {
			fill: "var(--nf-color-success-fill)",
			"on-fill": "var(--nf-color-success-on-fill)"
		},
		"success-container": {
			fill: "var(--nf-color-success-container-fill)",
			"on-fill": "var(--nf-color-success-container-on-fill)"
		},
		warning: {
			fill: "var(--nf-color-warning-fill)",
			"on-fill": "var(--nf-color-warning-on-fill)"
		},
		"warning-container": {
			fill: "var(--nf-color-warning-container-fill)",
			"on-fill": "var(--nf-color-warning-container-on-fill)"
		},
		data: {
			fill: "var(--nf-color-data-fill)",
			"on-fill": "var(--nf-color-data-on-fill)"
		},
		surface: {
			fill: "var(--nf-color-surface-fill)",
			"on-fill": "var(--nf-color-surface-on-fill)"
		},
		"surface-container-low": {
			fill: "var(--nf-color-surface-container-low-fill)",
			"on-fill": "var(--nf-color-surface-container-low-on-fill)"
		},
		"surface-container": {
			fill: "var(--nf-color-surface-container-fill)",
			"on-fill": "var(--nf-color-surface-container-on-fill)"
		},
		"surface-container-high": {
			fill: "var(--nf-color-surface-container-high-fill)",
			"on-fill": "var(--nf-color-surface-container-high-on-fill)"
		},
		"surface-overlay": {
			fill: "var(--nf-color-surface-overlay-fill)",
			"on-fill": "var(--nf-color-surface-overlay-on-fill)"
		},
		"inverse-surface": {
			fill: "var(--nf-color-inverse-surface-fill)",
			"on-fill": "var(--nf-color-inverse-surface-on-fill)"
		},
		"on-surface-variant": "var(--nf-color-on-surface-variant)",
		outline: "var(--nf-color-outline)",
		"outline-variant": "var(--nf-color-outline-variant)",
		"table-stripe": "var(--nf-color-table-stripe)",
		"inverse-primary": "var(--nf-color-inverse-primary)",
		"link-visited": "var(--nf-color-link-visited)",
		scrim: "var(--nf-color-scrim)",
		"effect-blossom": "var(--nf-color-effect-blossom)",
		"effect-ember": "var(--nf-color-effect-ember)",
		"effect-sunlight": "var(--nf-color-effect-sunlight)",
		"focus-ring": "var(--nf-color-focus-ring)"
	},
	component: {
		indicator: "var(--nf-component-indicator)",
		"control-s": "var(--nf-component-control-s)",
		"control-m": "var(--nf-component-control-m)",
		"control-item": "var(--nf-component-control-item)",
		"drawer-width": "var(--nf-component-drawer-width)",
		"hero-height": "var(--nf-component-hero-height)",
		"hero-max-height": "var(--nf-component-hero-max-height)",
		"header-blur": "var(--nf-component-header-blur)",
		"footer-column-min": "var(--nf-component-footer-column-min)",
		"effect-glow": "var(--nf-component-effect-glow)",
		"effect-afterglow": "var(--nf-component-effect-afterglow)",
		"effect-reveal": "var(--nf-component-effect-reveal)",
		"effect-reveal-trail": "var(--nf-component-effect-reveal-trail)"
	},
	elevation: {
		level0: "var(--nf-elevation-level0)",
		level1: "var(--nf-elevation-level1)",
		level2: "var(--nf-elevation-level2)"
	},
	"font-family": { base: "var(--nf-font-family-base)" },
	"font-weight": {
		regular: "var(--nf-font-weight-regular)",
		medium: "var(--nf-font-weight-medium)",
		semibold: "var(--nf-font-weight-semibold)",
		bold: "var(--nf-font-weight-bold)"
	},
	grid: {
		columns: "var(--nf-grid-columns)",
		gutter: "var(--nf-grid-gutter)",
		margin: "var(--nf-grid-margin)",
		"max-width": "var(--nf-grid-max-width)"
	},
	"letter-spacing": {
		tight: "var(--nf-letter-spacing-tight)",
		normal: "var(--nf-letter-spacing-normal)",
		wide: "var(--nf-letter-spacing-wide)",
		wider: "var(--nf-letter-spacing-wider)",
		widest: "var(--nf-letter-spacing-widest)"
	},
	light: {
		angle: "var(--nf-light-angle)",
		intensity: "var(--nf-light-intensity)",
		softness: "var(--nf-light-softness)"
	},
	motion: {
		shimmer: {
			duration: "var(--nf-motion-shimmer-duration)",
			easing: "var(--nf-motion-shimmer-easing)",
			distance: "var(--nf-motion-shimmer-distance)",
			from: "var(--nf-motion-shimmer-from)",
			to: "var(--nf-motion-shimmer-to)"
		},
		surface: {
			duration: "var(--nf-motion-surface-duration)",
			easing: "var(--nf-motion-surface-easing)",
			distance: "var(--nf-motion-surface-distance)",
			from: "var(--nf-motion-surface-from)",
			to: "var(--nf-motion-surface-to)"
		},
		swell: {
			duration: "var(--nf-motion-swell-duration)",
			easing: "var(--nf-motion-swell-easing)",
			distance: "var(--nf-motion-swell-distance)",
			from: "var(--nf-motion-swell-from)",
			to: "var(--nf-motion-swell-to)"
		},
		settle: {
			duration: "var(--nf-motion-settle-duration)",
			easing: "var(--nf-motion-settle-easing)",
			distance: "var(--nf-motion-settle-distance)",
			from: "var(--nf-motion-settle-from)",
			to: "var(--nf-motion-settle-to)"
		},
		current: {
			duration: "var(--nf-motion-current-duration)",
			easing: "var(--nf-motion-current-easing)",
			distance: "var(--nf-motion-current-distance)",
			from: "var(--nf-motion-current-from)",
			to: "var(--nf-motion-current-to)"
		}
	},
	opacity: { scrim: "var(--nf-opacity-scrim)" },
	shape: {
		"corner-none": "var(--nf-shape-corner-none)",
		"corner-xs": "var(--nf-shape-corner-xs)",
		"corner-s": "var(--nf-shape-corner-s)",
		"corner-m": "var(--nf-shape-corner-m)",
		"corner-l": "var(--nf-shape-corner-l)",
		"corner-full": "var(--nf-shape-corner-full)",
		card: "var(--nf-shape-card)",
		control: "var(--nf-shape-control)",
		button: "var(--nf-shape-button)",
		inner: "var(--nf-shape-inner)"
	},
	spacing: {
		"4xs": "var(--nf-spacing-4xs)",
		"3xs": "var(--nf-spacing-3xs)",
		"2xs": "var(--nf-spacing-2xs)",
		xs: "var(--nf-spacing-xs)",
		s: "var(--nf-spacing-s)",
		m: "var(--nf-spacing-m)",
		l: "var(--nf-spacing-l)",
		xl: "var(--nf-spacing-xl)",
		"2xl": "var(--nf-spacing-2xl)",
		"3xl": "var(--nf-spacing-3xl)",
		"4xl": "var(--nf-spacing-4xl)",
		component: {
			xs: "var(--nf-spacing-component-xs)",
			s: "var(--nf-spacing-component-s)",
			m: "var(--nf-spacing-component-m)",
			l: "var(--nf-spacing-component-l)",
			xl: "var(--nf-spacing-component-xl)"
		}
	},
	typescale: {
		"display-lg": {
			size: "var(--nf-typescale-display-lg-size)",
			"line-height": "var(--nf-typescale-display-lg-line-height)",
			weight: "var(--nf-typescale-display-lg-weight)"
		},
		"display-md": {
			size: "var(--nf-typescale-display-md-size)",
			"line-height": "var(--nf-typescale-display-md-line-height)",
			weight: "var(--nf-typescale-display-md-weight)"
		},
		"display-sm": {
			size: "var(--nf-typescale-display-sm-size)",
			"line-height": "var(--nf-typescale-display-sm-line-height)",
			weight: "var(--nf-typescale-display-sm-weight)"
		},
		headline: {
			size: "var(--nf-typescale-headline-size)",
			"line-height": "var(--nf-typescale-headline-line-height)",
			weight: "var(--nf-typescale-headline-weight)"
		},
		"title-lg": {
			size: "var(--nf-typescale-title-lg-size)",
			"line-height": "var(--nf-typescale-title-lg-line-height)",
			weight: "var(--nf-typescale-title-lg-weight)"
		},
		"title-md": {
			size: "var(--nf-typescale-title-md-size)",
			"line-height": "var(--nf-typescale-title-md-line-height)",
			weight: "var(--nf-typescale-title-md-weight)"
		},
		"body-lg": {
			size: "var(--nf-typescale-body-lg-size)",
			"line-height": "var(--nf-typescale-body-lg-line-height)",
			weight: "var(--nf-typescale-body-lg-weight)"
		},
		"body-md": {
			size: "var(--nf-typescale-body-md-size)",
			"line-height": "var(--nf-typescale-body-md-line-height)",
			weight: "var(--nf-typescale-body-md-weight)"
		},
		"body-sm": {
			size: "var(--nf-typescale-body-sm-size)",
			"line-height": "var(--nf-typescale-body-sm-line-height)",
			weight: "var(--nf-typescale-body-sm-weight)"
		},
		"label-lg": {
			size: "var(--nf-typescale-label-lg-size)",
			"line-height": "var(--nf-typescale-label-lg-line-height)",
			weight: "var(--nf-typescale-label-lg-weight)"
		},
		"label-md": {
			size: "var(--nf-typescale-label-md-size)",
			"line-height": "var(--nf-typescale-label-md-line-height)",
			weight: "var(--nf-typescale-label-md-weight)"
		},
		"label-sm": {
			size: "var(--nf-typescale-label-sm-size)",
			"line-height": "var(--nf-typescale-label-sm-line-height)",
			weight: "var(--nf-typescale-label-sm-weight)"
		}
	}
}, u = [
	{
		name: "--color-nf-primary",
		source: "--nf-color-primary-fill",
		token: "color.primary.fill",
		values: {
			base: {
				light: "#211E55",
				dark: "#DBCEFF"
			},
			moss: {
				light: "#3A5A2F",
				dark: "#9FC390"
			},
			ocean: "#B3DAEC"
		}
	},
	{
		name: "--color-nf-on-primary",
		source: "--nf-color-primary-on-fill",
		token: "color.primary.on-fill",
		values: {
			base: {
				light: "#F9F8FF",
				dark: "#211E55"
			},
			moss: {
				light: "#EBFFE1",
				dark: "#0E2C00"
			},
			ocean: "#022A36"
		}
	},
	{
		name: "--color-nf-primary-container",
		source: "--nf-color-primary-container-fill",
		token: "color.primary-container.fill",
		values: {
			base: {
				light: "#F3EDFF",
				dark: "#3A326E"
			},
			moss: {
				light: "#D5FBC8",
				dark: "#234318"
			},
			ocean: "#19404E"
		}
	},
	{
		name: "--color-nf-on-primary-container",
		source: "--nf-color-primary-container-on-fill",
		token: "color.primary-container.on-fill",
		values: {
			base: {
				light: "#211E55",
				dark: "#F3EDFF"
			},
			moss: {
				light: "#0E2C00",
				dark: "#D5FBC8"
			},
			ocean: "#DEF4FF"
		}
	},
	{
		name: "--color-nf-secondary",
		source: "--nf-color-secondary-fill",
		token: "color.secondary.fill",
		values: {
			base: {
				light: "#3A5477",
				dark: "#BCD6FD"
			},
			moss: {
				light: "#525152",
				dark: "#B9B9B9"
			},
			ocean: "#9CBDD4"
		}
	},
	{
		name: "--color-nf-on-secondary",
		source: "--nf-color-secondary-on-fill",
		token: "color.secondary.on-fill",
		values: {
			base: {
				light: "#F8F9FF",
				dark: "#002645"
			},
			moss: {
				light: "#F9F9F9",
				dark: "#262626"
			},
			ocean: "#01293C"
		}
	},
	{
		name: "--color-nf-secondary-container",
		source: "--nf-color-secondary-container-fill",
		token: "color.secondary-container.fill",
		values: {
			base: {
				light: "#E8F1FF",
				dark: "#1E3D5E"
			},
			moss: {
				light: "#F1F1F1",
				dark: "#383C39"
			},
			ocean: "#365769"
		}
	},
	{
		name: "--color-nf-on-secondary-container",
		source: "--nf-color-secondary-container-on-fill",
		token: "color.secondary-container.on-fill",
		values: {
			base: {
				light: "#002645",
				dark: "#E8F1FF"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#F4FAFF"
		}
	},
	{
		name: "--color-nf-tertiary",
		source: "--nf-color-tertiary-fill",
		token: "color.tertiary.fill",
		values: {
			base: {
				light: "#3A5A2F",
				dark: "#B9DFAC"
			},
			moss: {
				light: "#3B3B3B",
				dark: "#D4D4D4"
			},
			ocean: "#B1DDD9"
		}
	},
	{
		name: "--color-nf-on-tertiary",
		source: "--nf-color-tertiary-on-fill",
		token: "color.tertiary.on-fill",
		values: {
			base: {
				light: "#EBFFE1",
				dark: "#0E2C00"
			},
			moss: {
				light: "#F9F9F9",
				dark: "#262626"
			},
			ocean: "#022B28"
		}
	},
	{
		name: "--color-nf-tertiary-container",
		source: "--nf-color-tertiary-container-fill",
		token: "color.tertiary-container.fill",
		values: {
			base: {
				light: "#D5FBC8",
				dark: "#234318"
			},
			moss: {
				light: "#D4D4D4",
				dark: "#4F5350"
			},
			ocean: "#1A4140"
		}
	},
	{
		name: "--color-nf-on-tertiary-container",
		source: "--nf-color-tertiary-container-on-fill",
		token: "color.tertiary-container.on-fill",
		values: {
			base: {
				light: "#0E2C00",
				dark: "#D5FBC8"
			},
			moss: {
				light: "#262626",
				dark: "#F9F9F9"
			},
			ocean: "#CDF9F5"
		}
	},
	{
		name: "--color-nf-error",
		source: "--nf-color-error-fill",
		token: "color.error.fill",
		values: {
			base: {
				light: "#893749",
				dark: "#FFC7CE"
			},
			moss: {
				light: "#893749",
				dark: "#FFC7CE"
			},
			ocean: "#FFC7CE"
		}
	},
	{
		name: "--color-nf-on-error",
		source: "--nf-color-error-on-fill",
		token: "color.error.on-fill",
		values: {
			base: {
				light: "#FEF7F7",
				dark: "#52001E"
			},
			moss: {
				light: "#FEF7F7",
				dark: "#52001E"
			},
			ocean: "#52001E"
		}
	},
	{
		name: "--color-nf-error-container",
		source: "--nf-color-error-container-fill",
		token: "color.error-container.fill",
		values: {
			base: {
				light: "#FFECEE",
				dark: "#6E1D34"
			},
			moss: {
				light: "#FFECEE",
				dark: "#6E1D34"
			},
			ocean: "#6E1D34"
		}
	},
	{
		name: "--color-nf-on-error-container",
		source: "--nf-color-error-container-on-fill",
		token: "color.error-container.on-fill",
		values: {
			base: {
				light: "#52001E",
				dark: "#FFECEE"
			},
			moss: {
				light: "#52001E",
				dark: "#FFECEE"
			},
			ocean: "#FFECEE"
		}
	},
	{
		name: "--color-nf-success",
		source: "--nf-color-success-fill",
		token: "color.success.fill",
		values: {
			base: {
				light: "#315B46",
				dark: "#B0DFC6"
			},
			moss: {
				light: "#3A5A2F",
				dark: "#9FC390"
			},
			ocean: "#B0DFC6"
		}
	},
	{
		name: "--color-nf-on-success",
		source: "--nf-color-success-on-fill",
		token: "color.success.on-fill",
		values: {
			base: {
				light: "#E6FFF0",
				dark: "#002C1B"
			},
			moss: {
				light: "#EBFFE1",
				dark: "#0E2C00"
			},
			ocean: "#002C1B"
		}
	},
	{
		name: "--color-nf-success-container",
		source: "--nf-color-success-container-fill",
		token: "color.success-container.fill",
		values: {
			base: {
				light: "#CCFBE2",
				dark: "#184430"
			},
			moss: {
				light: "#D5FBC8",
				dark: "#234318"
			},
			ocean: "#184430"
		}
	},
	{
		name: "--color-nf-on-success-container",
		source: "--nf-color-success-container-on-fill",
		token: "color.success-container.on-fill",
		values: {
			base: {
				light: "#002C1B",
				dark: "#CCFBE2"
			},
			moss: {
				light: "#0E2C00",
				dark: "#D5FBC8"
			},
			ocean: "#CCFBE2"
		}
	},
	{
		name: "--color-nf-warning",
		source: "--nf-color-warning-fill",
		token: "color.warning.fill",
		values: {
			base: {
				light: "#6B4B2F",
				dark: "#F7CCAB"
			},
			moss: {
				light: "#57542E",
				dark: "#DCD5AC"
			},
			ocean: "#F7CCAB"
		}
	},
	{
		name: "--color-nf-on-warning",
		source: "--nf-color-warning-on-fill",
		token: "color.warning.on-fill",
		values: {
			base: {
				light: "#FFF9F4",
				dark: "#3A2000"
			},
			moss: {
				light: "#FFFADA",
				dark: "#292601"
			},
			ocean: "#3A2000"
		}
	},
	{
		name: "--color-nf-warning-container",
		source: "--nf-color-warning-container-fill",
		token: "color.warning-container.fill",
		values: {
			base: {
				light: "#FFEDDF",
				dark: "#53351B"
			},
			moss: {
				light: "#F8F2C6",
				dark: "#3E3D19"
			},
			ocean: "#53351B"
		}
	},
	{
		name: "--color-nf-on-warning-container",
		source: "--nf-color-warning-container-on-fill",
		token: "color.warning-container.on-fill",
		values: {
			base: {
				light: "#3A2000",
				dark: "#FFEDDF"
			},
			moss: {
				light: "#292601",
				dark: "#F8F2C6"
			},
			ocean: "#FFEDDF"
		}
	},
	{
		name: "--color-nf-data",
		source: "--nf-color-data-fill",
		token: "color.data.fill",
		values: {
			base: {
				light: "#524A88",
				dark: "#A297DA"
			},
			moss: {
				light: "#537346",
				dark: "#84A777"
			},
			ocean: "#7EA3B4"
		}
	},
	{
		name: "--color-nf-on-data",
		source: "--nf-color-data-on-fill",
		token: "color.data.on-fill",
		values: {
			base: {
				light: "#F9F8FF",
				dark: "#06093E"
			},
			moss: {
				light: "#EBFFE1",
				dark: "#021501"
			},
			ocean: "#011319"
		}
	},
	{
		name: "--color-nf-surface",
		source: "--nf-color-surface-fill",
		token: "color.surface.fill",
		values: {
			base: {
				light: "#FFFFFF",
				dark: "#151011"
			},
			moss: {
				light: "#FFFFFF",
				dark: "#232724"
			},
			ocean: "#011321"
		}
	},
	{
		name: "--color-nf-on-surface",
		source: "--nf-color-surface-on-fill",
		token: "color.surface.on-fill",
		values: {
			base: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#E3F4FE"
		}
	},
	{
		name: "--color-nf-surface-container-low",
		source: "--nf-color-surface-container-low-fill",
		token: "color.surface-container-low.fill",
		values: {
			base: {
				light: "#F9F9F9",
				dark: "#262626"
			},
			moss: {
				light: "#F9F9F9",
				dark: "#141614"
			},
			ocean: "#01293C"
		}
	},
	{
		name: "--color-nf-on-surface-container-low",
		source: "--nf-color-surface-container-low-on-fill",
		token: "color.surface-container-low.on-fill",
		values: {
			base: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#E3F4FE"
		}
	},
	{
		name: "--color-nf-surface-container",
		source: "--nf-color-surface-container-fill",
		token: "color.surface-container.fill",
		values: {
			base: {
				light: "#F1F1F1",
				dark: "#3B3B3B"
			},
			moss: {
				light: "#F1F1F1",
				dark: "#383C39"
			},
			ocean: "#1C3F53"
		}
	},
	{
		name: "--color-nf-on-surface-container",
		source: "--nf-color-surface-container-on-fill",
		token: "color.surface-container.on-fill",
		values: {
			base: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#E3F4FE"
		}
	},
	{
		name: "--color-nf-surface-container-high",
		source: "--nf-color-surface-container-high-fill",
		token: "color.surface-container-high.fill",
		values: {
			base: {
				light: "#D4D4D4",
				dark: "#525152"
			},
			moss: {
				light: "#D4D4D4",
				dark: "#4F5350"
			},
			ocean: "#365769"
		}
	},
	{
		name: "--color-nf-on-surface-container-high",
		source: "--nf-color-surface-container-high-on-fill",
		token: "color.surface-container-high.on-fill",
		values: {
			base: {
				light: "#262626",
				dark: "#F9F9F9"
			},
			moss: {
				light: "#262626",
				dark: "#F9F9F9"
			},
			ocean: "#F4FAFF"
		}
	},
	{
		name: "--color-nf-surface-overlay",
		source: "--nf-color-surface-overlay-fill",
		token: "color.surface-overlay.fill",
		values: {
			base: {
				light: "#FFFFFF",
				dark: "#3B3B3B"
			},
			moss: {
				light: "#FFFFFF",
				dark: "#383C39"
			},
			ocean: "#1C3F53"
		}
	},
	{
		name: "--color-nf-on-surface-overlay",
		source: "--nf-color-surface-overlay-on-fill",
		token: "color.surface-overlay.on-fill",
		values: {
			base: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#E3F4FE"
		}
	},
	{
		name: "--color-nf-inverse-surface",
		source: "--nf-color-inverse-surface-fill",
		token: "color.inverse-surface.fill",
		values: {
			base: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#E3F4FE"
		}
	},
	{
		name: "--color-nf-on-inverse-surface",
		source: "--nf-color-inverse-surface-on-fill",
		token: "color.inverse-surface.on-fill",
		values: {
			base: {
				light: "#F1F1F1",
				dark: "#262626"
			},
			moss: {
				light: "#F1F1F1",
				dark: "#232724"
			},
			ocean: "#01293C"
		}
	},
	{
		name: "--color-nf-on-surface-variant",
		source: "--nf-color-on-surface-variant",
		token: "color.on-surface-variant",
		values: {
			base: {
				light: "#525152",
				dark: "#B9B9B9"
			},
			moss: {
				light: "#6A6A6A",
				dark: "#B9B9B9"
			},
			ocean: "#9CBDD4"
		}
	},
	{
		name: "--color-nf-outline",
		source: "--nf-color-outline",
		token: "color.outline",
		values: {
			base: {
				light: "#848484",
				dark: "#9E9E9E"
			},
			moss: {
				light: "#848484",
				dark: "#9E9E9E"
			},
			ocean: "#81A2B9"
		}
	},
	{
		name: "--color-nf-outline-variant",
		source: "--nf-color-outline-variant",
		token: "color.outline-variant",
		values: {
			base: {
				light: "#D4D4D4",
				dark: "#525152"
			},
			moss: {
				light: "#D4D4D4",
				dark: "#383C39"
			},
			ocean: "#365769"
		}
	},
	{
		name: "--color-nf-table-stripe",
		source: "--nf-color-table-stripe",
		token: "color.table-stripe",
		values: {
			base: {
				light: "#F9F9F9",
				dark: "#262626"
			},
			moss: {
				light: "#F9F9F9",
				dark: "#2D312E"
			},
			ocean: "#01293C"
		}
	},
	{
		name: "--color-nf-inverse-primary",
		source: "--nf-color-inverse-primary",
		token: "color.inverse-primary",
		values: {
			base: {
				light: "#DBCEFF",
				dark: "#211E55"
			},
			moss: {
				light: "#B9DFAC",
				dark: "#3A5A2F"
			},
			ocean: "#345765"
		}
	},
	{
		name: "--color-nf-link-visited",
		source: "--nf-color-link-visited",
		token: "color.link-visited",
		values: {
			base: {
				light: "#3A5477",
				dark: "#A0BAE3"
			},
			moss: {
				light: "#234318",
				dark: "#B9DFAC"
			},
			ocean: "#A0BAE3"
		}
	},
	{
		name: "--color-nf-scrim",
		source: "--nf-color-scrim",
		token: "color.scrim",
		values: {
			base: "#000000",
			moss: "#000000",
			ocean: "#000000"
		}
	},
	{
		name: "--color-nf-focus-ring",
		source: "--nf-color-focus-ring",
		token: "color.focus-ring",
		values: {
			base: {
				light: "#211E55",
				dark: "#DBCEFF"
			},
			moss: {
				light: "#3A5A2F",
				dark: "#9FC390"
			},
			ocean: "#B3DAEC"
		}
	},
	{
		name: "--text-nf-display-lg",
		source: "--nf-typescale-display-lg-size",
		token: "typescale.display-lg.size",
		values: {
			base: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			},
			moss: "32px",
			ocean: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			}
		}
	},
	{
		name: "--text-nf-display-lg--line-height",
		source: "--nf-typescale-display-lg-line-height",
		token: "typescale.display-lg.line-height",
		values: {
			base: 1.2,
			moss: 1.2,
			ocean: 1.2
		}
	},
	{
		name: "--text-nf-display-lg--font-weight",
		source: "--nf-typescale-display-lg-weight",
		token: "typescale.display-lg.weight",
		values: {
			base: 700,
			moss: 700,
			ocean: 700
		}
	},
	{
		name: "--text-nf-display-md",
		source: "--nf-typescale-display-md-size",
		token: "typescale.display-md.size",
		values: {
			base: {
				sp: "32px",
				tablet: "64px",
				pc: "96px",
				wide: "96px"
			},
			moss: "24px",
			ocean: {
				sp: "32px",
				tablet: "64px",
				pc: "96px",
				wide: "96px"
			}
		}
	},
	{
		name: "--text-nf-display-md--line-height",
		source: "--nf-typescale-display-md-line-height",
		token: "typescale.display-md.line-height",
		values: {
			base: 1.2,
			moss: 1.3,
			ocean: 1.2
		}
	},
	{
		name: "--text-nf-display-md--font-weight",
		source: "--nf-typescale-display-md-weight",
		token: "typescale.display-md.weight",
		values: {
			base: 700,
			moss: 700,
			ocean: 700
		}
	},
	{
		name: "--text-nf-display-sm",
		source: "--nf-typescale-display-sm-size",
		token: "typescale.display-sm.size",
		values: {
			base: {
				sp: "32px",
				tablet: "32px",
				pc: "64px",
				wide: "64px"
			},
			moss: "24px",
			ocean: {
				sp: "32px",
				tablet: "32px",
				pc: "64px",
				wide: "64px"
			}
		}
	},
	{
		name: "--text-nf-display-sm--line-height",
		source: "--nf-typescale-display-sm-line-height",
		token: "typescale.display-sm.line-height",
		values: {
			base: 1.2,
			moss: 1.3,
			ocean: 1.2
		}
	},
	{
		name: "--text-nf-display-sm--font-weight",
		source: "--nf-typescale-display-sm-weight",
		token: "typescale.display-sm.weight",
		values: {
			base: 700,
			moss: 700,
			ocean: 700
		}
	},
	{
		name: "--text-nf-headline",
		source: "--nf-typescale-headline-size",
		token: "typescale.headline.size",
		values: {
			base: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			},
			moss: "24px",
			ocean: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			}
		}
	},
	{
		name: "--text-nf-headline--line-height",
		source: "--nf-typescale-headline-line-height",
		token: "typescale.headline.line-height",
		values: {
			base: 1.4,
			moss: 1.3,
			ocean: 1.4
		}
	},
	{
		name: "--text-nf-headline--font-weight",
		source: "--nf-typescale-headline-weight",
		token: "typescale.headline.weight",
		values: {
			base: 700,
			moss: 600,
			ocean: 700
		}
	},
	{
		name: "--text-nf-title-lg",
		source: "--nf-typescale-title-lg-size",
		token: "typescale.title-lg.size",
		values: {
			base: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			moss: "16px",
			ocean: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			}
		}
	},
	{
		name: "--text-nf-title-lg--line-height",
		source: "--nf-typescale-title-lg-line-height",
		token: "typescale.title-lg.line-height",
		values: {
			base: 1.5,
			moss: 1.4,
			ocean: 1.5
		}
	},
	{
		name: "--text-nf-title-lg--font-weight",
		source: "--nf-typescale-title-lg-weight",
		token: "typescale.title-lg.weight",
		values: {
			base: 700,
			moss: 700,
			ocean: 700
		}
	},
	{
		name: "--text-nf-title-md",
		source: "--nf-typescale-title-md-size",
		token: "typescale.title-md.size",
		values: {
			base: "21px",
			moss: "16px",
			ocean: "21px"
		}
	},
	{
		name: "--text-nf-title-md--line-height",
		source: "--nf-typescale-title-md-line-height",
		token: "typescale.title-md.line-height",
		values: {
			base: 1.5,
			moss: 1.4,
			ocean: 1.5
		}
	},
	{
		name: "--text-nf-title-md--font-weight",
		source: "--nf-typescale-title-md-weight",
		token: "typescale.title-md.weight",
		values: {
			base: 700,
			moss: 600,
			ocean: 700
		}
	},
	{
		name: "--text-nf-body-lg",
		source: "--nf-typescale-body-lg-size",
		token: "typescale.body-lg.size",
		values: {
			base: "21px",
			moss: "16px",
			ocean: "21px"
		}
	},
	{
		name: "--text-nf-body-lg--line-height",
		source: "--nf-typescale-body-lg-line-height",
		token: "typescale.body-lg.line-height",
		values: {
			base: 1.7,
			moss: 1.6,
			ocean: 1.7
		}
	},
	{
		name: "--text-nf-body-lg--font-weight",
		source: "--nf-typescale-body-lg-weight",
		token: "typescale.body-lg.weight",
		values: {
			base: 400,
			moss: 400,
			ocean: 400
		}
	},
	{
		name: "--text-nf-body-md",
		source: "--nf-typescale-body-md-size",
		token: "typescale.body-md.size",
		values: {
			base: "16px",
			moss: "14px",
			ocean: "16px"
		}
	},
	{
		name: "--text-nf-body-md--line-height",
		source: "--nf-typescale-body-md-line-height",
		token: "typescale.body-md.line-height",
		values: {
			base: 1.7,
			moss: 1.6,
			ocean: 1.7
		}
	},
	{
		name: "--text-nf-body-md--font-weight",
		source: "--nf-typescale-body-md-weight",
		token: "typescale.body-md.weight",
		values: {
			base: 400,
			moss: 400,
			ocean: 400
		}
	},
	{
		name: "--text-nf-body-sm",
		source: "--nf-typescale-body-sm-size",
		token: "typescale.body-sm.size",
		values: {
			base: "14px",
			moss: "12px",
			ocean: "14px"
		}
	},
	{
		name: "--text-nf-body-sm--line-height",
		source: "--nf-typescale-body-sm-line-height",
		token: "typescale.body-sm.line-height",
		values: {
			base: 1.7,
			moss: 1.5,
			ocean: 1.7
		}
	},
	{
		name: "--text-nf-body-sm--font-weight",
		source: "--nf-typescale-body-sm-weight",
		token: "typescale.body-sm.weight",
		values: {
			base: 400,
			moss: 400,
			ocean: 400
		}
	},
	{
		name: "--text-nf-label-lg",
		source: "--nf-typescale-label-lg-size",
		token: "typescale.label-lg.size",
		values: {
			base: "16px",
			moss: "14px",
			ocean: "16px"
		}
	},
	{
		name: "--text-nf-label-lg--line-height",
		source: "--nf-typescale-label-lg-line-height",
		token: "typescale.label-lg.line-height",
		values: {
			base: 1.4,
			moss: 1.4,
			ocean: 1.4
		}
	},
	{
		name: "--text-nf-label-lg--font-weight",
		source: "--nf-typescale-label-lg-weight",
		token: "typescale.label-lg.weight",
		values: {
			base: 500,
			moss: 500,
			ocean: 500
		}
	},
	{
		name: "--text-nf-label-md",
		source: "--nf-typescale-label-md-size",
		token: "typescale.label-md.size",
		values: {
			base: "14px",
			moss: "13px",
			ocean: "14px"
		}
	},
	{
		name: "--text-nf-label-md--line-height",
		source: "--nf-typescale-label-md-line-height",
		token: "typescale.label-md.line-height",
		values: {
			base: 1.4,
			moss: 1.4,
			ocean: 1.4
		}
	},
	{
		name: "--text-nf-label-md--font-weight",
		source: "--nf-typescale-label-md-weight",
		token: "typescale.label-md.weight",
		values: {
			base: 500,
			moss: 500,
			ocean: 500
		}
	},
	{
		name: "--text-nf-label-sm",
		source: "--nf-typescale-label-sm-size",
		token: "typescale.label-sm.size",
		values: {
			base: "12px",
			moss: "12px",
			ocean: "12px"
		}
	},
	{
		name: "--text-nf-label-sm--line-height",
		source: "--nf-typescale-label-sm-line-height",
		token: "typescale.label-sm.line-height",
		values: {
			base: 1.4,
			moss: 1.3,
			ocean: 1.4
		}
	},
	{
		name: "--text-nf-label-sm--font-weight",
		source: "--nf-typescale-label-sm-weight",
		token: "typescale.label-sm.weight",
		values: {
			base: 500,
			moss: 500,
			ocean: 500
		}
	},
	{
		name: "--font-weight-nf-regular",
		source: "--nf-font-weight-regular",
		token: "font-weight.regular",
		values: {
			base: 400,
			moss: 400,
			ocean: 400
		}
	},
	{
		name: "--font-weight-nf-medium",
		source: "--nf-font-weight-medium",
		token: "font-weight.medium",
		values: {
			base: 500,
			moss: 500,
			ocean: 500
		}
	},
	{
		name: "--font-weight-nf-semibold",
		source: "--nf-font-weight-semibold",
		token: "font-weight.semibold",
		values: {
			base: 600,
			moss: 600,
			ocean: 600
		}
	},
	{
		name: "--font-weight-nf-bold",
		source: "--nf-font-weight-bold",
		token: "font-weight.bold",
		values: {
			base: 700,
			moss: 700,
			ocean: 700
		}
	},
	{
		name: "--tracking-nf-tight",
		source: "--nf-letter-spacing-tight",
		token: "letter-spacing.tight",
		values: {
			base: "-0.02em",
			moss: "-0.02em",
			ocean: "-0.02em"
		}
	},
	{
		name: "--tracking-nf-normal",
		source: "--nf-letter-spacing-normal",
		token: "letter-spacing.normal",
		values: {
			base: "0em",
			moss: "0em",
			ocean: "0em"
		}
	},
	{
		name: "--tracking-nf-wide",
		source: "--nf-letter-spacing-wide",
		token: "letter-spacing.wide",
		values: {
			base: "0.04em",
			moss: "0.04em",
			ocean: "0.04em"
		}
	},
	{
		name: "--tracking-nf-wider",
		source: "--nf-letter-spacing-wider",
		token: "letter-spacing.wider",
		values: {
			base: "0.12em",
			moss: "0.12em",
			ocean: "0.12em"
		}
	},
	{
		name: "--tracking-nf-widest",
		source: "--nf-letter-spacing-widest",
		token: "letter-spacing.widest",
		values: {
			base: "0.2em",
			moss: "0.2em",
			ocean: "0.2em"
		}
	},
	{
		name: "--spacing-nf-control-s",
		source: "--nf-component-control-s",
		token: "component.control-s",
		values: {
			base: "36px",
			moss: "28px",
			ocean: "36px"
		}
	},
	{
		name: "--spacing-nf-control-m",
		source: "--nf-component-control-m",
		token: "component.control-m",
		values: {
			base: "48px",
			moss: "32px",
			ocean: "48px"
		}
	},
	{
		name: "--spacing-nf-control-item",
		source: "--nf-component-control-item",
		token: "component.control-item",
		values: {
			base: "44px",
			moss: "32px",
			ocean: "44px"
		}
	},
	{
		name: "--spacing-nf-4xs",
		source: "--nf-spacing-4xs",
		token: "spacing.4xs",
		values: {
			base: "4px",
			moss: "2px",
			ocean: "4px"
		}
	},
	{
		name: "--spacing-nf-3xs",
		source: "--nf-spacing-3xs",
		token: "spacing.3xs",
		values: {
			base: "8px",
			moss: "4px",
			ocean: "8px"
		}
	},
	{
		name: "--spacing-nf-2xs",
		source: "--nf-spacing-2xs",
		token: "spacing.2xs",
		values: {
			base: {
				sp: "12px",
				tablet: "16px",
				pc: "16px",
				wide: "16px"
			},
			moss: "8px",
			ocean: {
				sp: "12px",
				tablet: "16px",
				pc: "16px",
				wide: "16px"
			}
		}
	},
	{
		name: "--spacing-nf-xs",
		source: "--nf-spacing-xs",
		token: "spacing.xs",
		values: {
			base: {
				sp: "20px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			moss: "12px",
			ocean: {
				sp: "20px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			}
		}
	},
	{
		name: "--spacing-nf-s",
		source: "--nf-spacing-s",
		token: "spacing.s",
		values: {
			base: {
				sp: "32px",
				tablet: "32px",
				pc: "40px",
				wide: "40px"
			},
			moss: "16px",
			ocean: {
				sp: "32px",
				tablet: "32px",
				pc: "40px",
				wide: "40px"
			}
		}
	},
	{
		name: "--spacing-nf-m",
		source: "--nf-spacing-m",
		token: "spacing.m",
		values: {
			base: {
				sp: "52px",
				tablet: "52px",
				pc: "64px",
				wide: "64px"
			},
			moss: "24px",
			ocean: {
				sp: "52px",
				tablet: "52px",
				pc: "64px",
				wide: "64px"
			}
		}
	},
	{
		name: "--spacing-nf-l",
		source: "--nf-spacing-l",
		token: "spacing.l",
		values: {
			base: {
				sp: "64px",
				tablet: "84px",
				pc: "84px",
				wide: "84px"
			},
			moss: "32px",
			ocean: {
				sp: "64px",
				tablet: "84px",
				pc: "84px",
				wide: "84px"
			}
		}
	},
	{
		name: "--spacing-nf-xl",
		source: "--nf-spacing-xl",
		token: "spacing.xl",
		values: {
			base: {
				sp: "84px",
				tablet: "104px",
				pc: "104px",
				wide: "104px"
			},
			moss: "40px",
			ocean: {
				sp: "84px",
				tablet: "104px",
				pc: "104px",
				wide: "104px"
			}
		}
	},
	{
		name: "--spacing-nf-2xl",
		source: "--nf-spacing-2xl",
		token: "spacing.2xl",
		values: {
			base: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			},
			moss: "52px",
			ocean: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			}
		}
	},
	{
		name: "--spacing-nf-3xl",
		source: "--nf-spacing-3xl",
		token: "spacing.3xl",
		values: {
			base: {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			moss: "64px",
			ocean: {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			}
		}
	},
	{
		name: "--spacing-nf-4xl",
		source: "--nf-spacing-4xl",
		token: "spacing.4xl",
		values: {
			base: {
				sp: "212px",
				tablet: "212px",
				pc: "220px",
				wide: "220px"
			},
			moss: "84px",
			ocean: {
				sp: "212px",
				tablet: "212px",
				pc: "220px",
				wide: "220px"
			}
		}
	},
	{
		name: "--spacing-nf-component-xs",
		source: "--nf-spacing-component-xs",
		token: "spacing.component.xs",
		values: {
			base: "4px",
			moss: "4px",
			ocean: "4px"
		}
	},
	{
		name: "--spacing-nf-component-s",
		source: "--nf-spacing-component-s",
		token: "spacing.component.s",
		values: {
			base: "8px",
			moss: "6px",
			ocean: "8px"
		}
	},
	{
		name: "--spacing-nf-component-m",
		source: "--nf-spacing-component-m",
		token: "spacing.component.m",
		values: {
			base: "12px",
			moss: "8px",
			ocean: "12px"
		}
	},
	{
		name: "--spacing-nf-component-l",
		source: "--nf-spacing-component-l",
		token: "spacing.component.l",
		values: {
			base: "16px",
			moss: "12px",
			ocean: "16px"
		}
	},
	{
		name: "--spacing-nf-component-xl",
		source: "--nf-spacing-component-xl",
		token: "spacing.component.xl",
		values: {
			base: "24px",
			moss: "16px",
			ocean: "24px"
		}
	},
	{
		name: "--radius-nf-none",
		source: "--nf-shape-corner-none",
		token: "shape.corner-none",
		values: {
			base: "0px",
			moss: "0px",
			ocean: "0px"
		}
	},
	{
		name: "--radius-nf-xs",
		source: "--nf-shape-corner-xs",
		token: "shape.corner-xs",
		values: {
			base: "4px",
			moss: "4px",
			ocean: "4px"
		}
	},
	{
		name: "--radius-nf-s",
		source: "--nf-shape-corner-s",
		token: "shape.corner-s",
		values: {
			base: "8px",
			moss: "4px",
			ocean: "8px"
		}
	},
	{
		name: "--radius-nf-m",
		source: "--nf-shape-corner-m",
		token: "shape.corner-m",
		values: {
			base: "12px",
			moss: "6px",
			ocean: "12px"
		}
	},
	{
		name: "--radius-nf-l",
		source: "--nf-shape-corner-l",
		token: "shape.corner-l",
		values: {
			base: "16px",
			moss: "8px",
			ocean: "16px"
		}
	},
	{
		name: "--radius-nf-full",
		source: "--nf-shape-corner-full",
		token: "shape.corner-full",
		values: {
			base: "9999px",
			moss: "9999px",
			ocean: "9999px"
		}
	},
	{
		name: "--radius-nf-card",
		source: "--nf-shape-card",
		token: "shape.card",
		values: {
			base: "12px",
			moss: "8px",
			ocean: "12px"
		}
	},
	{
		name: "--radius-nf-control",
		source: "--nf-shape-control",
		token: "shape.control",
		values: {
			base: "8px",
			moss: "6px",
			ocean: "8px"
		}
	},
	{
		name: "--radius-nf-button",
		source: "--nf-shape-button",
		token: "shape.button",
		values: {
			base: "9999px",
			moss: "6px",
			ocean: "9999px"
		}
	},
	{
		name: "--radius-nf-inner",
		source: "--nf-shape-inner",
		token: "shape.inner",
		values: {
			base: "4px",
			moss: "4px",
			ocean: "4px"
		}
	},
	{
		name: "--shadow-nf-level0",
		source: "--nf-elevation-level0",
		token: "elevation.level0",
		values: {
			base: "0 0px 0px rgb(0 0 0 / 0)",
			moss: "0 0px 0px rgb(0 0 0 / 0)",
			ocean: "0 0px 0px rgb(0 0 0 / 0)"
		}
	},
	{
		name: "--shadow-nf-level1",
		source: "--nf-elevation-level1",
		token: "elevation.level1",
		values: {
			base: {
				light: "0 4px 16px rgb(0 0 0 / 0.14)",
				dark: "0 4px 16px rgb(0 0 0 / 0.4)"
			},
			moss: {
				light: "0 2px 8px rgb(0 0 0 / 0.09)",
				dark: "0 2px 8px rgb(0 0 0 / 0.288)"
			},
			ocean: "0 1px 24px rgb(0 0 0 / 0.28)"
		}
	},
	{
		name: "--shadow-nf-level2",
		source: "--nf-elevation-level2",
		token: "elevation.level2",
		values: {
			base: {
				light: "0 10px 40px rgb(0 0 0 / 0.182)",
				dark: "0 10px 40px rgb(0 0 0 / 0.52)"
			},
			moss: {
				light: "0 8px 32px rgb(0 0 0 / 0.12)",
				dark: "0 8px 32px rgb(0 0 0 / 0.384)"
			},
			ocean: "0 3px 60px rgb(0 0 0 / 0.364)"
		}
	},
	{
		name: "--ease-nf-shimmer",
		source: "--nf-motion-shimmer-easing",
		token: "motion.shimmer.easing",
		values: {
			base: "cubic-bezier(0.2, 0, 0, 1)",
			moss: "cubic-bezier(0.2, 0, 0, 1)",
			ocean: "cubic-bezier(0.2, 0, 0, 1)"
		}
	},
	{
		name: "--ease-nf-surface",
		source: "--nf-motion-surface-easing",
		token: "motion.surface.easing",
		values: {
			base: "cubic-bezier(0.2, 0, 0, 1)",
			moss: "cubic-bezier(0.2, 0, 0, 1)",
			ocean: "cubic-bezier(0.3, 1.6, 0.5, 1)"
		}
	},
	{
		name: "--ease-nf-swell",
		source: "--nf-motion-swell-easing",
		token: "motion.swell.easing",
		values: {
			base: "cubic-bezier(0.2, 0, 0, 1)",
			moss: "cubic-bezier(0.2, 0, 0, 1)",
			ocean: "cubic-bezier(0.05, 0.7, 0.1, 1)"
		}
	},
	{
		name: "--ease-nf-settle",
		source: "--nf-motion-settle-easing",
		token: "motion.settle.easing",
		values: {
			base: "cubic-bezier(0.4, 0, 1, 1)",
			moss: "cubic-bezier(0.4, 0, 1, 1)",
			ocean: "cubic-bezier(0.45, 0, 0.25, 1)"
		}
	},
	{
		name: "--ease-nf-current",
		source: "--nf-motion-current-easing",
		token: "motion.current.easing",
		values: {
			base: "cubic-bezier(0.4, 0, 0.2, 1)",
			moss: "cubic-bezier(0.4, 0, 0.2, 1)",
			ocean: "cubic-bezier(0.45, 0, 0.25, 1)"
		}
	},
	{
		name: "--container-nf-grid",
		source: "--nf-grid-max-width",
		token: "grid.max-width",
		values: {
			base: "1200px",
			moss: "1600px",
			ocean: "1440px"
		}
	}
];
// src/themes/defineTheme.ts
function d(e) {
	return {
		name: e.name,
		label: e.label,
		modes: r[e.name],
		components: e.components ?? {},
		effect: e.effect
	};
}
function f(e, t) {
	return e.modes.length === 1 ? e.modes[0] : t !== "system" && e.modes.includes(t) ? t : void 0;
}
// src/themes/base.ts
var p = d({
	name: "base",
	label: "Base",
	effect: "komorebi"
}), m = d({
	name: "moss",
	label: "Moss",
	components: { Button: "s" }
}), h = d({
	name: "ocean",
	label: "Ocean",
	components: {
		Header: "ocean",
		Footer: "ocean",
		Hero: "ocean"
	},
	effect: "noctiluca"
}), g = {
	base: p,
	moss: m,
	ocean: h
};
export { l as _, d as a, i as c, o as d, u as f, s as g, c as h, p as i, a as l, n as m, h as n, f as o, r as p, m as r, e as s, g as t, t as u };
