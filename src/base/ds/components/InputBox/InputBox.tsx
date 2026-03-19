import _, { get } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
	Animated,
	Keyboard,
	type KeyboardTypeOptions,
	Platform,
	Text,
	TextInput,
	TouchableOpacity,
	TouchableWithoutFeedback,
	View,
} from 'react-native';
import { useStyles } from './InputBoxStyles';
import { useDimensions } from '../../../Utils/Dimensions';
import { usePadding } from '../../../padding';
import { ColorTokens } from '../../../color_tokens';
import { useFonts } from '../../../font';
import { Label, TextVariant } from '../Label/Label';
import { CustomImage } from '../Image/Image';
export enum Size {
	Small = 'small',
	Normal = 'normal',
}
export enum DefaultKeyboardTypes {
	DEFAULT = 'default',
	NUMBER_PAD = 'number-pad',
	DECIMAL_PAD = 'decimal-pad',
	NUMERIC = 'numeric',
	EMAIL_ADDRESS = 'email-address',
	PHONE_PAD = 'phone-pad',
	URL = 'url',
}

export enum InputBoxType {
	PHONE_NUMBER = 'phoneNumber',
	TEXT = 'text',
}

interface InputBoxProps {
	size?: Size;
	errorMessage?: string;
	showHelperText?: boolean;
	helperText?: string;
	isDisabled?: boolean;
	value: string;
	onSubmitEditing?: () => void;
	onChangeText: (val: string) => void;
	legendText: string;
	placeHolderText: string;
	firstImage?: string;
	secondImage?: string;
	multiLine?: boolean;
	numberOfLines?: number;
	autoFocus?: boolean;
	iconPressFirst?: () => void;
	iconPressSecond?: () => void;
	keyboardType?: KeyboardTypeOptions;
	showInputValue?: boolean;
	maxlength?: number;
	nameIcon?: string;
	turnItSelectedDisabled?: boolean;
	inputBoxType?: InputBoxType;
	pointerEvents?: 'none' | 'auto' | 'box-none' | 'box-only';
	isTransparent?: boolean;
	legendBgColor?: string;
	onFocus?: (value: boolean) => void;
	onBlur?: (value: boolean) => void;
}

