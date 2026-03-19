import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Label, TextVariant } from '../Label/Label';
import { useStyles } from './StylesOTPField';
import { useDimensions } from '../../../Utils/Dimensions';
import { ColorTokens } from '../../../color_tokens';

type OTPFieldProps = {
	value: string;
	error: boolean;
	onPress: () => void;
	isHidden?: boolean;
	type: OTPBoxSize;
};
export enum OTPBoxSize {
	LARGE = 'Large',
	SMALL = 'Small',
}

type ValueLabelProps = {
	value: string;
	isEmpty: boolean;
	textColor: string;
	isHidden?: boolean;
	error: boolean;
};

export default function OTPField({
	value,
	error,
	onPress,
	isHidden,
	type,
}: OTPFieldProps) {
	const styles = useStyles();
	const { widthPixel } = useDimensions();
	const isEmpty = !value;
	const bColor =
		value === undefined || isEmpty
			? ColorTokens.OTP.default.box
			: ColorTokens.OTP.active.box;
	const borderColor = error ? ColorTokens.OTP.error.box : bColor;
	const textColor =
		value !== undefined || isEmpty
			? ColorTokens.OTP.active.text
			: ColorTokens.OTP.default.text;
	const width = type === OTPBoxSize.SMALL ? widthPixel(42.5) : widthPixel(55);
	const borderWidth = !isEmpty || error ? 1 : 0;
	return (
		<TouchableOpacity
			activeOpacity={0.7}
			onPress={onPress}
			style={{
				...styles.container,
				borderColor,
				width,
				borderWidth,
			}}
		>
			<ValueLabel
				isEmpty={isEmpty}
				value={value}
				textColor={textColor}
				isHidden={isHidden}
				error={error}
			/>
		</TouchableOpacity>
	);
}

function ValueLabel({
	isEmpty,
	value,
	textColor,
	isHidden,
	error,
}: ValueLabelProps) {
	const styles = useStyles();
	const bgColor = error
		? ColorTokens.OTP.error.box
		: ColorTokens.OTP.active.text;
	const mTxtColor = error ? ColorTokens.text.failed : textColor;
	if (isHidden && value)
		return (
			<View
				style={{ ...styles.hiddenContainerCircle, backgroundColor: bgColor }}
			/>
		);
	if (isEmpty)
		return (
			<View style={{ ...styles.emptyContainer, backgroundColor: bgColor }} />
		);
	return (
		<Label
			color={mTxtColor}
			line={1}
			text={value}
			textStyle={TextVariant.XlTitleBold}
		/>
	);
}
