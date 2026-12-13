// src/tokens/tokens.ts
var e = {
	sp: "0px",
	tablet: "768px",
	pc: "1024px",
	wide: "1280px"
}, t = ["light", "dark"], n = [
	"base",
	"mist",
	"moss",
	"ocean"
], r = {
	base: ["light", "dark"],
	mist: ["light", "dark"],
	moss: ["light", "dark"],
	ocean: ["dark"]
}, i = { ocean: ["light"] }, a = { ocean: { light: {
	color: {
		primary: {
			fill: "#3A5477",
			"on-fill": "#F8F9FF"
		},
		"primary-container": {
			fill: "#E8F1FF",
			"on-fill": "#002645"
		},
		secondary: {
			fill: "#365769",
			"on-fill": "#F4FAFF"
		},
		"secondary-container": {
			fill: "#E3F4FE",
			"on-fill": "#01293C"
		},
		"secondary-container-icon": "#365769",
		tertiary: {
			fill: "#325957",
			"on-fill": "#E1FFFC"
		},
		"tertiary-container": {
			fill: "#CDF9F5",
			"on-fill": "#022B28"
		},
		data: {
			fill: "#345765",
			"on-fill": "#F3FBFE"
		},
		surface: { "on-fill": "#01293C" },
		"surface-container-low": {
			fill: "#F4FAFF",
			"on-fill": "#01293C"
		},
		"surface-container": {
			fill: "#E3F4FE",
			"on-fill": "#01293C"
		},
		"surface-container-high": {
			fill: "#B6D9F2",
			"on-fill": "#01293C"
		},
		"surface-overlay": { "on-fill": "#01293C" },
		"inverse-surface": {
			fill: "#01293C",
			"on-fill": "#E3F4FE"
		},
		"on-surface-variant": "#365769",
		outline: "#69889D",
		"outline-variant": "#B6D9F2",
		"outline-disabled": "#B6D9F2",
		"table-stripe": "#F4FAFF",
		"inverse-primary": "#BCD6FD",
		"link-visited": "#524A88",
		"effect-blossom": "#C98AC1",
		"focus-ring": "#3A5477",
		"scene-light": "#325957",
		"scene-sky": "color-mix(in oklab, #E8F1FF 70%, #FFFFFF)",
		"scene-beam": "color-mix(in oklab, #325957 7%, transparent)",
		"scene-leaf": "color-mix(in oklab, #325957 30%, transparent)",
		"scene-earth": "#FFFFFF"
	},
	elevation: {
		level1: "1px 4px 24px rgb(0 0 0 / 0.14)",
		level2: "1px 10px 60px rgb(0 0 0 / 0.182)"
	},
	"font-feature": { heading: "\"palt\"" },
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
	"letter-spacing": { heading: "0.04em" },
	light: {
		angle: "8deg",
		softness: 1.5
	},
	material: {
		blur: "20px",
		edge: "inset calc(sin(8deg) * 1px) calc(cos(8deg) * 1px) 0 #FFFFFF",
		grain: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.004 0 0 0 0 0.161 0 0 0 0 0.235 0.144 0 0 0 -0.08'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.004 0 0 0 0 0.161 0 0 0 0 0.235 0.18 0 0 0 -0.1'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)",
		"scrim-blur": "6px"
	},
	motion: {
		shimmer: { duration: "200ms" },
		surface: {
			duration: "400ms",
			easing: "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)",
			distance: "8px",
			to: "1px 4px 24px rgb(0 0 0 / 0.14)"
		},
		swell: {
			duration: "600ms",
			easing: "cubic-bezier(0.05, 0.7, 0.1, 1)",
			distance: "24px",
			to: "1px 10px 60px rgb(0 0 0 / 0.182)"
		},
		settle: {
			duration: "300ms",
			easing: "cubic-bezier(0.16, 0, 0.42, 0.32)",
			distance: "8px",
			from: "1px 4px 24px rgb(0 0 0 / 0.14)"
		},
		current: {
			duration: "400ms",
			easing: "cubic-bezier(0.45, 0, 0.25, 1)"
		}
	},
	"motion-ambient": { duration: "15000ms" },
	rhythm: {
		tight: {
			sp: "8px",
			tablet: "12px",
			pc: "12px",
			wide: "12px"
		},
		lead: {
			sp: "104px",
			tablet: "104px",
			pc: "136px",
			wide: "136px"
		},
		section: {
			sp: "168px",
			tablet: "212px",
			pc: "220px",
			wide: "220px"
		}
	},
	shape: {
		"corner-m": "16px",
		"corner-l": "24px",
		card: "24px",
		drawer: "24px",
		"menu-button": "16px"
	},
	space: {
		"3xs": {
			sp: "6px",
			tablet: "6px",
			pc: "8px",
			wide: "8px"
		},
		"2xs": {
			sp: "8px",
			tablet: "12px",
			pc: "12px",
			wide: "12px"
		},
		l: {
			sp: "84px",
			tablet: "84px",
			pc: "96px",
			wide: "96px"
		},
		xl: {
			sp: "104px",
			tablet: "104px",
			pc: "136px",
			wide: "136px"
		},
		"2xl": {
			sp: "136px",
			tablet: "168px",
			pc: "168px",
			wide: "168px"
		},
		"3xl": {
			sp: "168px",
			tablet: "212px",
			pc: "212px",
			wide: "212px"
		}
	},
	typescale: {
		headline: {
			size: {
				sp: "24px",
				tablet: "40px",
				pc: "40px",
				wide: "40px"
			},
			weight: 500
		},
		"headline-sm": {
			size: {
				sp: "24px",
				tablet: "40px",
				pc: "40px",
				wide: "40px"
			},
			weight: 500
		},
		"title-xl": { weight: 500 },
		"title-lg": { weight: 500 },
		"title-md": { weight: 500 },
		"title-sm": { weight: 500 },
		"body-md": { size: {
			sp: "16px",
			tablet: "18px",
			pc: "18px",
			wide: "18px"
		} }
	}
} } }, o = [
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
], s = [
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
], c = {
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
	dimension: {
		2: "2px",
		4: "4px",
		6: "6px",
		8: "8px",
		12: "12px",
		14: "14px",
		16: "16px",
		20: "20px",
		24: "24px",
		28: "28px",
		32: "32px",
		36: "36px",
		40: "40px",
		44: "44px",
		48: "48px",
		52: "52px",
		56: "56px",
		64: "64px",
		84: "84px",
		96: "96px",
		104: "104px",
		136: "136px",
		140: "140px",
		168: "168px",
		212: "212px",
		220: "220px",
		360: "360px",
		400: "400px",
		560: "560px",
		800: "800px",
		960: "960px",
		1200: "1200px",
		1440: "1440px",
		1600: "1600px"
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
		"in-out-gentle": "cubic-bezier(0.45, 0, 0.25, 1)",
		"in-terminal": "cubic-bezier(0.16, 0, 0.42, 0.32)",
		"out-friction": "cubic-bezier(0.33, 0.67, 0.67, 1)",
		"spring-buoyant": "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)",
		"spring-firm": "linear(0, 0.07, 0.223, 0.401, 0.569, 0.711, 0.822, 0.902, 0.956, 0.99, 1.009, 1.018, 1.02, 1.019, 1.016, 1.012, 1.009, 1.006, 1.004, 1.002, 1.001, 1, 1, 1, 1)"
	},
	"font-family": {
		latin: ["Montserrat"],
		ja: ["Noto Sans JP"]
	},
	"font-size": {
		11: "11px",
		12: "12px",
		13: "13px",
		14: "14px",
		15: "15px",
		16: "16px",
		18: "18px",
		20: "20px",
		21: "21px",
		24: "24px",
		32: "32px",
		40: "40px",
		48: "48px",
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
		145: 1.45,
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
		24: "24px",
		9999: "9999px"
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
	},
	size: {
		140: "140px",
		360: "360px",
		960: "960px",
		1200: "1200px",
		1440: "1440px",
		1600: "1600px"
	}
}, l = {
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
		"secondary-container-icon": {
			light: "#3A5477",
			dark: "#BCD6FD"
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
		"error-container-icon": {
			light: "#893749",
			dark: "#FFC7CE"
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
		"success-container-icon": {
			light: "#315B46",
			dark: "#B0DFC6"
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
		"warning-container-icon": {
			light: "#6B4B2F",
			dark: "#F7CCAB"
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
		"card-fill": {
			light: "#FFFFFF",
			dark: "#151011"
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
		"outline-disabled": {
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
		},
		"scene-light": {
			light: "#F7CCAB",
			dark: "color-mix(in oklab, #F1F1F1, #F7CCAB 12%)"
		},
		"scene-sky": {
			light: "color-mix(in oklab, color-mix(in oklab, #3A5A2F, #F7CCAB 65%) 52%, #FFFFFF)",
			dark: "color-mix(in oklab, #3A326E 55%, #151011)"
		},
		"scene-beam": {
			light: "color-mix(in oklab, #F7CCAB 22%, #FFFFFF)",
			dark: "color-mix(in oklab, color-mix(in oklab, #F1F1F1, #F7CCAB 12%) 20%, transparent)"
		},
		"scene-dust": {
			light: "#FFFFFF",
			dark: "color-mix(in oklab, color-mix(in oklab, #F1F1F1, #F7CCAB 12%) 75%, transparent)"
		},
		"scene-leaf": {
			light: "color-mix(in oklab, #3A5A2F 30%, transparent)",
			dark: "color-mix(in oklab, #151011 70%, transparent)"
		},
		"scene-earth": {
			light: "color-mix(in oklab, #3A5A2F 12%, #D4D4D4)",
			dark: "color-mix(in oklab, #B9DFAC 12%, #525152)"
		},
		"scene-glint": {
			light: "#FFFFFF",
			dark: "#F1F1F1"
		}
	},
	elevation: {
		level0: "0px 0px 0px rgb(0 0 0 / 0)",
		level1: {
			light: "2px 4px 16px rgb(0 0 0 / 0.14)",
			dark: "2px 4px 16px rgb(0 0 0 / 0.4)"
		},
		level2: {
			light: "5px 9px 40px rgb(0 0 0 / 0.182)",
			dark: "5px 9px 40px rgb(0 0 0 / 0.52)"
		}
	},
	"font-family": { base: [
		"Montserrat",
		"Noto Sans JP",
		"sans-serif"
	] },
	"font-feature": { heading: "normal" },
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
		"max-width": "1200px",
		offset: {
			sp: 0,
			tablet: 0,
			pc: 4,
			wide: 4
		}
	},
	icon: {
		weight: 400,
		"line-cap": "round",
		"line-join": "round",
		"info-fill": "1"
	},
	layer: {
		sticky: 40,
		header: 50,
		overlay: 100,
		dialog: 101,
		popover: 110
	},
	"letter-spacing": {
		tight: "-0.02em",
		normal: "0em",
		wide: "0.04em",
		wider: "0.12em",
		widest: "0.2em",
		heading: "0em"
	},
	light: {
		angle: "27deg",
		intensity: {
			light: .35,
			dark: 1
		},
		softness: 1
	},
	material: {
		blur: "12px",
		opacity: {
			light: "86%",
			dark: "80%"
		},
		"edge-color": {
			light: "#FFFFFF",
			dark: "color-mix(in oklab, #F1F1F1 22%, transparent)"
		},
		edge: {
			light: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 #FFFFFF",
			dark: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 color-mix(in oklab, #F1F1F1 22%, transparent)"
		},
		grain: {
			light: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.112 0 0 0 -0.032'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14 0 0 0 -0.04'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)",
			dark: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.078 0 0 0 -0.022'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='360' viewBox='0 0 180 180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.098 0 0 0 -0.028'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)"
		},
		"scrim-blur": "2px"
	},
	motion: {
		shimmer: {
			duration: "150ms",
			easing: "cubic-bezier(0.2, 0, 0, 1)",
			distance: "0px",
			from: "0px 0px 0px rgb(0 0 0 / 0)",
			to: "0px 0px 0px rgb(0 0 0 / 0)"
		},
		surface: {
			duration: "200ms",
			easing: "cubic-bezier(0.2, 0, 0, 1)",
			distance: "4px",
			from: "0px 0px 0px rgb(0 0 0 / 0)",
			to: {
				light: "2px 4px 16px rgb(0 0 0 / 0.14)",
				dark: "2px 4px 16px rgb(0 0 0 / 0.4)"
			}
		},
		swell: {
			duration: "250ms",
			easing: "cubic-bezier(0.2, 0, 0, 1)",
			distance: "16px",
			from: "0px 0px 0px rgb(0 0 0 / 0)",
			to: {
				light: "5px 9px 40px rgb(0 0 0 / 0.182)",
				dark: "5px 9px 40px rgb(0 0 0 / 0.52)"
			}
		},
		settle: {
			duration: "150ms",
			easing: "cubic-bezier(0.4, 0, 1, 1)",
			distance: "4px",
			from: {
				light: "2px 4px 16px rgb(0 0 0 / 0.14)",
				dark: "2px 4px 16px rgb(0 0 0 / 0.4)"
			},
			to: "0px 0px 0px rgb(0 0 0 / 0)"
		},
		current: {
			duration: "200ms",
			easing: "cubic-bezier(0.4, 0, 0.2, 1)",
			distance: "0px",
			from: "0px 0px 0px rgb(0 0 0 / 0)",
			to: "0px 0px 0px rgb(0 0 0 / 0)"
		}
	},
	"motion-instant": { duration: "0ms" },
	"motion-linear": { easing: "cubic-bezier(0, 0, 1, 1)" },
	"motion-ambient": { duration: "12000ms" },
	opacity: { scrim: {
		light: "40%",
		dark: "64%"
	} },
	rhythm: {
		tight: {
			sp: "12px",
			tablet: "16px",
			pc: "16px",
			wide: "16px"
		},
		group: {
			sp: "52px",
			tablet: "52px",
			pc: "64px",
			wide: "64px"
		},
		lead: {
			sp: "84px",
			tablet: "104px",
			pc: "104px",
			wide: "104px"
		},
		section: {
			sp: "136px",
			tablet: "168px",
			pc: "220px",
			wide: "220px"
		}
	},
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
		inner: "4px",
		drawer: "16px",
		"menu-button": "12px"
	},
	size: {
		indicator: "3px",
		"control-xs": "36px",
		"control-s": "36px",
		"control-m": "48px",
		"control-l": "48px",
		"control-item": "44px",
		"icon-xs": "16px",
		"icon-s": "16px",
		"icon-m": "20px",
		"icon-l": "24px",
		"drawer-width": "360px",
		"dialog-width": "560px",
		"hero-height": "88vh",
		"hero-max-height": "960px",
		"footer-column-min": "140px",
		"effect-glow": "280px",
		"effect-afterglow": "200px",
		"effect-reveal": "170px",
		"effect-reveal-trail": "120px",
		"card-plain-row-gap": {
			sp: "32px",
			tablet: "32px",
			pc: "40px",
			wide: "40px"
		},
		"line-surface": "1px",
		"line-rule": "1px",
		"control-focus-offset": "-1px",
		"field-error-icon": "0px",
		"header-gap": "16px",
		"header-actions-gap": "8px",
		"header-button-padding": "16px",
		"menu-button": "48px",
		"footer-link-column-min": "0px",
		"card-padding": "24px",
		"banner-stack-gap": "0px",
		"calendar-error-dot-hole": "0%"
	},
	space: {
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
		"display-xl": {
			size: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			},
			"line-height": 1.2,
			weight: 700
		},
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
		"headline-sm": {
			size: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			},
			"line-height": 1.4,
			weight: 700
		},
		"title-xl": {
			size: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			"line-height": 1.5,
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
		"title-sm": {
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
		"body-xs": {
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
		},
		"label-xs": {
			size: "12px",
			"line-height": 1.4,
			weight: 500
		}
	},
	accordion: { height: "56px" },
	"anchor-nav": { width: "212px" },
	calendar: {
		"target-coarse": "44px",
		"dot-size": "5px",
		"count-size": "0.6875rem",
		"count-gap": "1px"
	},
	"date-grid": {
		"ring-width": "1.5px",
		"row-coarse": "44px"
	},
	"depth-gauge": { tick: "12px" },
	"depth-section": {
		"min-height": "100svh",
		"gauge-room": "48px"
	},
	dialog: {
		edge: "32px",
		"width-s": "400px",
		"width-l": "800px"
	},
	footer: {
		"scene-min": "0.36",
		"scene-max": "0.54",
		"scene-compact": "0.96"
	},
	header: {
		height: "64px",
		"drawer-edge": "48px",
		"menu-button-min-width": "7.75em",
		"mist-menu-button-min-width": "8.5em",
		"menu-button-icon-size": "48px",
		"ocean-height": "56px"
	},
	hero: {
		"ocean-height": "100svh",
		"ocean-min-height": "560px",
		"mist-text-width": "32rem",
		"mist-title-compact-size": "40px"
	},
	kasumi: {
		"text-width": "32rem",
		"media-width": "48rem",
		"layer-min-height": "88svh",
		"layer-short-min-height": "56svh"
	},
	"nav-rail": {
		width: "168px",
		"compact-width": "84px"
	},
	prose: { measure: "40rem" },
	sheet: {
		width: "400px",
		edge: "48px",
		"bottom-max-width": "800px",
		"grabber-width": "36px",
		"grabber-height": "4px",
		"grabber-area": "24px",
		"sink-easing": "linear(0, 0.07, 0.223, 0.401, 0.569, 0.711, 0.822, 0.902, 0.956, 0.99, 1.009, 1.018, 1.02, 1.019, 1.016, 1.012, 1.009, 1.006, 1.004, 1.002, 1.001, 1, 1, 1, 1)",
		"rise-easing": "cubic-bezier(0.05, 0.7, 0.1, 1)"
	},
	switch: {
		travel: "12px",
		"thumb-gap": "2px"
	},
	table: { "row-header-min-width": "6em" },
	toast: {
		width: "360px",
		peek: "8px",
		"beside-min-width": "280px"
	},
	tooltip: { "max-width": "220px" },
	utakata: {
		blur: "0.18em",
		drift: "0.25em",
		"rise-blur": "0.09em",
		"rise-drift": "0.15em",
		"fit-compact-size": "21cqi"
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
	component: {
		"control-s": "36px",
		"control-m": "48px",
		"control-item": "44px",
		indicator: "3px",
		"drawer-width": "360px",
		"hero-height": "88vh",
		"hero-max-height": "960px",
		"footer-column-min": "140px",
		"effect-glow": "280px",
		"effect-afterglow": "200px",
		"effect-reveal": "170px",
		"effect-reveal-trail": "120px",
		"header-blur": "12px"
	}
}, u = {
	base: {},
	mist: {
		color: {
			primary: {
				fill: {
					light: "#262626",
					dark: "#F1F1F1"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#262626"
				}
			},
			"primary-container": {
				fill: {
					light: "#D4D4D4",
					dark: "#3B3B3B"
				},
				"on-fill": {
					light: "#262626",
					dark: "#F1F1F1"
				}
			},
			secondary: {
				fill: {
					light: "#3B3B3B",
					dark: "#B9B9B9"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#262626"
				}
			},
			"secondary-container": {
				fill: {
					light: "#D4D4D4",
					dark: "#3B3B3B"
				},
				"on-fill": {
					light: "#262626",
					dark: "#F1F1F1"
				}
			},
			"secondary-container-icon": {
				light: "#3B3B3B",
				dark: "#B9B9B9"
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
					dark: "#3B3B3B"
				},
				"on-fill": {
					light: "#262626",
					dark: "#F9F9F9"
				}
			},
			error: {
				fill: {
					light: "#000000",
					dark: "#FFFFFF"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#000000"
				}
			},
			"error-container": {
				fill: {
					light: "#262626",
					dark: "#F1F1F1"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#000000"
				}
			},
			"error-container-icon": {
				light: "#FFFFFF",
				dark: "#000000"
			},
			success: {
				fill: {
					light: "#262626",
					dark: "#F1F1F1"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#262626"
				}
			},
			"success-container": {
				fill: {
					light: "#D4D4D4",
					dark: "#3B3B3B"
				},
				"on-fill": {
					light: "#262626",
					dark: "#F1F1F1"
				}
			},
			"success-container-icon": {
				light: "#262626",
				dark: "#F1F1F1"
			},
			warning: {
				fill: {
					light: "#3B3B3B",
					dark: "#D4D4D4"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#262626"
				}
			},
			"warning-container": {
				fill: {
					light: "#B9B9B9",
					dark: "#9E9E9E"
				},
				"on-fill": {
					light: "#262626",
					dark: "#000000"
				}
			},
			"warning-container-icon": {
				light: "#3B3B3B",
				dark: "#262626"
			},
			data: {
				fill: {
					light: "#6A6A6A",
					dark: "#9E9E9E"
				},
				"on-fill": {
					light: "#FFFFFF",
					dark: "#000000"
				}
			},
			surface: { fill: {
				light: "#FFFFFF",
				dark: "#000000"
			} },
			"surface-container-high": { fill: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
			} },
			"card-fill": {
				light: "#F1F1F1",
				dark: "#262626"
			},
			"on-surface-variant": {
				light: "#6A6A6A",
				dark: "#B9B9B9"
			},
			"outline-variant": {
				light: "#D4D4D4",
				dark: "#262626"
			},
			"outline-disabled": {
				light: "#D4D4D4",
				dark: "#3B3B3B"
			},
			"inverse-primary": {
				light: "#D4D4D4",
				dark: "#3B3B3B"
			},
			"link-visited": {
				light: "#6A6A6A",
				dark: "#B9B9B9"
			},
			"effect-blossom": {
				light: "#9E9E9E",
				dark: "#D4D4D4"
			},
			"effect-ember": {
				light: "#848484",
				dark: "#B9B9B9"
			},
			"effect-sunlight": "#D4D4D4",
			"focus-ring": {
				light: "#262626",
				dark: "#F1F1F1"
			},
			"scene-light": {
				light: "#FFFFFF",
				dark: "#D4D4D4"
			},
			"scene-sky": {
				light: "#F1F1F1",
				dark: "#262626"
			},
			"scene-beam": {
				light: "color-mix(in oklab, #FFFFFF 40%, transparent)",
				dark: "color-mix(in oklab, #D4D4D4 40%, transparent)"
			},
			"scene-dust": {
				light: "color-mix(in oklab, #6A6A6A 40%, transparent)",
				dark: "color-mix(in oklab, #B9B9B9 40%, transparent)"
			},
			"scene-leaf": {
				light: "color-mix(in oklab, #262626 10%, transparent)",
				dark: "color-mix(in oklab, #F1F1F1 10%, transparent)"
			},
			"scene-earth": {
				light: "#F1F1F1",
				dark: "#3B3B3B"
			}
		},
		grid: {
			gutter: {
				sp: "20px",
				tablet: "36px",
				pc: "48px",
				wide: "48px"
			},
			margin: {
				sp: "28px",
				tablet: "56px",
				pc: "104px",
				wide: "104px"
			}
		},
		icon: { "info-fill": "0" },
		material: {
			opacity: {
				light: "94%",
				dark: "80%"
			},
			"edge-color": "transparent",
			edge: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 transparent",
			grain: "none"
		},
		motion: {
			surface: { distance: "2px" },
			swell: { distance: "8px" },
			settle: { distance: "2px" }
		},
		rhythm: {
			tight: {
				sp: "16px",
				tablet: "20px",
				pc: "20px",
				wide: "20px"
			},
			group: {
				sp: "64px",
				tablet: "64px",
				pc: "84px",
				wide: "84px"
			},
			lead: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			},
			section: {
				sp: "168px",
				tablet: "212px",
				pc: "220px",
				wide: "220px"
			}
		},
		shape: {
			"corner-s": "4px",
			"corner-m": "4px",
			"corner-l": "8px",
			card: "4px",
			control: "4px",
			button: "4px",
			drawer: "8px",
			"menu-button": "4px"
		},
		size: {
			"card-plain-row-gap": {
				sp: "64px",
				tablet: "64px",
				pc: "84px",
				wide: "84px"
			},
			"line-surface": "0px",
			"line-rule": "0px",
			"control-focus-offset": "2px",
			"field-error-icon": "16px",
			"footer-link-column-min": "96px",
			"banner-stack-gap": "6px",
			"calendar-error-dot-hole": "45%"
		},
		space: {
			"4xs": "6px",
			"3xs": "12px",
			"2xs": {
				sp: "16px",
				tablet: "20px",
				pc: "20px",
				wide: "20px"
			},
			xs: {
				sp: "24px",
				tablet: "28px",
				pc: "32px",
				wide: "32px"
			},
			s: {
				sp: "40px",
				tablet: "40px",
				pc: "52px",
				wide: "52px"
			},
			m: {
				sp: "64px",
				tablet: "64px",
				pc: "84px",
				wide: "84px"
			},
			l: {
				sp: "84px",
				tablet: "104px",
				pc: "104px",
				wide: "104px"
			},
			xl: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			},
			"2xl": {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			"3xl": {
				sp: "168px",
				tablet: "212px",
				pc: "212px",
				wide: "212px"
			},
			"4xl": "220px",
			component: {
				xs: "6px",
				s: "12px",
				m: "16px",
				l: "20px",
				xl: "28px"
			}
		},
		spacing: {
			"4xs": "6px",
			"3xs": "12px",
			"2xs": {
				sp: "16px",
				tablet: "20px",
				pc: "20px",
				wide: "20px"
			},
			xs: {
				sp: "24px",
				tablet: "28px",
				pc: "32px",
				wide: "32px"
			},
			s: {
				sp: "40px",
				tablet: "40px",
				pc: "52px",
				wide: "52px"
			},
			m: {
				sp: "64px",
				tablet: "64px",
				pc: "84px",
				wide: "84px"
			},
			l: {
				sp: "84px",
				tablet: "104px",
				pc: "104px",
				wide: "104px"
			},
			xl: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			},
			"2xl": {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			"3xl": {
				sp: "168px",
				tablet: "212px",
				pc: "212px",
				wide: "212px"
			},
			"4xl": "220px",
			component: {
				xs: "6px",
				s: "12px",
				m: "16px",
				l: "20px",
				xl: "28px"
			}
		}
	},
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
			"secondary-container-icon": {
				light: "#525152",
				dark: "#B9B9B9"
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
			error: {
				fill: {
					light: "#853E31",
					dark: "#F7A392"
				},
				"on-fill": {
					light: "#FFF9F6",
					dark: "#4E0D05"
				}
			},
			"error-container": {
				fill: {
					light: "#FFEDEA",
					dark: "#69241C"
				},
				"on-fill": {
					light: "#4E0D05",
					dark: "#FFEDEA"
				}
			},
			"error-container-icon": {
				light: "#853E31",
				dark: "#F7A392"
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
			"success-container-icon": {
				light: "#3A5A2F",
				dark: "#9FC390"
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
			"warning-container-icon": {
				light: "#57542E",
				dark: "#DCD5AC"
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
			"card-fill": {
				light: "#FFFFFF",
				dark: "#232724"
			},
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
				dark: "#4F5350"
			},
			"outline-disabled": {
				light: "#D4D4D4",
				dark: "#4F5350"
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
			},
			"scene-light": {
				light: "#D5FBC8",
				dark: "#234318"
			},
			"scene-sky": {
				light: "color-mix(in oklab, #D5FBC8 60%, #F9F9F9)",
				dark: "color-mix(in oklab, #234318 60%, #141614)"
			},
			"scene-beam": {
				light: "color-mix(in oklab, #F7CCAB 22%, #FFFFFF)",
				dark: "color-mix(in oklab, #234318 20%, transparent)"
			},
			"scene-dust": {
				light: "#FFFFFF",
				dark: "color-mix(in oklab, #234318 75%, transparent)"
			},
			"scene-leaf": {
				light: "color-mix(in oklab, #3A5A2F 38%, transparent)",
				dark: "color-mix(in oklab, #9FC390 38%, transparent)"
			},
			"scene-earth": {
				light: "color-mix(in oklab, #3A5A2F 6%, #F1F1F1)",
				dark: "color-mix(in oklab, #9FC390 6%, #383C39)"
			}
		},
		elevation: {
			level1: {
				light: "1px 2px 8px rgb(0 0 0 / 0.09)",
				dark: "1px 2px 8px rgb(0 0 0 / 0.288)"
			},
			level2: {
				light: "4px 7px 32px rgb(0 0 0 / 0.12)",
				dark: "4px 7px 32px rgb(0 0 0 / 0.384)"
			}
		},
		grid: {
			columns: {
				sp: 1,
				tablet: 2,
				pc: 3,
				wide: 6
			},
			gutter: "12px",
			margin: {
				sp: "12px",
				tablet: "16px",
				pc: "24px",
				wide: "24px"
			},
			"max-width": "1600px",
			offset: {
				sp: 0,
				tablet: 0,
				pc: 1,
				wide: 2
			}
		},
		light: { intensity: {
			light: .25,
			dark: .8
		} },
		material: {
			blur: "8px",
			opacity: "92%",
			"edge-color": {
				light: "#FFFFFF",
				dark: "color-mix(in oklab, #F1F1F1 14%, transparent)"
			},
			edge: {
				light: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 #FFFFFF",
				dark: "inset calc(sin(27deg) * 1px) calc(cos(27deg) * 1px) 0 color-mix(in oklab, #F1F1F1 14%, transparent)"
			},
			grain: {
				light: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0 0 0 -0.016'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0 0 0 -0.02'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)",
				dark: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.072 0 0 0 -0.014'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.09 0 0 0 -0.018'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)"
			},
			"scrim-blur": "4px"
		},
		motion: {
			shimmer: { duration: "100ms" },
			surface: {
				duration: "150ms",
				distance: "2px",
				to: {
					light: "1px 2px 8px rgb(0 0 0 / 0.09)",
					dark: "1px 2px 8px rgb(0 0 0 / 0.288)"
				}
			},
			swell: {
				duration: "200ms",
				distance: "8px",
				to: {
					light: "4px 7px 32px rgb(0 0 0 / 0.12)",
					dark: "4px 7px 32px rgb(0 0 0 / 0.384)"
				}
			},
			settle: {
				duration: "100ms",
				distance: "2px",
				from: {
					light: "1px 2px 8px rgb(0 0 0 / 0.09)",
					dark: "1px 2px 8px rgb(0 0 0 / 0.288)"
				}
			},
			current: {
				duration: "150ms",
				easing: "cubic-bezier(0.33, 0.67, 0.67, 1)"
			}
		},
		rhythm: {
			tight: "8px",
			group: "24px",
			lead: "40px",
			section: "64px"
		},
		shape: {
			"corner-s": "4px",
			"corner-m": "6px",
			"corner-l": "8px",
			card: "8px",
			control: "6px",
			button: "6px",
			drawer: "8px",
			"menu-button": "6px"
		},
		size: {
			"control-xs": "24px",
			"control-s": "28px",
			"control-m": "32px",
			"control-l": "40px",
			"control-item": "32px",
			"icon-xs": "12px",
			"icon-s": "14px",
			"icon-m": "16px",
			"icon-l": "20px",
			"card-plain-row-gap": "24px",
			"header-gap": "12px",
			"header-actions-gap": "6px",
			"header-button-padding": "12px",
			"menu-button": "28px",
			"card-padding": "16px"
		},
		space: {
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
			"display-xl": { size: {
				sp: "48px",
				tablet: "48px",
				pc: "64px",
				wide: "64px"
			} },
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
			"headline-sm": {
				size: "20px",
				"line-height": 1.3,
				weight: 600
			},
			"title-xl": {
				size: "18px",
				"line-height": 1.3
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
			"title-sm": {
				size: "15px",
				"line-height": 1.45,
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
			"body-xs": {
				size: "11px",
				"line-height": 1.5
			},
			"label-lg": { size: "14px" },
			"label-md": { size: "13px" },
			"label-sm": { "line-height": 1.3 },
			"label-xs": {
				size: "11px",
				"line-height": 1.3
			}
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
		component: {
			"control-s": "28px",
			"control-m": "32px",
			"control-item": "32px",
			"header-blur": "8px"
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
			"secondary-container-icon": "#9CBDD4",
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
				"on-fill": "#F9F9F9"
			},
			"surface-container-low": {
				fill: "#01293C",
				"on-fill": "#F9F9F9"
			},
			"surface-container": {
				fill: "#1C3F53",
				"on-fill": "#F9F9F9"
			},
			"surface-container-high": { fill: "#365769" },
			"surface-overlay": {
				fill: "#1C3F53",
				"on-fill": "#F9F9F9"
			},
			"card-fill": "#011321",
			"inverse-surface": {
				fill: "#E3F4FE",
				"on-fill": "#01293C"
			},
			"on-surface-variant": "#9CBDD4",
			outline: "#81A2B9",
			"outline-variant": "#365769",
			"outline-disabled": "#365769",
			"table-stripe": "#01293C",
			"inverse-primary": "#345765",
			"effect-blossom": "#FEC2F6",
			"effect-sunlight": "#FFEDDF",
			"focus-ring": "#B3DAEC",
			"scene-light": "#B1DDD9",
			"scene-sky": "color-mix(in oklab, #19404E 70%, #011321)",
			"scene-beam": "color-mix(in oklab, #B1DDD9 7%, transparent)",
			"scene-dust": "color-mix(in oklab, #B1DDD9 75%, transparent)",
			"scene-leaf": "color-mix(in oklab, #011321 70%, transparent)",
			"scene-earth": "#011321",
			"scene-glint": "#F9F9F9"
		},
		elevation: {
			level1: "1px 4px 24px rgb(0 0 0 / 0.28)",
			level2: "1px 10px 60px rgb(0 0 0 / 0.364)"
		},
		"font-feature": { heading: "\"palt\"" },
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
		"letter-spacing": { heading: "0.04em" },
		light: {
			angle: "8deg",
			intensity: .7,
			softness: 1.5
		},
		material: {
			blur: "20px",
			opacity: "78%",
			"edge-color": "color-mix(in oklab, #B1DDD9 36%, transparent)",
			edge: "inset calc(sin(8deg) * 1px) calc(cos(8deg) * 1px) 0 color-mix(in oklab, #B1DDD9 36%, transparent)",
			grain: "image-set(url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.202 0 0 0 -0.112'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 1x, url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280' viewBox='0 0 140 140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0.252 0 0 0 -0.14'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23g)'/%3E%3C/svg%3E\") 2x)",
			"scrim-blur": "6px"
		},
		motion: {
			shimmer: { duration: "200ms" },
			surface: {
				duration: "400ms",
				easing: "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)",
				distance: "8px",
				to: "1px 4px 24px rgb(0 0 0 / 0.28)"
			},
			swell: {
				duration: "600ms",
				easing: "cubic-bezier(0.05, 0.7, 0.1, 1)",
				distance: "24px",
				to: "1px 10px 60px rgb(0 0 0 / 0.364)"
			},
			settle: {
				duration: "300ms",
				easing: "cubic-bezier(0.16, 0, 0.42, 0.32)",
				distance: "8px",
				from: "1px 4px 24px rgb(0 0 0 / 0.28)"
			},
			current: {
				duration: "400ms",
				easing: "cubic-bezier(0.45, 0, 0.25, 1)"
			}
		},
		"motion-ambient": { duration: "15000ms" },
		rhythm: {
			tight: {
				sp: "8px",
				tablet: "12px",
				pc: "12px",
				wide: "12px"
			},
			lead: {
				sp: "104px",
				tablet: "104px",
				pc: "136px",
				wide: "136px"
			},
			section: {
				sp: "168px",
				tablet: "212px",
				pc: "220px",
				wide: "220px"
			}
		},
		shape: {
			"corner-m": "16px",
			"corner-l": "24px",
			card: "24px",
			drawer: "24px",
			"menu-button": "16px"
		},
		space: {
			"3xs": {
				sp: "6px",
				tablet: "6px",
				pc: "8px",
				wide: "8px"
			},
			"2xs": {
				sp: "8px",
				tablet: "12px",
				pc: "12px",
				wide: "12px"
			},
			l: {
				sp: "84px",
				tablet: "84px",
				pc: "96px",
				wide: "96px"
			},
			xl: {
				sp: "104px",
				tablet: "104px",
				pc: "136px",
				wide: "136px"
			},
			"2xl": {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			"3xl": {
				sp: "168px",
				tablet: "212px",
				pc: "212px",
				wide: "212px"
			}
		},
		typescale: {
			headline: {
				size: {
					sp: "24px",
					tablet: "40px",
					pc: "40px",
					wide: "40px"
				},
				weight: 500
			},
			"headline-sm": {
				size: {
					sp: "24px",
					tablet: "40px",
					pc: "40px",
					wide: "40px"
				},
				weight: 500
			},
			"title-xl": { weight: 500 },
			"title-lg": { weight: 500 },
			"title-md": { weight: 500 },
			"title-sm": { weight: 500 },
			"body-md": { size: {
				sp: "16px",
				tablet: "18px",
				pc: "18px",
				wide: "18px"
			} }
		},
		spacing: {
			"3xs": {
				sp: "6px",
				tablet: "6px",
				pc: "8px",
				wide: "8px"
			},
			"2xs": {
				sp: "8px",
				tablet: "12px",
				pc: "12px",
				wide: "12px"
			},
			l: {
				sp: "84px",
				tablet: "84px",
				pc: "96px",
				wide: "96px"
			},
			xl: {
				sp: "104px",
				tablet: "104px",
				pc: "136px",
				wide: "136px"
			},
			"2xl": {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			"3xl": {
				sp: "168px",
				tablet: "212px",
				pc: "212px",
				wide: "212px"
			}
		},
		component: { "header-blur": "20px" }
	}
}, d = {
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
		"secondary-container-icon": "var(--nf-color-secondary-container-icon)",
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
		"error-container-icon": "var(--nf-color-error-container-icon)",
		success: {
			fill: "var(--nf-color-success-fill)",
			"on-fill": "var(--nf-color-success-on-fill)"
		},
		"success-container": {
			fill: "var(--nf-color-success-container-fill)",
			"on-fill": "var(--nf-color-success-container-on-fill)"
		},
		"success-container-icon": "var(--nf-color-success-container-icon)",
		warning: {
			fill: "var(--nf-color-warning-fill)",
			"on-fill": "var(--nf-color-warning-on-fill)"
		},
		"warning-container": {
			fill: "var(--nf-color-warning-container-fill)",
			"on-fill": "var(--nf-color-warning-container-on-fill)"
		},
		"warning-container-icon": "var(--nf-color-warning-container-icon)",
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
		"card-fill": "var(--nf-color-card-fill)",
		"inverse-surface": {
			fill: "var(--nf-color-inverse-surface-fill)",
			"on-fill": "var(--nf-color-inverse-surface-on-fill)"
		},
		"on-surface-variant": "var(--nf-color-on-surface-variant)",
		outline: "var(--nf-color-outline)",
		"outline-variant": "var(--nf-color-outline-variant)",
		"outline-disabled": "var(--nf-color-outline-disabled)",
		"table-stripe": "var(--nf-color-table-stripe)",
		"inverse-primary": "var(--nf-color-inverse-primary)",
		"link-visited": "var(--nf-color-link-visited)",
		scrim: "var(--nf-color-scrim)",
		"effect-blossom": "var(--nf-color-effect-blossom)",
		"effect-ember": "var(--nf-color-effect-ember)",
		"effect-sunlight": "var(--nf-color-effect-sunlight)",
		"focus-ring": "var(--nf-color-focus-ring)",
		"scene-light": "var(--nf-color-scene-light)",
		"scene-sky": "var(--nf-color-scene-sky)",
		"scene-beam": "var(--nf-color-scene-beam)",
		"scene-dust": "var(--nf-color-scene-dust)",
		"scene-leaf": "var(--nf-color-scene-leaf)",
		"scene-earth": "var(--nf-color-scene-earth)",
		"scene-glint": "var(--nf-color-scene-glint)"
	},
	elevation: {
		level0: "var(--nf-elevation-level0)",
		level1: "var(--nf-elevation-level1)",
		level2: "var(--nf-elevation-level2)"
	},
	"font-family": { base: "var(--nf-font-family-base)" },
	"font-feature": { heading: "var(--nf-font-feature-heading)" },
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
		"max-width": "var(--nf-grid-max-width)",
		offset: "var(--nf-grid-offset)"
	},
	icon: {
		weight: "var(--nf-icon-weight)",
		"line-cap": "var(--nf-icon-line-cap)",
		"line-join": "var(--nf-icon-line-join)",
		"info-fill": "var(--nf-icon-info-fill)"
	},
	layer: {
		sticky: "var(--nf-layer-sticky)",
		header: "var(--nf-layer-header)",
		overlay: "var(--nf-layer-overlay)",
		dialog: "var(--nf-layer-dialog)",
		popover: "var(--nf-layer-popover)"
	},
	"letter-spacing": {
		tight: "var(--nf-letter-spacing-tight)",
		normal: "var(--nf-letter-spacing-normal)",
		wide: "var(--nf-letter-spacing-wide)",
		wider: "var(--nf-letter-spacing-wider)",
		widest: "var(--nf-letter-spacing-widest)",
		heading: "var(--nf-letter-spacing-heading)"
	},
	light: {
		angle: "var(--nf-light-angle)",
		intensity: "var(--nf-light-intensity)",
		softness: "var(--nf-light-softness)"
	},
	material: {
		blur: "var(--nf-material-blur)",
		opacity: "var(--nf-material-opacity)",
		"edge-color": "var(--nf-material-edge-color)",
		edge: "var(--nf-material-edge)",
		grain: "var(--nf-material-grain)",
		"scrim-blur": "var(--nf-material-scrim-blur)"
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
	"motion-instant": { duration: "var(--nf-motion-instant-duration)" },
	"motion-linear": { easing: "var(--nf-motion-linear-easing)" },
	"motion-ambient": { duration: "var(--nf-motion-ambient-duration)" },
	opacity: { scrim: "var(--nf-opacity-scrim)" },
	rhythm: {
		tight: "var(--nf-rhythm-tight)",
		group: "var(--nf-rhythm-group)",
		lead: "var(--nf-rhythm-lead)",
		section: "var(--nf-rhythm-section)"
	},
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
		inner: "var(--nf-shape-inner)",
		drawer: "var(--nf-shape-drawer)",
		"menu-button": "var(--nf-shape-menu-button)"
	},
	size: {
		indicator: "var(--nf-size-indicator)",
		"control-xs": "var(--nf-size-control-xs)",
		"control-s": "var(--nf-size-control-s)",
		"control-m": "var(--nf-size-control-m)",
		"control-l": "var(--nf-size-control-l)",
		"control-item": "var(--nf-size-control-item)",
		"icon-xs": "var(--nf-size-icon-xs)",
		"icon-s": "var(--nf-size-icon-s)",
		"icon-m": "var(--nf-size-icon-m)",
		"icon-l": "var(--nf-size-icon-l)",
		"drawer-width": "var(--nf-size-drawer-width)",
		"dialog-width": "var(--nf-size-dialog-width)",
		"hero-height": "var(--nf-size-hero-height)",
		"hero-max-height": "var(--nf-size-hero-max-height)",
		"footer-column-min": "var(--nf-size-footer-column-min)",
		"effect-glow": "var(--nf-size-effect-glow)",
		"effect-afterglow": "var(--nf-size-effect-afterglow)",
		"effect-reveal": "var(--nf-size-effect-reveal)",
		"effect-reveal-trail": "var(--nf-size-effect-reveal-trail)",
		"card-plain-row-gap": "var(--nf-size-card-plain-row-gap)",
		"line-surface": "var(--nf-size-line-surface)",
		"line-rule": "var(--nf-size-line-rule)",
		"control-focus-offset": "var(--nf-size-control-focus-offset)",
		"field-error-icon": "var(--nf-size-field-error-icon)",
		"header-gap": "var(--nf-size-header-gap)",
		"header-actions-gap": "var(--nf-size-header-actions-gap)",
		"header-button-padding": "var(--nf-size-header-button-padding)",
		"menu-button": "var(--nf-size-menu-button)",
		"footer-link-column-min": "var(--nf-size-footer-link-column-min)",
		"card-padding": "var(--nf-size-card-padding)",
		"banner-stack-gap": "var(--nf-size-banner-stack-gap)",
		"calendar-error-dot-hole": "var(--nf-size-calendar-error-dot-hole)"
	},
	space: {
		"4xs": "var(--nf-space-4xs)",
		"3xs": "var(--nf-space-3xs)",
		"2xs": "var(--nf-space-2xs)",
		xs: "var(--nf-space-xs)",
		s: "var(--nf-space-s)",
		m: "var(--nf-space-m)",
		l: "var(--nf-space-l)",
		xl: "var(--nf-space-xl)",
		"2xl": "var(--nf-space-2xl)",
		"3xl": "var(--nf-space-3xl)",
		"4xl": "var(--nf-space-4xl)",
		component: {
			xs: "var(--nf-space-component-xs)",
			s: "var(--nf-space-component-s)",
			m: "var(--nf-space-component-m)",
			l: "var(--nf-space-component-l)",
			xl: "var(--nf-space-component-xl)"
		}
	},
	typescale: {
		"display-xl": {
			size: "var(--nf-typescale-display-xl-size)",
			"line-height": "var(--nf-typescale-display-xl-line-height)",
			weight: "var(--nf-typescale-display-xl-weight)"
		},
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
		"headline-sm": {
			size: "var(--nf-typescale-headline-sm-size)",
			"line-height": "var(--nf-typescale-headline-sm-line-height)",
			weight: "var(--nf-typescale-headline-sm-weight)"
		},
		"title-xl": {
			size: "var(--nf-typescale-title-xl-size)",
			"line-height": "var(--nf-typescale-title-xl-line-height)",
			weight: "var(--nf-typescale-title-xl-weight)"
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
		"title-sm": {
			size: "var(--nf-typescale-title-sm-size)",
			"line-height": "var(--nf-typescale-title-sm-line-height)",
			weight: "var(--nf-typescale-title-sm-weight)"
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
		"body-xs": {
			size: "var(--nf-typescale-body-xs-size)",
			"line-height": "var(--nf-typescale-body-xs-line-height)",
			weight: "var(--nf-typescale-body-xs-weight)"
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
		},
		"label-xs": {
			size: "var(--nf-typescale-label-xs-size)",
			"line-height": "var(--nf-typescale-label-xs-line-height)",
			weight: "var(--nf-typescale-label-xs-weight)"
		}
	},
	accordion: { height: "var(--nf-accordion-height)" },
	"anchor-nav": { width: "var(--nf-anchor-nav-width)" },
	calendar: {
		"target-coarse": "var(--nf-calendar-target-coarse)",
		"dot-size": "var(--nf-calendar-dot-size)",
		"count-size": "var(--nf-calendar-count-size)",
		"count-gap": "var(--nf-calendar-count-gap)"
	},
	"date-grid": {
		"ring-width": "var(--nf-date-grid-ring-width)",
		"row-coarse": "var(--nf-date-grid-row-coarse)"
	},
	"depth-gauge": { tick: "var(--nf-depth-gauge-tick)" },
	"depth-section": {
		"min-height": "var(--nf-depth-section-min-height)",
		"gauge-room": "var(--nf-depth-section-gauge-room)"
	},
	dialog: {
		edge: "var(--nf-dialog-edge)",
		"width-s": "var(--nf-dialog-width-s)",
		"width-l": "var(--nf-dialog-width-l)"
	},
	footer: {
		"scene-min": "var(--nf-footer-scene-min)",
		"scene-max": "var(--nf-footer-scene-max)",
		"scene-compact": "var(--nf-footer-scene-compact)"
	},
	header: {
		height: "var(--nf-header-height)",
		"drawer-edge": "var(--nf-header-drawer-edge)",
		"menu-button-min-width": "var(--nf-header-menu-button-min-width)",
		"mist-menu-button-min-width": "var(--nf-header-mist-menu-button-min-width)",
		"menu-button-icon-size": "var(--nf-header-menu-button-icon-size)",
		"ocean-height": "var(--nf-header-ocean-height)"
	},
	hero: {
		"ocean-height": "var(--nf-hero-ocean-height)",
		"ocean-min-height": "var(--nf-hero-ocean-min-height)",
		"mist-text-width": "var(--nf-hero-mist-text-width)",
		"mist-title-compact-size": "var(--nf-hero-mist-title-compact-size)"
	},
	kasumi: {
		"text-width": "var(--nf-kasumi-text-width)",
		"media-width": "var(--nf-kasumi-media-width)",
		"layer-min-height": "var(--nf-kasumi-layer-min-height)",
		"layer-short-min-height": "var(--nf-kasumi-layer-short-min-height)"
	},
	"nav-rail": {
		width: "var(--nf-nav-rail-width)",
		"compact-width": "var(--nf-nav-rail-compact-width)"
	},
	prose: { measure: "var(--nf-prose-measure)" },
	sheet: {
		width: "var(--nf-sheet-width)",
		edge: "var(--nf-sheet-edge)",
		"bottom-max-width": "var(--nf-sheet-bottom-max-width)",
		"grabber-width": "var(--nf-sheet-grabber-width)",
		"grabber-height": "var(--nf-sheet-grabber-height)",
		"grabber-area": "var(--nf-sheet-grabber-area)",
		"sink-easing": "var(--nf-sheet-sink-easing)",
		"rise-easing": "var(--nf-sheet-rise-easing)"
	},
	switch: {
		travel: "var(--nf-switch-travel)",
		"thumb-gap": "var(--nf-switch-thumb-gap)"
	},
	table: { "row-header-min-width": "var(--nf-table-row-header-min-width)" },
	toast: {
		width: "var(--nf-toast-width)",
		peek: "var(--nf-toast-peek)",
		"beside-min-width": "var(--nf-toast-beside-min-width)"
	},
	tooltip: { "max-width": "var(--nf-tooltip-max-width)" },
	utakata: {
		blur: "var(--nf-utakata-blur)",
		drift: "var(--nf-utakata-drift)",
		"rise-blur": "var(--nf-utakata-rise-blur)",
		"rise-drift": "var(--nf-utakata-rise-drift)",
		"fit-compact-size": "var(--nf-utakata-fit-compact-size)"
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
	component: {
		"control-s": "var(--nf-component-control-s)",
		"control-m": "var(--nf-component-control-m)",
		"control-item": "var(--nf-component-control-item)",
		indicator: "var(--nf-component-indicator)",
		"drawer-width": "var(--nf-component-drawer-width)",
		"hero-height": "var(--nf-component-hero-height)",
		"hero-max-height": "var(--nf-component-hero-max-height)",
		"footer-column-min": "var(--nf-component-footer-column-min)",
		"effect-glow": "var(--nf-component-effect-glow)",
		"effect-afterglow": "var(--nf-component-effect-afterglow)",
		"effect-reveal": "var(--nf-component-effect-reveal)",
		"effect-reveal-trail": "var(--nf-component-effect-reveal-trail)",
		"header-blur": "var(--nf-component-header-blur)"
	}
}, f = [
	{
		name: "--color-nf-primary",
		source: "--nf-color-primary-fill",
		token: "color.primary.fill",
		values: {
			base: {
				light: "#211E55",
				dark: "#DBCEFF"
			},
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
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
			mist: {
				light: "#FFFFFF",
				dark: "#262626"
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
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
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
			mist: {
				light: "#3B3B3B",
				dark: "#B9B9B9"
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
			mist: {
				light: "#FFFFFF",
				dark: "#262626"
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
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#F4FAFF"
		}
	},
	{
		name: "--color-nf-secondary-container-icon",
		source: "--nf-color-secondary-container-icon",
		token: "color.secondary-container-icon",
		values: {
			base: {
				light: "#3A5477",
				dark: "#BCD6FD"
			},
			mist: {
				light: "#3B3B3B",
				dark: "#B9B9B9"
			},
			moss: {
				light: "#525152",
				dark: "#B9B9B9"
			},
			ocean: "#9CBDD4"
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
			mist: {
				light: "#3B3B3B",
				dark: "#D4D4D4"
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
			mist: {
				light: "#F9F9F9",
				dark: "#262626"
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
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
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
			mist: {
				light: "#262626",
				dark: "#F9F9F9"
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
			mist: {
				light: "#000000",
				dark: "#FFFFFF"
			},
			moss: {
				light: "#853E31",
				dark: "#F7A392"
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
			mist: {
				light: "#FFFFFF",
				dark: "#000000"
			},
			moss: {
				light: "#FFF9F6",
				dark: "#4E0D05"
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#FFEDEA",
				dark: "#69241C"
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
			mist: {
				light: "#FFFFFF",
				dark: "#000000"
			},
			moss: {
				light: "#4E0D05",
				dark: "#FFEDEA"
			},
			ocean: "#FFECEE"
		}
	},
	{
		name: "--color-nf-error-container-icon",
		source: "--nf-color-error-container-icon",
		token: "color.error-container-icon",
		values: {
			base: {
				light: "#893749",
				dark: "#FFC7CE"
			},
			mist: {
				light: "#FFFFFF",
				dark: "#000000"
			},
			moss: {
				light: "#853E31",
				dark: "#F7A392"
			},
			ocean: "#FFC7CE"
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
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
			mist: {
				light: "#FFFFFF",
				dark: "#262626"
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
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#0E2C00",
				dark: "#D5FBC8"
			},
			ocean: "#CCFBE2"
		}
	},
	{
		name: "--color-nf-success-container-icon",
		source: "--nf-color-success-container-icon",
		token: "color.success-container-icon",
		values: {
			base: {
				light: "#315B46",
				dark: "#B0DFC6"
			},
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#3A5A2F",
				dark: "#9FC390"
			},
			ocean: "#B0DFC6"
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
			mist: {
				light: "#3B3B3B",
				dark: "#D4D4D4"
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
			mist: {
				light: "#FFFFFF",
				dark: "#262626"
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
			mist: {
				light: "#B9B9B9",
				dark: "#9E9E9E"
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
			mist: {
				light: "#262626",
				dark: "#000000"
			},
			moss: {
				light: "#292601",
				dark: "#F8F2C6"
			},
			ocean: "#FFEDDF"
		}
	},
	{
		name: "--color-nf-warning-container-icon",
		source: "--nf-color-warning-container-icon",
		token: "color.warning-container-icon",
		values: {
			base: {
				light: "#6B4B2F",
				dark: "#F7CCAB"
			},
			mist: {
				light: "#3B3B3B",
				dark: "#262626"
			},
			moss: {
				light: "#57542E",
				dark: "#DCD5AC"
			},
			ocean: "#F7CCAB"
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
			mist: {
				light: "#6A6A6A",
				dark: "#9E9E9E"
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
			mist: {
				light: "#FFFFFF",
				dark: "#000000"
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
			mist: {
				light: "#FFFFFF",
				dark: "#000000"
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#F9F9F9"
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
			mist: {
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#F9F9F9"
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
			mist: {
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#F9F9F9"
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
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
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
			mist: {
				light: "#262626",
				dark: "#F9F9F9"
			},
			moss: {
				light: "#262626",
				dark: "#F9F9F9"
			},
			ocean: "#F9F9F9"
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
			mist: {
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			ocean: "#F9F9F9"
		}
	},
	{
		name: "--color-nf-card-fill",
		source: "--nf-color-card-fill",
		token: "color.card-fill",
		values: {
			base: {
				light: "#FFFFFF",
				dark: "#151011"
			},
			mist: {
				light: "#F1F1F1",
				dark: "#262626"
			},
			moss: {
				light: "#FFFFFF",
				dark: "#232724"
			},
			ocean: "#011321"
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
			mist: {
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
			mist: {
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
			mist: {
				light: "#6A6A6A",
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
			mist: {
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
			mist: {
				light: "#D4D4D4",
				dark: "#262626"
			},
			moss: {
				light: "#D4D4D4",
				dark: "#4F5350"
			},
			ocean: "#365769"
		}
	},
	{
		name: "--color-nf-outline-disabled",
		source: "--nf-color-outline-disabled",
		token: "color.outline-disabled",
		values: {
			base: {
				light: "#D4D4D4",
				dark: "#525152"
			},
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
			},
			moss: {
				light: "#D4D4D4",
				dark: "#4F5350"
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
			mist: {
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
			mist: {
				light: "#D4D4D4",
				dark: "#3B3B3B"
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
			mist: {
				light: "#6A6A6A",
				dark: "#B9B9B9"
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
			mist: "#000000",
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
			mist: {
				light: "#262626",
				dark: "#F1F1F1"
			},
			moss: {
				light: "#3A5A2F",
				dark: "#9FC390"
			},
			ocean: "#B3DAEC"
		}
	},
	{
		name: "--text-nf-display-xl",
		source: "--nf-typescale-display-xl-size",
		token: "typescale.display-xl.size",
		values: {
			base: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			},
			mist: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			},
			moss: {
				sp: "48px",
				tablet: "48px",
				pc: "64px",
				wide: "64px"
			},
			ocean: {
				sp: "64px",
				tablet: "96px",
				pc: "192px",
				wide: "192px"
			}
		}
	},
	{
		name: "--text-nf-display-xl--line-height",
		source: "--nf-typescale-display-xl-line-height",
		token: "typescale.display-xl.line-height",
		values: {
			base: 1.2,
			mist: 1.2,
			moss: 1.2,
			ocean: 1.2
		}
	},
	{
		name: "--text-nf-display-xl--font-weight",
		source: "--nf-typescale-display-xl-weight",
		token: "typescale.display-xl.weight",
		values: {
			base: 700,
			mist: 700,
			moss: 700,
			ocean: 700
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
			mist: {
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
			mist: 1.2,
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
			mist: 700,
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
			mist: {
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
			mist: 1.2,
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
			mist: 700,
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
			mist: {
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
			mist: 1.2,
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
			mist: 700,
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
			mist: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			},
			moss: "24px",
			ocean: {
				sp: "24px",
				tablet: "40px",
				pc: "40px",
				wide: "40px"
			}
		}
	},
	{
		name: "--text-nf-headline--line-height",
		source: "--nf-typescale-headline-line-height",
		token: "typescale.headline.line-height",
		values: {
			base: 1.4,
			mist: 1.4,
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
			mist: 700,
			moss: 600,
			ocean: 500
		}
	},
	{
		name: "--text-nf-headline-sm",
		source: "--nf-typescale-headline-sm-size",
		token: "typescale.headline-sm.size",
		values: {
			base: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			},
			mist: {
				sp: "24px",
				tablet: "32px",
				pc: "32px",
				wide: "32px"
			},
			moss: "20px",
			ocean: {
				sp: "24px",
				tablet: "40px",
				pc: "40px",
				wide: "40px"
			}
		}
	},
	{
		name: "--text-nf-headline-sm--line-height",
		source: "--nf-typescale-headline-sm-line-height",
		token: "typescale.headline-sm.line-height",
		values: {
			base: 1.4,
			mist: 1.4,
			moss: 1.3,
			ocean: 1.4
		}
	},
	{
		name: "--text-nf-headline-sm--font-weight",
		source: "--nf-typescale-headline-sm-weight",
		token: "typescale.headline-sm.weight",
		values: {
			base: 700,
			mist: 700,
			moss: 600,
			ocean: 500
		}
	},
	{
		name: "--text-nf-title-xl",
		source: "--nf-typescale-title-xl-size",
		token: "typescale.title-xl.size",
		values: {
			base: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			mist: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			moss: "18px",
			ocean: {
				sp: "21px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			}
		}
	},
	{
		name: "--text-nf-title-xl--line-height",
		source: "--nf-typescale-title-xl-line-height",
		token: "typescale.title-xl.line-height",
		values: {
			base: 1.5,
			mist: 1.5,
			moss: 1.3,
			ocean: 1.5
		}
	},
	{
		name: "--text-nf-title-xl--font-weight",
		source: "--nf-typescale-title-xl-weight",
		token: "typescale.title-xl.weight",
		values: {
			base: 700,
			mist: 700,
			moss: 700,
			ocean: 500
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
			mist: {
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
			mist: 1.5,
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
			mist: 700,
			moss: 700,
			ocean: 500
		}
	},
	{
		name: "--text-nf-title-md",
		source: "--nf-typescale-title-md-size",
		token: "typescale.title-md.size",
		values: {
			base: "21px",
			mist: "21px",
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
			mist: 1.5,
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
			mist: 700,
			moss: 600,
			ocean: 500
		}
	},
	{
		name: "--text-nf-title-sm",
		source: "--nf-typescale-title-sm-size",
		token: "typescale.title-sm.size",
		values: {
			base: "21px",
			mist: "21px",
			moss: "15px",
			ocean: "21px"
		}
	},
	{
		name: "--text-nf-title-sm--line-height",
		source: "--nf-typescale-title-sm-line-height",
		token: "typescale.title-sm.line-height",
		values: {
			base: 1.5,
			mist: 1.5,
			moss: 1.45,
			ocean: 1.5
		}
	},
	{
		name: "--text-nf-title-sm--font-weight",
		source: "--nf-typescale-title-sm-weight",
		token: "typescale.title-sm.weight",
		values: {
			base: 700,
			mist: 700,
			moss: 600,
			ocean: 500
		}
	},
	{
		name: "--text-nf-body-lg",
		source: "--nf-typescale-body-lg-size",
		token: "typescale.body-lg.size",
		values: {
			base: "21px",
			mist: "21px",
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
			mist: 1.7,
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
			mist: 400,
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
			mist: "16px",
			moss: "14px",
			ocean: {
				sp: "16px",
				tablet: "18px",
				pc: "18px",
				wide: "18px"
			}
		}
	},
	{
		name: "--text-nf-body-md--line-height",
		source: "--nf-typescale-body-md-line-height",
		token: "typescale.body-md.line-height",
		values: {
			base: 1.7,
			mist: 1.7,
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
			mist: 400,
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
			mist: "14px",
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
			mist: 1.7,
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
			mist: 400,
			moss: 400,
			ocean: 400
		}
	},
	{
		name: "--text-nf-body-xs",
		source: "--nf-typescale-body-xs-size",
		token: "typescale.body-xs.size",
		values: {
			base: "14px",
			mist: "14px",
			moss: "11px",
			ocean: "14px"
		}
	},
	{
		name: "--text-nf-body-xs--line-height",
		source: "--nf-typescale-body-xs-line-height",
		token: "typescale.body-xs.line-height",
		values: {
			base: 1.7,
			mist: 1.7,
			moss: 1.5,
			ocean: 1.7
		}
	},
	{
		name: "--text-nf-body-xs--font-weight",
		source: "--nf-typescale-body-xs-weight",
		token: "typescale.body-xs.weight",
		values: {
			base: 400,
			mist: 400,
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
			mist: "16px",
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
			mist: 1.4,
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
			mist: 500,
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
			mist: "14px",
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
			mist: 1.4,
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
			mist: 500,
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
			mist: "12px",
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
			mist: 1.4,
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
			mist: 500,
			moss: 500,
			ocean: 500
		}
	},
	{
		name: "--text-nf-label-xs",
		source: "--nf-typescale-label-xs-size",
		token: "typescale.label-xs.size",
		values: {
			base: "12px",
			mist: "12px",
			moss: "11px",
			ocean: "12px"
		}
	},
	{
		name: "--text-nf-label-xs--line-height",
		source: "--nf-typescale-label-xs-line-height",
		token: "typescale.label-xs.line-height",
		values: {
			base: 1.4,
			mist: 1.4,
			moss: 1.3,
			ocean: 1.4
		}
	},
	{
		name: "--text-nf-label-xs--font-weight",
		source: "--nf-typescale-label-xs-weight",
		token: "typescale.label-xs.weight",
		values: {
			base: 500,
			mist: 500,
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
			mist: 400,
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
			mist: 500,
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
			mist: 600,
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
			mist: 700,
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
			mist: "-0.02em",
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
			mist: "0em",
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
			mist: "0.04em",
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
			mist: "0.12em",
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
			mist: "0.2em",
			moss: "0.2em",
			ocean: "0.2em"
		}
	},
	{
		name: "--tracking-nf-heading",
		source: "--nf-letter-spacing-heading",
		token: "letter-spacing.heading",
		values: {
			base: "0em",
			mist: "0em",
			moss: "0em",
			ocean: "0.04em"
		}
	},
	{
		name: "--spacing-nf-control-xs",
		source: "--nf-size-control-xs",
		token: "size.control-xs",
		values: {
			base: "36px",
			mist: "36px",
			moss: "24px",
			ocean: "36px"
		}
	},
	{
		name: "--spacing-nf-control-s",
		source: "--nf-size-control-s",
		token: "size.control-s",
		values: {
			base: "36px",
			mist: "36px",
			moss: "28px",
			ocean: "36px"
		}
	},
	{
		name: "--spacing-nf-control-m",
		source: "--nf-size-control-m",
		token: "size.control-m",
		values: {
			base: "48px",
			mist: "48px",
			moss: "32px",
			ocean: "48px"
		}
	},
	{
		name: "--spacing-nf-control-l",
		source: "--nf-size-control-l",
		token: "size.control-l",
		values: {
			base: "48px",
			mist: "48px",
			moss: "40px",
			ocean: "48px"
		}
	},
	{
		name: "--spacing-nf-control-item",
		source: "--nf-size-control-item",
		token: "size.control-item",
		values: {
			base: "44px",
			mist: "44px",
			moss: "32px",
			ocean: "44px"
		}
	},
	{
		name: "--spacing-nf-icon-xs",
		source: "--nf-size-icon-xs",
		token: "size.icon-xs",
		values: {
			base: "16px",
			mist: "16px",
			moss: "12px",
			ocean: "16px"
		}
	},
	{
		name: "--spacing-nf-icon-s",
		source: "--nf-size-icon-s",
		token: "size.icon-s",
		values: {
			base: "16px",
			mist: "16px",
			moss: "14px",
			ocean: "16px"
		}
	},
	{
		name: "--spacing-nf-icon-m",
		source: "--nf-size-icon-m",
		token: "size.icon-m",
		values: {
			base: "20px",
			mist: "20px",
			moss: "16px",
			ocean: "20px"
		}
	},
	{
		name: "--spacing-nf-icon-l",
		source: "--nf-size-icon-l",
		token: "size.icon-l",
		values: {
			base: "24px",
			mist: "24px",
			moss: "20px",
			ocean: "24px"
		}
	},
	{
		name: "--spacing-nf-control-focus-offset",
		source: "--nf-size-control-focus-offset",
		token: "size.control-focus-offset",
		values: {
			base: "-1px",
			mist: "2px",
			moss: "-1px",
			ocean: "-1px"
		}
	},
	{
		name: "--spacing-nf-4xs",
		source: "--nf-space-4xs",
		token: "space.4xs",
		values: {
			base: "4px",
			mist: "6px",
			moss: "2px",
			ocean: "4px"
		}
	},
	{
		name: "--spacing-nf-3xs",
		source: "--nf-space-3xs",
		token: "space.3xs",
		values: {
			base: "8px",
			mist: "12px",
			moss: "4px",
			ocean: {
				sp: "6px",
				tablet: "6px",
				pc: "8px",
				wide: "8px"
			}
		}
	},
	{
		name: "--spacing-nf-2xs",
		source: "--nf-space-2xs",
		token: "space.2xs",
		values: {
			base: {
				sp: "12px",
				tablet: "16px",
				pc: "16px",
				wide: "16px"
			},
			mist: {
				sp: "16px",
				tablet: "20px",
				pc: "20px",
				wide: "20px"
			},
			moss: "8px",
			ocean: {
				sp: "8px",
				tablet: "12px",
				pc: "12px",
				wide: "12px"
			}
		}
	},
	{
		name: "--spacing-nf-xs",
		source: "--nf-space-xs",
		token: "space.xs",
		values: {
			base: {
				sp: "20px",
				tablet: "24px",
				pc: "24px",
				wide: "24px"
			},
			mist: {
				sp: "24px",
				tablet: "28px",
				pc: "32px",
				wide: "32px"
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
		source: "--nf-space-s",
		token: "space.s",
		values: {
			base: {
				sp: "32px",
				tablet: "32px",
				pc: "40px",
				wide: "40px"
			},
			mist: {
				sp: "40px",
				tablet: "40px",
				pc: "52px",
				wide: "52px"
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
		source: "--nf-space-m",
		token: "space.m",
		values: {
			base: {
				sp: "52px",
				tablet: "52px",
				pc: "64px",
				wide: "64px"
			},
			mist: {
				sp: "64px",
				tablet: "64px",
				pc: "84px",
				wide: "84px"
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
		source: "--nf-space-l",
		token: "space.l",
		values: {
			base: {
				sp: "64px",
				tablet: "84px",
				pc: "84px",
				wide: "84px"
			},
			mist: {
				sp: "84px",
				tablet: "104px",
				pc: "104px",
				wide: "104px"
			},
			moss: "32px",
			ocean: {
				sp: "84px",
				tablet: "84px",
				pc: "96px",
				wide: "96px"
			}
		}
	},
	{
		name: "--spacing-nf-xl",
		source: "--nf-space-xl",
		token: "space.xl",
		values: {
			base: {
				sp: "84px",
				tablet: "104px",
				pc: "104px",
				wide: "104px"
			},
			mist: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			},
			moss: "40px",
			ocean: {
				sp: "104px",
				tablet: "104px",
				pc: "136px",
				wide: "136px"
			}
		}
	},
	{
		name: "--spacing-nf-2xl",
		source: "--nf-space-2xl",
		token: "space.2xl",
		values: {
			base: {
				sp: "104px",
				tablet: "136px",
				pc: "136px",
				wide: "136px"
			},
			mist: {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			moss: "52px",
			ocean: {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			}
		}
	},
	{
		name: "--spacing-nf-3xl",
		source: "--nf-space-3xl",
		token: "space.3xl",
		values: {
			base: {
				sp: "136px",
				tablet: "168px",
				pc: "168px",
				wide: "168px"
			},
			mist: {
				sp: "168px",
				tablet: "212px",
				pc: "212px",
				wide: "212px"
			},
			moss: "64px",
			ocean: {
				sp: "168px",
				tablet: "212px",
				pc: "212px",
				wide: "212px"
			}
		}
	},
	{
		name: "--spacing-nf-4xl",
		source: "--nf-space-4xl",
		token: "space.4xl",
		values: {
			base: {
				sp: "212px",
				tablet: "212px",
				pc: "220px",
				wide: "220px"
			},
			mist: "220px",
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
		source: "--nf-space-component-xs",
		token: "space.component.xs",
		values: {
			base: "4px",
			mist: "6px",
			moss: "4px",
			ocean: "4px"
		}
	},
	{
		name: "--spacing-nf-component-s",
		source: "--nf-space-component-s",
		token: "space.component.s",
		values: {
			base: "8px",
			mist: "12px",
			moss: "6px",
			ocean: "8px"
		}
	},
	{
		name: "--spacing-nf-component-m",
		source: "--nf-space-component-m",
		token: "space.component.m",
		values: {
			base: "12px",
			mist: "16px",
			moss: "8px",
			ocean: "12px"
		}
	},
	{
		name: "--spacing-nf-component-l",
		source: "--nf-space-component-l",
		token: "space.component.l",
		values: {
			base: "16px",
			mist: "20px",
			moss: "12px",
			ocean: "16px"
		}
	},
	{
		name: "--spacing-nf-component-xl",
		source: "--nf-space-component-xl",
		token: "space.component.xl",
		values: {
			base: "24px",
			mist: "28px",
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
			mist: "0px",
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
			mist: "4px",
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
			mist: "4px",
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
			mist: "4px",
			moss: "6px",
			ocean: "16px"
		}
	},
	{
		name: "--radius-nf-l",
		source: "--nf-shape-corner-l",
		token: "shape.corner-l",
		values: {
			base: "16px",
			mist: "8px",
			moss: "8px",
			ocean: "24px"
		}
	},
	{
		name: "--radius-nf-full",
		source: "--nf-shape-corner-full",
		token: "shape.corner-full",
		values: {
			base: "9999px",
			mist: "9999px",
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
			mist: "4px",
			moss: "8px",
			ocean: "24px"
		}
	},
	{
		name: "--radius-nf-control",
		source: "--nf-shape-control",
		token: "shape.control",
		values: {
			base: "8px",
			mist: "4px",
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
			mist: "4px",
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
			mist: "4px",
			moss: "4px",
			ocean: "4px"
		}
	},
	{
		name: "--radius-nf-drawer",
		source: "--nf-shape-drawer",
		token: "shape.drawer",
		values: {
			base: "16px",
			mist: "8px",
			moss: "8px",
			ocean: "24px"
		}
	},
	{
		name: "--radius-nf-menu-button",
		source: "--nf-shape-menu-button",
		token: "shape.menu-button",
		values: {
			base: "12px",
			mist: "4px",
			moss: "6px",
			ocean: "16px"
		}
	},
	{
		name: "--shadow-nf-level0",
		source: "--nf-elevation-level0",
		token: "elevation.level0",
		values: {
			base: "0px 0px 0px rgb(0 0 0 / 0)",
			mist: "0px 0px 0px rgb(0 0 0 / 0)",
			moss: "0px 0px 0px rgb(0 0 0 / 0)",
			ocean: "0px 0px 0px rgb(0 0 0 / 0)"
		}
	},
	{
		name: "--shadow-nf-level1",
		source: "--nf-elevation-level1",
		token: "elevation.level1",
		values: {
			base: {
				light: "2px 4px 16px rgb(0 0 0 / 0.14)",
				dark: "2px 4px 16px rgb(0 0 0 / 0.4)"
			},
			mist: {
				light: "2px 4px 16px rgb(0 0 0 / 0.14)",
				dark: "2px 4px 16px rgb(0 0 0 / 0.4)"
			},
			moss: {
				light: "1px 2px 8px rgb(0 0 0 / 0.09)",
				dark: "1px 2px 8px rgb(0 0 0 / 0.288)"
			},
			ocean: "1px 4px 24px rgb(0 0 0 / 0.28)"
		}
	},
	{
		name: "--shadow-nf-level2",
		source: "--nf-elevation-level2",
		token: "elevation.level2",
		values: {
			base: {
				light: "5px 9px 40px rgb(0 0 0 / 0.182)",
				dark: "5px 9px 40px rgb(0 0 0 / 0.52)"
			},
			mist: {
				light: "5px 9px 40px rgb(0 0 0 / 0.182)",
				dark: "5px 9px 40px rgb(0 0 0 / 0.52)"
			},
			moss: {
				light: "4px 7px 32px rgb(0 0 0 / 0.12)",
				dark: "4px 7px 32px rgb(0 0 0 / 0.384)"
			},
			ocean: "1px 10px 60px rgb(0 0 0 / 0.364)"
		}
	},
	{
		name: "--ease-nf-shimmer",
		source: "--nf-motion-shimmer-easing",
		token: "motion.shimmer.easing",
		values: {
			base: "cubic-bezier(0.2, 0, 0, 1)",
			mist: "cubic-bezier(0.2, 0, 0, 1)",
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
			mist: "cubic-bezier(0.2, 0, 0, 1)",
			moss: "cubic-bezier(0.2, 0, 0, 1)",
			ocean: "linear(0, 0.075, 0.254, 0.476, 0.696, 0.883, 1.023, 1.112, 1.155, 1.162, 1.144, 1.111, 1.075, 1.04, 1.011, 0.991, 0.979, 0.974, 0.974, 0.978, 0.984, 0.99, 0.995, 0.999, 1)"
		}
	},
	{
		name: "--ease-nf-swell",
		source: "--nf-motion-swell-easing",
		token: "motion.swell.easing",
		values: {
			base: "cubic-bezier(0.2, 0, 0, 1)",
			mist: "cubic-bezier(0.2, 0, 0, 1)",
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
			mist: "cubic-bezier(0.4, 0, 1, 1)",
			moss: "cubic-bezier(0.4, 0, 1, 1)",
			ocean: "cubic-bezier(0.16, 0, 0.42, 0.32)"
		}
	},
	{
		name: "--ease-nf-current",
		source: "--nf-motion-current-easing",
		token: "motion.current.easing",
		values: {
			base: "cubic-bezier(0.4, 0, 0.2, 1)",
			mist: "cubic-bezier(0.4, 0, 0.2, 1)",
			moss: "cubic-bezier(0.33, 0.67, 0.67, 1)",
			ocean: "cubic-bezier(0.45, 0, 0.25, 1)"
		}
	},
	{
		name: "--container-nf-grid",
		source: "--nf-grid-max-width",
		token: "grid.max-width",
		values: {
			base: "1200px",
			mist: "1200px",
			moss: "1600px",
			ocean: "1440px"
		}
	},
	{
		name: "--z-index-nf-sticky",
		source: "--nf-layer-sticky",
		token: "layer.sticky",
		values: {
			base: 40,
			mist: 40,
			moss: 40,
			ocean: 40
		}
	},
	{
		name: "--z-index-nf-header",
		source: "--nf-layer-header",
		token: "layer.header",
		values: {
			base: 50,
			mist: 50,
			moss: 50,
			ocean: 50
		}
	},
	{
		name: "--z-index-nf-overlay",
		source: "--nf-layer-overlay",
		token: "layer.overlay",
		values: {
			base: 100,
			mist: 100,
			moss: 100,
			ocean: 100
		}
	},
	{
		name: "--z-index-nf-dialog",
		source: "--nf-layer-dialog",
		token: "layer.dialog",
		values: {
			base: 101,
			mist: 101,
			moss: 101,
			ocean: 101
		}
	},
	{
		name: "--z-index-nf-popover",
		source: "--nf-layer-popover",
		token: "layer.popover",
		values: {
			base: 110,
			mist: 110,
			moss: 110,
			ocean: 110
		}
	}
], p = [
	{
		old: "--nf-spacing-4xs",
		new: "--nf-space-4xs"
	},
	{
		old: "--nf-spacing-3xs",
		new: "--nf-space-3xs"
	},
	{
		old: "--nf-spacing-2xs",
		new: "--nf-space-2xs"
	},
	{
		old: "--nf-spacing-xs",
		new: "--nf-space-xs"
	},
	{
		old: "--nf-spacing-s",
		new: "--nf-space-s"
	},
	{
		old: "--nf-spacing-m",
		new: "--nf-space-m"
	},
	{
		old: "--nf-spacing-l",
		new: "--nf-space-l"
	},
	{
		old: "--nf-spacing-xl",
		new: "--nf-space-xl"
	},
	{
		old: "--nf-spacing-2xl",
		new: "--nf-space-2xl"
	},
	{
		old: "--nf-spacing-3xl",
		new: "--nf-space-3xl"
	},
	{
		old: "--nf-spacing-4xl",
		new: "--nf-space-4xl"
	},
	{
		old: "--nf-spacing-component-xs",
		new: "--nf-space-component-xs"
	},
	{
		old: "--nf-spacing-component-s",
		new: "--nf-space-component-s"
	},
	{
		old: "--nf-spacing-component-m",
		new: "--nf-space-component-m"
	},
	{
		old: "--nf-spacing-component-l",
		new: "--nf-space-component-l"
	},
	{
		old: "--nf-spacing-component-xl",
		new: "--nf-space-component-xl"
	},
	{
		old: "--nf-component-control-s",
		new: "--nf-size-control-s"
	},
	{
		old: "--nf-component-control-m",
		new: "--nf-size-control-m"
	},
	{
		old: "--nf-component-control-item",
		new: "--nf-size-control-item"
	},
	{
		old: "--nf-component-indicator",
		new: "--nf-size-indicator"
	},
	{
		old: "--nf-component-drawer-width",
		new: "--nf-size-drawer-width"
	},
	{
		old: "--nf-component-hero-height",
		new: "--nf-size-hero-height"
	},
	{
		old: "--nf-component-hero-max-height",
		new: "--nf-size-hero-max-height"
	},
	{
		old: "--nf-component-footer-column-min",
		new: "--nf-size-footer-column-min"
	},
	{
		old: "--nf-component-effect-glow",
		new: "--nf-size-effect-glow"
	},
	{
		old: "--nf-component-effect-afterglow",
		new: "--nf-size-effect-afterglow"
	},
	{
		old: "--nf-component-effect-reveal",
		new: "--nf-size-effect-reveal"
	},
	{
		old: "--nf-component-effect-reveal-trail",
		new: "--nf-size-effect-reveal-trail"
	},
	{
		old: "--nf-component-header-blur",
		new: "--nf-material-blur"
	},
	{
		old: "--nf-ref-spacing-2",
		new: "--nf-ref-dimension-2"
	},
	{
		old: "--nf-ref-spacing-4",
		new: "--nf-ref-dimension-4"
	},
	{
		old: "--nf-ref-spacing-6",
		new: "--nf-ref-dimension-6"
	},
	{
		old: "--nf-ref-spacing-8",
		new: "--nf-ref-dimension-8"
	},
	{
		old: "--nf-ref-spacing-12",
		new: "--nf-ref-dimension-12"
	},
	{
		old: "--nf-ref-spacing-16",
		new: "--nf-ref-dimension-16"
	},
	{
		old: "--nf-ref-spacing-20",
		new: "--nf-ref-dimension-20"
	},
	{
		old: "--nf-ref-spacing-24",
		new: "--nf-ref-dimension-24"
	},
	{
		old: "--nf-ref-spacing-32",
		new: "--nf-ref-dimension-32"
	},
	{
		old: "--nf-ref-spacing-40",
		new: "--nf-ref-dimension-40"
	},
	{
		old: "--nf-ref-spacing-52",
		new: "--nf-ref-dimension-52"
	},
	{
		old: "--nf-ref-spacing-64",
		new: "--nf-ref-dimension-64"
	},
	{
		old: "--nf-ref-spacing-84",
		new: "--nf-ref-dimension-84"
	},
	{
		old: "--nf-ref-spacing-104",
		new: "--nf-ref-dimension-104"
	},
	{
		old: "--nf-ref-spacing-136",
		new: "--nf-ref-dimension-136"
	},
	{
		old: "--nf-ref-spacing-168",
		new: "--nf-ref-dimension-168"
	},
	{
		old: "--nf-ref-spacing-212",
		new: "--nf-ref-dimension-212"
	},
	{
		old: "--nf-ref-spacing-220",
		new: "--nf-ref-dimension-220"
	},
	{
		old: "--nf-ref-size-140",
		new: "--nf-ref-dimension-140"
	},
	{
		old: "--nf-ref-size-360",
		new: "--nf-ref-dimension-360"
	},
	{
		old: "--nf-ref-size-960",
		new: "--nf-ref-dimension-960"
	},
	{
		old: "--nf-ref-size-1200",
		new: "--nf-ref-dimension-1200"
	},
	{
		old: "--nf-ref-size-1440",
		new: "--nf-ref-dimension-1440"
	},
	{
		old: "--nf-ref-size-1600",
		new: "--nf-ref-dimension-1600"
	}
];
// src/themes/defineTheme.ts
function m(e) {
	return {
		name: e.name,
		label: e.label,
		modes: r[e.name],
		components: e.components ?? {},
		effect: e.effect,
		effectProps: e.effectProps,
		effectModes: e.effectModes ?? r[e.name]
	};
}
function h(e, t) {
	return e.modes.length === 1 ? e.modes[0] : t !== "system" && e.modes.includes(t) ? t : void 0;
}
// src/themes/base.ts
var g = m({
	name: "base",
	label: "Base",
	effect: "komorebi"
}), _ = m({
	name: "moss",
	label: "Moss",
	components: {
		Button: "s",
		Header: "moss",
		Footer: "moss"
	},
	effect: "hotaru",
	effectProps: {
		color: "primary",
		opacity: .4,
		size: .8,
		count: 12,
		speed: .4
	},
	effectModes: ["dark"]
}), v = m({
	name: "ocean",
	label: "Ocean",
	components: {
		Header: "ocean",
		Footer: "ocean",
		Hero: "ocean"
	},
	effect: "noctiluca"
}), y = m({
	name: "mist",
	label: "Mist",
	components: {
		Header: "mist",
		Footer: "mist",
		Hero: "mist"
	}
}), b = {
	base: g,
	moss: _,
	ocean: v,
	mist: y
};
export { a as _, g as a, l as b, e as c, t as d, c as f, i as g, n as h, _ as i, o as l, r as m, y as n, m as o, f as p, v as r, h as s, b as t, s as u, u as v, d as x, p as y };
