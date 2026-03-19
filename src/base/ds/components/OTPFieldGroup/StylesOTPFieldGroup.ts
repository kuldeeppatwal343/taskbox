import { StyleSheet } from 'react-native';
import { useDimensions } from '../../../Utils/Dimensions';

const useStyles = () => {
	const { heightPixel, widthPixel } = useDimensions();
	return StyleSheet.create({
		container: {
			alignItems: 'center',
			gap: heightPixel(8),
		},
		subContainer: {
			gap: heightPixel(8),
		},
		otpGroupContainer: {
			flexDirection: 'row',
			gap: widthPixel(16),
			alignContent: 'center',
			justifyContent: 'center',
		},
		hiddenTextInput: {
			height: 0,
			width: 0,
			position: 'absolute',
			left: 0,
			right: 0,
		},
		labelContainer: {
			width: '100%',
			flexDirection: 'row',
		},
	});
};
export { useStyles };
