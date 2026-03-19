import type { FunctionComponent, SVGAttributes } from 'react';
import React, { View, type ViewStyle } from 'react-native';
import { CustomImage } from './Image';
import { usePosition } from '../../../positions';

interface PropsDotSymbol {
	show: boolean;
	dotPosition: 'right_top' | 'right_bottom' | 'left_top' | 'left_bottom';
	dotType: 'small' | 'medium' | 'large';
	dotBgColor: string;
}
interface PropsCommonImageWithDot extends PropsDotSymbol {
	ImageUrl: FunctionComponent<SVGAttributes<SVGElement>> | string;
	height: number;
	width: number;
}

export default function CommonImageWithDot({
	ImageUrl,
	height,
	width,
	dotPosition,
	dotType,
	dotBgColor,
	show,
}: PropsCommonImageWithDot) {
	return (
		<View>
			{typeof ImageUrl === 'function' ? (
				<ImageUrl height={height} width={width} />
			) : (
				<CustomImage Image={ImageUrl} height={height} width={width} />
			)}

			<DotSymbol
				show={show}
				dotPosition={dotPosition}
				dotType={dotType}
				dotBgColor={dotBgColor}
			/>
		</View>
	);
}

function DotSymbol({ show, dotPosition, dotType, dotBgColor }: PropsDotSymbol) {
	const { position, dotSize } = usePosition();
	const positionStyle = position[dotPosition];
	const positionSize = dotSize[dotType];
	if (!show) {
		return null;
	}

	return (
		<View
			style={{
				...(positionStyle as ViewStyle),
				...(positionSize as ViewStyle),
				backgroundColor: dotBgColor,
			}}
		/>
	);
}
