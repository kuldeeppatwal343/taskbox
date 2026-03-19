import { StyleSheet } from 'react-native';
import { useDimensions } from '../../../Utils/Dimensions';
import { useBorderRadius } from '../../../border';
import { usePadding } from '../../../padding';
import { ColorTokens } from '../../../color_tokens';

export const useStyles = () => {
	const { widthPixel, heightPixel } = useDimensions();
	const {
		borderRadius: { px_8 },
	} = useBorderRadius();
	const {
		padding: { spacing_16, spacing_08 },
	} = usePadding();
	return StyleSheet.create({
		firstIconBg: {
			backgroundColor: ColorTokens.button.primary.bgColor,
		},
		firstNameIcon: {
			padding: spacing_08,
		},
		container: { alignItems: 'flex-start', gap: heightPixel(4) },
		inputBoxContainer: {
			width: '100%',
			flexDirection: 'row',
			gap: widthPixel(8),
			alignItems: 'flex-start',
			justifyContent: 'space-between',
			borderRadius: px_8,
			paddingHorizontal: widthPixel(12),
			backgroundColor: ColorTokens.inputField.default.stroke,
		},
		legendTextStyle: {
			fontWeight: '700',
			fontSize: 12,
		},
		legendContainerStyle: {
			position: 'absolute',
			left: 6,
			top: -10,
			zIndex: 2,
			backgroundColor: 'white',
			borderBottomLeftRadius: 10,
			borderBottomRightRadius: 10,
		},
		input: {
			borderWidth: 0,
			flex: 1,
			paddingVertical: 0,
			paddingHorizontal: 0,
			color: ColorTokens.text.primary,
			alignItems: 'center',
		},
		padding_14: {
			paddingHorizontal: spacing_16,
		},
		selfCenter: {
			alignSelf: 'center',
		},
	});
};