function InputBox({
	iconPressFirst = () => {},
	iconPressSecond = () => {},
	size,
	showHelperText = false,
	helperText = '',
	legendText,
	placeHolderText,
	value = '',
	onSubmitEditing,
	onChangeText,
	errorMessage = '',
	isDisabled = false,
	firstImage,
	secondImage,
	multiLine = false,
	numberOfLines,
	autoFocus = true,
	keyboardType = DefaultKeyboardTypes.DEFAULT,
	showInputValue = true,
	maxlength,
	nameIcon,
	turnItSelectedDisabled = false,
	inputBoxType = InputBoxType.TEXT,
	pointerEvents,
	isTransparent,
	legendBgColor,
	onFocus = () => {},
	onBlur = () => {},
}: InputBoxProps) {
	const [isFocused, setIsFocused] = useState(false);
	const { widthPixel, heightPixel } = useDimensions();
	const slideToTopLeft = useRef(
		new Animated.ValueXY({ x: widthPixel(0), y: heightPixel(24) }),
	).current;
	const styles = useStyles();
	const inputTextEmpty = value?.length === 0;
	const showLegend = !inputTextEmpty || isFocused;
	const inputRef = useRef<TextInput | null>(null);
	useEffect(() => {
		if (showLegend) {
			Animated.timing(slideToTopLeft, {
				toValue: { x: 0, y: 0 },
				duration: 500,
				useNativeDriver: false,
			}).start();
		}
	}, [showLegend]);
	useEffect(() => {
		if (!value.length && !isFocused) {
			slideToTopLeft.setValue({ x: widthPixel(0), y: heightPixel(24) });
		}
	}, [value, isFocused]);
	useEffect(() => {
		let id = 0;
		if (autoFocus) {
			if (Platform.OS === 'ios') {
				inputRef.current?.focus();
			} else {
				id = setTimeout(
					() => inputRef.current?.focus(),
					100,
				) as unknown as number;
			}
		}
		return () => {
			clearTimeout(id);
			Keyboard.dismiss();
		};
	}, [autoFocus]);
	const handleFocus = () => {
		setIsFocused(true);
		onFocus(true);
	};
	const handleBlur = () => {
		setIsFocused(false);
		onBlur(false);
	};
	const {
		padding: { spacing_08, spacing_12 },
	} = usePadding();
	const {
		inputField: { default: defaultColor, focused, error },
	} = ColorTokens;
	const isErrorStatePresent = errorMessage?.length > 0;
	const normalBorderColor = showLegend ? focused.stroke : defaultColor.stroke;
	const borderColor = isErrorStatePresent ? error.stroke : normalBorderColor;
	const borderWidth = useMemo(() => {
		switch (inputBoxType) {
			case InputBoxType.TEXT:
				return isErrorStatePresent ? 2 : isFocused ? 1 : 0;
			case InputBoxType.PHONE_NUMBER:
				return isErrorStatePresent ? 2 : 1;
			default:
				return isErrorStatePresent ? 2 : 1;
		}
	}, [isErrorStatePresent, isFocused]);
	const {
		textVariant: { headerRegular, bodyRegular },
	} = useFonts();
	const textStyle = size === Size.Normal ? headerRegular : bodyRegular;
	const paddingVertical = size === Size.Normal ? spacing_12 : spacing_08;
	const helperTextColor =
		isErrorStatePresent && !inputTextEmpty
			? error.helperText
			: defaultColor.helperText;
	const imageSize = size === Size.Normal ? 24 : 16;
	const errorStyle =
		errorMessage?.length > 0
			? { color: error.stroke }
			: { color: ColorTokens.text.primary };

	const dismissKeyboard = () => {
		Keyboard.dismiss();
	};
	return (
		<TouchableWithoutFeedback onPress={dismissKeyboard} disabled={isDisabled}>
			<View
				style={[
					styles.container,
					{ opacity: turnItSelectedDisabled ? 0.5 : 1 },
				]}
			>
				<View
					style={[
						styles.inputBoxContainer,
						{
							borderColor: isTransparent
								? ColorTokens.text.light
								: turnItSelectedDisabled
									? 'transparent'
									: borderColor,
							borderWidth: isTransparent ? 2 : borderWidth,
							paddingVertical,
							backgroundColor: isTransparent
								? 'transparent'
								: ColorTokens.inputField.default.stroke,
						},
					]}
				>
					{showLegend && (
						<Animated.View
							style={[
								styles.legendContainerStyle, // Add a container for the legend if needed
								{
									transform: slideToTopLeft.getTranslateTransform(),
									backgroundColor: get(legendBgColor, ColorTokens.text.light),
								},
							]}
						>
								<Text
									style={[
										styles.legendTextStyle,
										{
											color: isTransparent
												? ColorTokens.text.light
												: borderColor,
										},
									]}
								>
									{legendText}
								</Text>
						</Animated.View>
					)}

					{firstImage && (
						<TouchableOpacity
							style={[
								styles.selfCenter,
								_.defaultTo(firstImage, '').length === 0 && {
									...styles.firstIconBg,
									borderRadius: imageSize,
								},
							]}
							activeOpacity={0.7}
							onPress={iconPressFirst}
						>
							{_.defaultTo(nameIcon, '').length > 0 && (
								<View style={styles.firstNameIcon}>
									<Label
										text={nameIcon}
										color={ColorTokens.button.primary.textColor}
										textStyle={TextVariant.BodySmallBold}
									/>
								</View>
							)}
							<CustomImage
								Image={firstImage}
								height={heightPixel(imageSize)}
								width={widthPixel(imageSize)}
							/>
						</TouchableOpacity>
					)}

					<TextInput
						keyboardType={keyboardType}
						secureTextEntry={!showInputValue}
						multiline={multiLine}
						numberOfLines={numberOfLines}
						value={value}
						editable={!isDisabled}
						onChangeText={onChangeText}
						onSubmitEditing={onSubmitEditing}
						onFocus={handleFocus}
						onBlur={handleBlur}
						ref={inputRef}
						autoCorrect={false}
						placeholder={isFocused ? placeHolderText : legendText}
						placeholderTextColor={
							isTransparent
								? ColorTokens.text.light
								: defaultColor.placeholderColor
						}
						autoFocus={autoFocus}
						style={[
							styles.input,
							textStyle,
							errorStyle,
							{
								color: isTransparent
									? ColorTokens.text.light
									: ColorTokens.text.primary,
							},
						]}
						maxLength={maxlength}
						{...(pointerEvents ? { pointerEvents } : {})}
					/>
					<TouchableOpacity
						style={styles.selfCenter}
						activeOpacity={0.7}
						onPress={iconPressSecond}
					>
						<CustomImage
							Image={secondImage}
							height={heightPixel(imageSize)}
							width={widthPixel(imageSize)}
						/>
					</TouchableOpacity>
				</View>
				{showHelperText && (
					<View style={styles.padding_14}>
						<Label
							textStyle={TextVariant.BodySmallRegular}
							text={helperText}
							color={helperTextColor}
						/>
					</View>
				)}
			</View>
		</TouchableWithoutFeedback>
	);
}

export default InputBox;
