// https://medium.com/nerd-for-tech/react-native-styles-normalization-e8ce77a3110c

import { PixelRatio, useWindowDimensions } from 'react-native';
export const useDimensions = () => {
	const ScreenDimensions = {
		width: useWindowDimensions().width,
		height: useWindowDimensions().height,
	};

	const screenWidth = ScreenDimensions.width;
	const screenHeight = ScreenDimensions.height;

	const scaleFactor = 1;
	const viewPortX = 375 * scaleFactor;
	const viewPortY = 881 * scaleFactor;
	const widthBaseScale = screenWidth / viewPortX;
	const heightBaseScale = screenHeight / viewPortY;

	function normalize(size: number, based = 'width') {
		const newSize =
			based === 'height' ? size * heightBaseScale : size * widthBaseScale;
		return Math.round(PixelRatio.roundToNearestPixel(newSize));
	}

	// for width  pixel
	const widthPixel = (size: number) => normalize(size, 'width');
	// for height  pixel
	const heightPixel = (size: number) => normalize(size, 'height');
	// for font  pixel
	const fontPixel = (size: number) => size;
	// for Margin and Padding vertical pixel
	const pixelSizeVertical = (size: number) => heightPixel(size);
	// for Margin and Padding horizontal pixel
	const pixelSizeHorizontal = (size: number) => widthPixel(size);
	return {
		widthPixel,
		heightPixel,
		fontPixel,
		pixelSizeVertical,
		pixelSizeHorizontal,
		screenWidth,
		screenHeight,
	};
};
