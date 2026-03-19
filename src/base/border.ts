import { useDimensions } from './Utils/Dimensions';

export const useBorderRadius = () => {
	const { heightPixel } = useDimensions();
	const borderRadius = {
		px_32: heightPixel(32),
		px_16: heightPixel(16),
		px_12: heightPixel(12),
		px_8: heightPixel(8),
	};
	return { borderRadius };
};
