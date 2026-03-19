import type { TextStyle } from 'react-native';
import { useDimensions } from './Utils/Dimensions';

export const useFonts = () => {
	const { fontPixel } = useDimensions();
	const Size = {
		px_34: fontPixel(34),
		px_24: fontPixel(24),
		px_20: fontPixel(20),
		px_16: fontPixel(16),
		px_14: fontPixel(14),
		px_12: fontPixel(12),
	};

	const FontWeight = {
		REGULAR: '400' as TextStyle['fontWeight'],
		MEDIUM: '600' as TextStyle['fontWeight'],
		BOLD: '700' as TextStyle['fontWeight'],
		HEAVY: '900' as TextStyle['fontWeight'],
	};

	const LineHeight = {
		px_47_6: 47.6,
		px_28_8: 28.8,
		px_24: 24,
		px_19_2: 19.2,
		px_16_8: 16.8,
		px_14_4: 14.4,
	};
	const textVariant: Record<string, TextStyle> = {
		heroBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
		heroMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
		heroRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
		heroSmallBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
		heroSmallMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
		heroSmallRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
		xlTitleHeavy: {
			fontWeight: FontWeight.HEAVY,
			fontSize: Size.px_24,
			lineHeight: LineHeight.px_28_8,
		},
		xlTitleBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_24,
			lineHeight: LineHeight.px_28_8,
		},
		xlTitleMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_24,
			lineHeight: LineHeight.px_28_8,
		},
		xlTitleRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_24,
			lineHeight: LineHeight.px_28_8,
		},
		lgTitleBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_20,
			lineHeight: LineHeight.px_24,
		},
		lgTitleMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_20,
			lineHeight: LineHeight.px_24,
		},
		lgTitleRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_20,
			lineHeight: LineHeight.px_24,
		},
		headerBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_16,
			lineHeight: LineHeight.px_19_2,
		},
		headerMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_16,
			lineHeight: LineHeight.px_19_2,
		},
		headerRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_16,
			lineHeight: LineHeight.px_19_2,
		},
		bodyBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_14,
			lineHeight: LineHeight.px_16_8,
		},
		bodyMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_14,
			lineHeight: LineHeight.px_16_8,
		},
		bodyRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_14,
			lineHeight: LineHeight.px_16_8,
		},
		bodySmallBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_12,
			lineHeight: LineHeight.px_14_4,
		},
		bodySmallMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_12,
			lineHeight: LineHeight.px_14_4,
		},
		bodySmallRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_12,
			lineHeight: LineHeight.px_14_4,
		},
		labelBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_12,
			lineHeight: LineHeight.px_14_4,
		},
		labelMedium: {
			fontWeight: FontWeight.MEDIUM,
			fontSize: Size.px_12,
			lineHeight: LineHeight.px_14_4,
		},
		labelRegular: {
			fontWeight: FontWeight.REGULAR,
			fontSize: Size.px_12,
			lineHeight: LineHeight.px_14_4,
		},
		currencyBold: {
			fontWeight: FontWeight.BOLD,
			fontSize: Size.px_34,
			lineHeight: LineHeight.px_47_6,
		},
	};
	return { Size, FontWeight, LineHeight, textVariant };
};
