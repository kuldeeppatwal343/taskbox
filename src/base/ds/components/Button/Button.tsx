import React from 'react';
import { TouchableOpacity } from 'react-native';
import Animated from 'react-native-reanimated';
import Loader from './Loader.webp';
import { useStyles } from './StylesButton';
import { useButtonAnimation } from './useButtonAnimation';
import { CustomImage, ImageType } from '../Image/Image';
import { ButtonImagePosition } from '../../types/EngineTypes';
import { useDimensions } from '../../../Utils/Dimensions';
import { ColorTokens } from '../../../color_tokens';
import { Label, Position, TextVariant } from '../Label/Label';

export type ButtonProps = {
	trackId?: string;
	Icon?: ImageType;
	onClick: ((value: string | undefined) => void) | (() => void) | undefined;
	id?: number;
	title?: string;
	image_position?: ButtonImagePosition;
	type: ButtonType;
	show?: boolean;
	loading?: boolean;
	size: ButtonSize;
	disabledIcon?: ImageType;
	disabled?: boolean;
	bgColor?: string;
	titleColor?: string;
	borderColor?: string;
	iconHeight?: number;
	iconWidth?: number;
	screenName?: string; // Routes.xyz
	skipAnalytics?: boolean;
};

export enum ButtonType {
	PRIMARY = 'Primary',
	OUTLINED = 'Outlined',
	TEXT = 'Text',
	SOFTIE = 'Softie',
	SOFTIE_RED = 'SoftieRed',
}
export enum ButtonSize {
	LARGE = 'Large',
	MEDIUM = 'Medium',
	SMALL = 'Small',
}

export function Button({
	onClick,
	Icon,
	trackId,
	title,
	image_position,
	type,
	show = true,
	loading,
	size,
	disabledIcon,
	bgColor,
	titleColor,
	borderColor,
	disabled = false,
	iconHeight = 15,
	iconWidth = 15,
	screenName,
	skipAnalytics = false,
}: ButtonProps) {
	if (!show) {
		return null;
	}
	const { heightPixel, widthPixel } = useDimensions();

	const styles = useStyles();
	const flexDirection =
		image_position === ButtonImagePosition.LEFT ? 'row-reverse' : 'row';
	const height = heightPixel(getHeight(size));
	const mBorderWidth =
		size === ButtonSize.SMALL ? heightPixel(2) : heightPixel(3);
	const borderWidth =
		type === ButtonType.PRIMARY || type === ButtonType.TEXT ? 0 : mBorderWidth;
	const mColor =
		(type === ButtonType.OUTLINED || type === ButtonType.TEXT)
			? 'transparent'
			: (bgColor || ColorTokens.button.primary.bgColor);
	const color = disabled ? disabledTitleColor(disabled, type) : titleColor;
	const image = disabled ? disabledIcon : Icon;
	const bColor = disabled
		? ColorTokens.button.primary.bgColor
		: (borderColor || 'transparent');
	const paddingHorizontal = widthPixel(getPaddingHorizontal(size));
	const disableColor = disableBgColor(disabled, type);
	const { animatedStyle } = useButtonAnimation(
		disabled,
		mColor,
		disableColor,
	);
	if (!show) return null;
	return (
		<TouchableOpacity
			disabled={loading || disabled}
			activeOpacity={0.7}
			onPress={() => {
				if (onClick) onClick(trackId);
			}}
		>
			<Animated.View
				style={[
					animatedStyle,
					styles.container,
					{
						flexDirection,
						height,
						borderColor: bColor,
						borderWidth,
						paddingHorizontal,
					},
				]}
			>
				{loading ? (
					<CustomImage
						Image={Loader}
						height={heightPixel(19)}
						width={heightPixel(35)}
					/>
				) : (
					<>
						<CustomImage
							Image={image}
							height={heightPixel(iconHeight)}
							width={heightPixel(iconWidth)}
						/>
						<Label
							color={color}
							line={2}
							text={title}
							position={Position.CENTER}
							textStyle={getTitleStyle(size)}
						/>
					</>
				)}
			</Animated.View>
		</TouchableOpacity>
	);
}

export function getHeight(type: ButtonSize) {
	let height = 51;
	switch (type) {
		case ButtonSize.LARGE:
			height = 51;
			break;
		case ButtonSize.MEDIUM:
			height = 43;
			break;
		case ButtonSize.SMALL:
			height = 35;
			break;
		default:
			height = 51;
	}
	return height;
}

export function getTitleStyle(type: ButtonSize) {
	let style = TextVariant.HeaderBold;
	switch (type) {
		case ButtonSize.LARGE:
			style = TextVariant.HeaderBold;
			break;
		case ButtonSize.MEDIUM:
			style = TextVariant.BodyBold;
			break;
		case ButtonSize.SMALL:
			style = TextVariant.BodyMedium;
			break;
		default:
			style = TextVariant.HeaderBold;
	}
	return style;
}

function disableBgColor(disabled: boolean, type: ButtonType) {
	let color = 'transparent';
	if (
		(type === ButtonType.PRIMARY ||
			type === ButtonType.SOFTIE ||
			type === ButtonType.SOFTIE_RED) &&
		disabled
	) {
		color = ColorTokens.button.primary.disabledBgColor;
	}
	return color;
}

function disabledTitleColor(disabled: boolean, type: ButtonType) {
	let color = ColorTokens.button.secondary.disabledTextColor;
	if (
		(type === ButtonType.PRIMARY ||
			type === ButtonType.SOFTIE ||
			type === ButtonType.SOFTIE_RED) &&
		disabled
	) {
		color = ColorTokens.button.primary.disabledTextColor;
	} else if (type === ButtonType.OUTLINED && disabled) {
		color = ColorTokens.button.secondary.disabledTextColor;
	}
	return color;
}

function getBorderColor(disabled: boolean, type: ButtonType) {
	let color = 'transparent';
	if (type === ButtonType.SOFTIE && !disabled) {
		color = ColorTokens.button.softie.bgColor;
	} else if (type === ButtonType.SOFTIE_RED && !disabled) {
		color = ColorTokens.button.softie.dangerBgColor;
	} else if (type === ButtonType.OUTLINED && disabled) {
		color = ColorTokens.button.primary.disabledBgColor;
	}
	return color;
}

function getPaddingHorizontal(type: ButtonSize) {
	let paddingHorizontal = 0;
	switch (type) {
		case ButtonSize.LARGE:
			paddingHorizontal = 16;
			break;
		case ButtonSize.MEDIUM:
			paddingHorizontal = 12;
			break;
		case ButtonSize.SMALL:
			paddingHorizontal = 8;
			break;
		default:
			paddingHorizontal = 0;
	}
	return paddingHorizontal;
}
