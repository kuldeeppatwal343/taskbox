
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

export enum Priority {
	HIGH = 'high',
	LOW = 'low',
	NORMAL = 'normal',
}

export interface CustomImageProps {
	Image: ImageType | number;
	height?: number;
	width?: number;
	priority?: Priority;
	resizeMode?: ImageResizeMode;
}

export function CustomImage({
	Image: mImage,
	height,
	width,
	priority = Priority.NORMAL,
	resizeMode = ImageResizeMode.COVER,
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
	const FastImage = require('react-native-fast-image');
	if (typeof mImage === 'string' && mImage.endsWith('.svg')) {
		renderedImage = <SvgUri height={height} width={width} uri={mImage} />;
	} else if (
		typeof mImage === 'string' &&
		(mImage.endsWith('.png') || mImage.endsWith('.jpg'))
	) {
		renderedImage = (
			<FastImage
				style={{ height, width }}
				source={{
					uri: mImage,
					priority: FastImage.priority[priority],
				}}
				resizeMode={FastImage.resizeMode[resizeMode]}
			/>
		);
	} else if (typeof mImage === 'string' && mImage.endsWith('.webp')) {
		renderedImage = (
			<Image
				source={{
					uri: mImage,
				}}
				height={height}
				width={width}
				resizeMode="contain"
			/>
		);
	} else if (typeof mImage === 'string') {
		renderedImage = (
			<FastImage
				style={{ height, width }}
				source={{
					uri: mImage,
					priority: FastImage.priority[priority],
				}}
				resizeMode={FastImage.resizeMode[resizeMode]}
			/>
		);
	} else if (mImage) {
		renderedImage = (
			<LottieUri lottieUri={mImage} height={height} width={width} />
		);
	}
	return <View>{renderedImage}</View>;
}
