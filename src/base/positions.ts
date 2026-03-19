import { useDimensions } from './Utils/Dimensions';

export const usePosition = () => {
	const { widthPixel } = useDimensions();
	const position = {
		right_top: {
			position: 'absolute',
			right: 0,
		},
		left_top: {
			position: 'absolute',
			left: 0,
		},
		right_bottom: {
			position: 'absolute',
			bottom: 0,
			right: 0,
		},
		left_bottom: {
			position: 'absolute',
			bottom: 0,
			left: 0,
		},
	};

	const dotSize = {
		small: {
			width: widthPixel(8),
			height: widthPixel(8),
			borderRadius: widthPixel(4),
		},
		medium: {
			width: widthPixel(16),
			height: widthPixel(16),
			borderRadius: widthPixel(8),
		},
		large: {
			width: widthPixel(24),
			height: widthPixel(24),
			borderRadius: widthPixel(12),
		},
	};
	return { position, dotSize };
};
