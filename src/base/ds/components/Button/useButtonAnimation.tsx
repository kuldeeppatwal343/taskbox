import { useEffect } from 'react';
import {
	Easing,
	interpolateColor,
	useAnimatedStyle,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated';

export function useButtonAnimation(
	disabled: boolean,
	backColor: string,
	disableColor: string,
) {
	const backgroundColorValue = useSharedValue(disabled ? 1 : 0);
	const animatedStyle = useAnimatedStyle(() => {
		const backgroundColor = interpolateColor(
			backgroundColorValue.value,
			[0, 1],
			[backColor, disableColor],
		);
		return {
			backgroundColor,
		};
	});

	useEffect(() => {
		backgroundColorValue.value = withTiming(disabled ? 1 : 0, {
			duration: 300,
			easing: Easing.in(Easing.linear),
		});
	}, [disabled]);

	return {
		animatedStyle,
	};
}
