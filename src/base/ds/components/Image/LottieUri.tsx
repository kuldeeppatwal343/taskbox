
import LottieView, { type AnimationObject } from 'lottie-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useStyles } from './StylesLottiUri';
import { ColorTokens } from '../../../color_tokens';

interface LottieUriProps {
	lottieUri: string;
	height?: number;
	width?: number;
}
type LottieJson = AnimationObject;
export function LottieUri({ lottieUri, height, width }: LottieUriProps) {
	const [LottieAnim, setLottieAnim] = useState<LottieJson>();
	const [animationLoading, setAnimationLoading] = useState(true);
	const styles = useStyles();
	useEffect(() => {
		fetch(lottieUri, {
			method: 'GET',
		})
			.then((response) => response.json())
			.then((responseData: LottieJson) => {
				setLottieAnim(responseData);
				setAnimationLoading(false);
			})
			.catch(() => {
				setAnimationLoading(true);
			});
	}, [lottieUri]);
	return (
		<View
			style={{
				height,
				width,
				...styles.container,
			}}
		>
			{animationLoading ? (
				<ActivityIndicator size={'small'} color={ColorTokens.loader.primary} />
			) : (
				<LottieView
					autoPlay
					loop
					source={LottieAnim}
					resizeMode="cover"
					style={styles.lottieImage}
				/>
			)}
		</View>
	);
}
