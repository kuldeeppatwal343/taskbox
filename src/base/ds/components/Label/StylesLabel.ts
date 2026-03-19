import { StyleSheet } from 'react-native';
import { ColorTokens } from '../../../base/colors';
import { useMargin } from '../../../base/margins';

const useStyles = () => {
	const {
		text: { primary, secondary },
	} = ColorTokens;
	const margin = useMargin().margin;
	return StyleSheet.create({
		container: {
			marginTop: margin.spacing_16,
			flexShrink: 1,
		},
		textTitle: {
			color: primary,
		},
		textSubTitle: {
			color: secondary,
			marginTop: margin.spacing_04,
		},
	});
};
export { useStyles };
