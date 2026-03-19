import { useDimensions } from './Utils/Dimensions';

export const useMargin = () => {
	const { heightPixel } = useDimensions();
	const margin = {
		spacing_44: heightPixel(44),
		spacing_32: heightPixel(32),
		spacing_24: heightPixel(24),
		spacing_20: heightPixel(20),
		spacing_16: heightPixel(16),
		spacing_12: heightPixel(12),
		spacing_08: heightPixel(8),
		spacing_04: heightPixel(4),
	};
	return { margin };
};
