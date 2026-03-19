import { StyleSheet } from 'react-native';
import { useBorderRadius } from '../../../border';
import { useDimensions } from '../../../Utils/Dimensions';

export const useStyles = () => {
	const { borderRadius } = useBorderRadius();
	const { widthPixel, heightPixel } = useDimensions();

	return StyleSheet.create({
		container: {
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center',
			borderRadius: borderRadius.px_16,
			padding: widthPixel(16),
			width: widthPixel(100),
			height: widthPixel(100),
		},
		iconContainer: {
			alignItems: 'center',
			justifyContent: 'center',
			marginBottom: heightPixel(8),
		},
		textContainer: {
			alignItems: 'center',
			justifyContent: 'center',
		},
		rightContainer: {
			position: 'absolute',
			top: heightPixel(8),
			right: widthPixel(8),
		},
		labelContainer: {
			marginTop: heightPixel(2),
		}
	});
};
