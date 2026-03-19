const Light = {
	neon: '#AEF21E',
	yellow: '#F2CC1E',
	purple: '#621EF2',
	black_900: '#191919',
	black_700: '#747775',
	black_400: '#D1D1D1',
	black_100: '#F4F4F4',
	black_0: '#FFFFFF',
	redDark: '#A30F01',
	redPrimary: '#FE2712',
	redLight: '#FFD4D0',
	greenDark: '#028D4A',
	greenPrimary: '#03D570',
	greenLight: '#B7FEDC',
	Local_Variable: '#020003',
	neon_100: '#F6FDE8',
	neon_200: '#F2FDE4',
	neon_900: '#82B417',
	neon_700: '#78F700',
	grey: '#DEDEDE',
	green: '#292929',
	loaderGrey: '#B9B9B9',
};

export const ColorTokens = {
	shimmer: {
		primary: {
			roundedLoader: Light.black_400,
			rectangleLoader: Light.black_400,
		},
	},
	background: {
		global: Light.black_0,
		secondary: Light.black_100,
		tertiary: Light.black_400,
		soft: '#E8F7E7',
		salmon: '#FFE0DB',
		vermilion: '#FFCECA',
	},
	timerContainer: {
		primary: Light.yellow,
	},
	progressBar: {
		filled: Light.neon_700,
		empty: Light.neon_100,
	},
	statusBar: { primary: Light.black_0 },
	text: {
		primary: Light.black_900,
		secondary: Light.black_700,
		link: Light.purple,
		failed: Light.redPrimary,
		warning: Light.yellow,
		success: Light.greenPrimary,
		light: Light.black_0,
	},
	drawer: {
		activeTab: Light.neon_100,
		inactiveTab: Light.black_0,
	},
	autoScrollBanner: {
		text: Light.purple,
		filledIndicator: Light.black_400,
		emptyIndicator: Light.purple,
	},
	loader: {
		primary: Light.black_900,
		secondary: Light.loaderGrey,
	},
	button: {
		primary: {
			bgColor: Light.black_900,
			textColor: Light.neon,
			disabledBgColor: Light.black_400,
			disabledTextColor: Light.black_0,
		},
		secondary: {
			textColor: Light.black_900,
			stroke: Light.black_900,
			disabledTextColor: Light.black_400,
		},
		tertiary: {
			textColor: Light.purple,
			bgColor: Light.black_0,
			stroke: Light.purple,
		},
		softie: {
			bgColor: Light.neon_100,
			textColor: Light.black_900,
			dangerTextColor: Light.redPrimary,
			dangerBgColor: Light.redLight,
		},
		outlined: {
			stroke: Light.black_400,
			bgColor: Light.black_0,
		},
	},
	inputField: {
		default: {
			textColor: Light.black_700,
			helperText: Light.black_900,
			stroke: Light.black_400,
			icon: Light.black_700,
			placeholderColor: Light.green,
		},
		focused: {
			textColor: Light.black_900,
			stroke: Light.black_900,
			icon: Light.black_900,
		},
		error: {
			textColor: Light.black_900,
			helperText: Light.redPrimary,
			stroke: Light.redPrimary,
			icon: Light.black_900,
		},
	},
	OTP: {
		default: {
			box: Light.black_700,
			text: Light.black_700,
		},
		active: {
			box: Light.Local_Variable,
			text: Light.black_900,
		},
		error: {
			box: Light.redPrimary,
			text: Light.black_900,
		},
	},
	hamburger: {
		text: Light.black_900,
		icon: Light.black_900,
		bgColorActive: Light.neon_100,
		bgColorInactive: Light.black_0,
	},
	dropdown: {
		iconBgColor: Light.black_100,
		iconText: Light.black_900,
	},
	divider: {
		intensity100: Light.black_100,
		intensity900: Light.black_900,
		otpInput: Light.grey,
	},
	mini_banner: {
		primaryBgColor: Light.neon,
		secondaryBgColor: Light.neon_100,
		primaryTextColor: Light.black_900,
		errorBgColor: Light.redLight,
	},
	timer: {
		bgColor: Light.yellow,
		text: Light.black_0,
	},
	toggle: {
		active: Light.black_900,
		inactive: Light.black_400,
	},
	radio_button: {
		default: Light.black_400,
		active: Light.neon_100,
		activeStroke: Light.black_900,
		activeDot: Light.black_900,
		disabledBgColor: Light.black_100,
		disabledDot: Light.black_0,
	},
	checkbox: {
		default: Light.black_400,
		active: Light.neon_100,
		activeStroke: Light.black_900,
		activeCheck: Light.black_900,
		disabledBgColor: Light.black_100,
		disabledCheckTwo: Light.black_0,
	},
	tab_bar: {
		levelOne: {
			active: {
				bgColor: Light.neon_100,
				textColor: Light.black_900,
				stroke: Light.black_900,
			},
			inactive: {
				bgColor: Light.black_0,
				textColor: Light.black_900,
			},
		},
		levelTwo: {
			active: {
				bgColor: Light.black_900,
				textColor: Light.black_0,
			},
			inactive: {
				stroke: Light.black_900,
				bgColor: Light.black_0,
				textColor: Light.black_900,
			},
		},
	},
	shadowColor: {
		default: Light.black_700,
	},
	card: {
		cardColor: Light.black_0,
		referralCodeCard: Light.black_100,
		paymentMethodCardBorder: Light.black_100,
	},
	borderColor: Light.black_400,
	chip: {
		levelOne: {
			textColor: Light.black_0,
			bgColor: Light.yellow,
		},
		levelTwo: {
			textColor: Light.black_0,
			bgColor: Light.redPrimary,
		},
		levelThree: {
			textColor: Light.black_0,
			bgColor: Light.redDark,
		},
		levelFour: {
			textColor: Light.black_900,
			bgColor: Light.neon_200,
		},
	},
	notificationDot: {
		bgColor: Light.redPrimary,
		color: Light.black_0,
	},
	screen: {
		primary: Light.black_0,
		secondary: Light.black_100,
	},
	container: {
		grayShade: Light.black_400,
	},
	badge: {
		primary: Light.neon,
		secondary: Light.neon_100,
	},
};
