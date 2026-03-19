import { StyleSheet } from 'react-native';
import { useBorderRadius } from '../../../border';
import { useDimensions } from '../../../Utils/Dimensions';


const useStyles = () => {
	const radius = useBorderRadius().borderRadius;
	const { widthPixel } = useDimensions();
	return StyleSheet.create({
		container: {
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			borderRadius: radius.px_32,
			gap: widthPixel(6),
		},
		shimmerContainer: {
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			borderRadius: radius.px_16,
		},
	});
};
export { useStyles };
