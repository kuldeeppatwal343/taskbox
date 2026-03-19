import { StyleSheet } from 'react-native';
import { useDimensions } from '../../../../Utils/Dimensions';
import { ColorTokens } from '../../../../color_tokens';

export const useStyles = () => {
	const { fontPixel } = useDimensions();
	const {
		text: { primary, link },
	} = ColorTokens;
	return StyleSheet.create({
		smallText: {
			fontSize: fontPixel(24),
		},
		bigText: {
			fontSize: fontPixel(34),
		},
		coloredText: {
			color: link,
		},
		simpleText: {
			color: primary,
		},
		textStyle: {
			fontWeight: '700',
			textAlign: 'center',
		},
		container: {
			flexDirection: 'row',
			alignItems: 'center',
			flexWrap: 'wrap',
			justifyContent: 'center',
		},
	});
};
