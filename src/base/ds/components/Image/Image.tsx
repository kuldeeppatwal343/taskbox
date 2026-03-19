
/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import type { FunctionComponent, SVGAttributes } from 'react';
import { Image, type ImageSourcePropType, Platform, View } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { LottieUri } from './LottieUri';
import { ImageResizeMode } from '../../types/EngineTypes';
export type ImageType =
	| string
	| undefined
	| FunctionComponent<SVGAttributes<SVGElement>>
	| null;

export enum Position {
	LEFT = 'left',
	CENTER = 'center',
	RIGHT = 'right',
}

export interface CustomImageProps {
	Image: ImageType | number;
	height?: number;
	width?: number;
	resizeMode?: ImageResizeMode;
	position?: Position;
}

export function CustomImage({
	Image: mImage,
	height,
	width,
	resizeMode = ImageResizeMode.COVER,
	position = Position.LEFT,
}: CustomImageProps) {
	let renderedImage: React.ReactNode;
	if (!mImage) {
		return null;
	}
	if (Platform.OS === 'web') {
		return (
			<img src={mImage as string} height={height} width={width} alt={''} />
		);
	}
	if (typeof mImage !== 'string') {
		return (
			<Image
				source={mImage as ImageSourcePropType}
				style={{ height, width }}
				resizeMode="contain"
			/>
		);
	}

	if (typeof mImage === 'string' && mImage.endsWith('.svg')) {
		renderedImage = <SvgUri height={height} width={width} uri={mImage} />;
	} else if (
		typeof mImage === 'string' &&
		(mImage.endsWith('.png') || mImage.endsWith('.jpg') || mImage.endsWith('.webp') || true)
	) {
		renderedImage = (
			<Image
				style={{ height, width }}
				source={{
					uri: mImage,
				}}
				resizeMode={resizeMode as any}
			/>
		);
	} else if (mImage) {
		renderedImage = (
			<LottieUri lottieUri={mImage} height={height} width={width} />
		);
	}

	const getAlignment = () => {
		switch (position) {
			case Position.CENTER:
				return 'center';
			case Position.RIGHT:
				return 'flex-end';
			default:
				return 'flex-start';
		}
	};

	return <View style={{ alignItems: getAlignment() }}>{renderedImage}</View>;
}
