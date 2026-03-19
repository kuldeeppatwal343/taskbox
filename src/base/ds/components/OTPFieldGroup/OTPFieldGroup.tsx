import React, { useRef } from 'react';
import { TextInput, View } from 'react-native';
import { useStyles } from './StylesOTPFieldGroup';
import { fastUniqueKey } from '../../../Utils/CommonUtils';
import OTPField, { OTPBoxSize } from '../OTPField/OTPField';
import { DefaultKeyboardTypes } from '../InputBox/InputBox';
import { Label, TextVariant } from '../Label/Label';
import { ColorTokens } from '../../../color_tokens';

type OTPFieldProps = {
	value: string;
	error: boolean;
	onChange: (val: string) => void;
	length: number;
	isHidden?: boolean;
	label?: string;
	labelPosition?: OTPLabelPosition;
	type: OTPBoxSize;
	showError?: boolean;
};

export enum OTPLabelPosition {
	LEFT = 'flex-start',
	CENTER = 'center',
}

export default function OTPGroupField({
	value,
	error,
	length,
	onChange,
	isHidden,
	label,
	labelPosition,
	showError = true,
	type,
}: OTPFieldProps) {
	const styles = useStyles();
	const textInputRef = useRef<TextInput>(null);
	return (
		<View style={styles.container}>
			<View style={styles.subContainer}>
				<View style={styles.otpGroupContainer}>
					<TextInput
						ref={textInputRef}
						value={value}
						maxLength={length}
						onChangeText={onChange}
						keyboardType={DefaultKeyboardTypes.NUMBER_PAD}
						returnKeyType="done"
						style={styles.hiddenTextInput}
						autoFocus
					/>
					{new Array(length).fill(0).map((_x, i) => {
						return (
							<OTPField
								key={fastUniqueKey('OTPFieldGroup', i?.toString())}
								value={value[i]}
								error={error}
								isHidden={isHidden}
								type={type}
								onPress={() => {
									textInputRef.current?.blur();
									textInputRef.current?.focus();
								}}
							/>
						);
					})}
				</View>
				{showError && (
					<View
						style={{ ...styles.labelContainer, justifyContent: labelPosition }}
					>
						{error && (
							<Label
								color={ColorTokens.text.failed}
								line={2}
								text={label}
								textStyle={TextVariant.BodySmallRegular}
							/>
						)}
					</View>
				)}
			</View>
		</View>
	);
}
