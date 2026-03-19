import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useDimensions } from '../../../Utils/Dimensions';
import { Label, TextVariant, Position } from '../Label/Label';
import { CustomImage, ImageType } from '../Image/Image';
import { useStyles } from './StylesFeatureCard';

export interface FeatureCardProps {
	title?: string;
	subtitle?: string;
	icon?: ImageType;
	iconHeight?: number;
	iconWidth?: number;
	showChevron?: boolean;
	bgColor?: string;
	size?: number; // Size for square card
	onPress?: () => void;
}

export const FeatureCard = ({
	title,
	subtitle,
	icon,
	iconHeight = 32,
	iconWidth = 32,
	showChevron = false,
	bgColor = '#702DFF',
	size = 100,
	onPress,
}: FeatureCardProps) => {
	const { widthPixel, heightPixel } = useDimensions();
	const styles = useStyles();

	return (
		<TouchableOpacity
			activeOpacity={0.7}
			onPress={onPress}
			style={[
				styles.container,
				{
					backgroundColor: bgColor,
					width: widthPixel(size),
					height: widthPixel(size),
				},
			]}
		>
			{/* Left/Top Icon */}
			{icon && (
				<View style={styles.iconContainer}>
					<CustomImage
						Image={icon}
						height={heightPixel(iconHeight)}
						width={heightPixel(iconWidth)}
					/>
				</View>
			)}

			{/* Text Content */}
			<View style={styles.textContainer}>
				{title && (
					<Label
						text={title}
						color="white"
						textStyle={TextVariant.BodyBold}
						position={Position.CENTER}
					/>
				)}
				{subtitle && (
					<View style={styles.labelContainer}>
						<Label
							text={subtitle}
							color="rgba(255, 255, 255, 0.7)"
							textStyle={TextVariant.BodySmallMedium}
							position={Position.CENTER}
						/>
					</View>
				)}
			</View>

			{/* Right Chevron */}
			{showChevron && (
				<View style={styles.rightContainer}>
					<Svg
						width={widthPixel(20)}
						height={widthPixel(20)}
						viewBox="0 0 24 24"
						fill="none"
						stroke="white"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<Path d="M9 18l6-6-6-6" />
					</Svg>
				</View>
			)}
		</TouchableOpacity>
	);
};
