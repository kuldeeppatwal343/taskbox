import { StyleSheet } from 'react-native';
import { useBorderRadius } from '../../../border';
import { useDimensions } from '../../../Utils/Dimensions';
import { ColorTokens } from '../../../color_tokens';
const useStyles = () => {

	const Radius = useBorderRadius().borderRadius;
	const { heightPixel, widthPixel } = useDimensions();
	return StyleSheet.create({
		container: {
			height: heightPixel(53),
			backgroundColor: ColorTokens.screen.secondary,
			alignItems: 'center',
			justifyContent: 'center',
			borderRadius: Radius.px_8,
		},
		emptyContainer: {
			height: heightPixel(4),
			width: widthPixel(10),
		},
		hiddenContainerCircle: {
			backgroundColor: ColorTokens.OTP.active.text,
			height: heightPixel(15),
			width: heightPixel(15),
			borderRadius: 200,
		},
	});
};
export { useStyles };
