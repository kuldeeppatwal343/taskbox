import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useDimensions } from '../../../Utils/Dimensions';
import { Label, TextVariant, Position } from '../Label/Label';
import { CustomImage, ImageType } from '../Image/Image';
import { useStyles } from './StylesTransactionCard';
import { ColorTokens } from '../../../color_tokens';

export enum TransactionType {
	CREDIT = 'credit',
	DEBIT = 'debit',
}

export interface TransactionCardProps {
	title: string;
	subtitle?: string;
	amount: string | number;
	type?: TransactionType;
	icon?: ImageType;
	iconBgColor?: string;
	onPress?: () => void;
}

export const TransactionCard = ({
	title,
	subtitle,
	amount,
	type = TransactionType.DEBIT,
	icon,
	iconBgColor = '#F4F4F4',
	onPress,
}: TransactionCardProps) => {
	const { widthPixel, heightPixel } = useDimensions();
	const styles = useStyles();

	const amountColor =
		type === TransactionType.CREDIT
			? ColorTokens.text.success
			: ColorTokens.text.primary;

	// Prefix format for clarity (+ / -)
	const amountPrefix = type === TransactionType.CREDIT ? '+' : '-';
	const amountDisplay = typeof amount === 'number' ? `₹${amount.toFixed(2)}` : amount;

	return (
		<TouchableOpacity
			activeOpacity={0.7}
			onPress={onPress}
			style={styles.container}
		>
			{/* Left Icon */}
			<View style={[styles.iconWrapper, { backgroundColor: iconBgColor }]}>
				{icon ? (
					<CustomImage
						Image={icon}
						height={widthPixel(24)}
						width={widthPixel(24)}
					/>
				) : (
					<View style={{ width: widthPixel(24), height: widthPixel(24), backgroundColor: '#E0E0E0', borderRadius: 12 }} />
				)}
			</View>

			{/* Middle Content */}
			<View style={styles.textInfo}>
				<View style={styles.titleContainer}>
					<Label
						text={title}
						color={ColorTokens.text.primary}
						textStyle={TextVariant.BodyBold}
					/>
				</View>
				{subtitle && (
					<View style={styles.subtitleContainer}>
						<Label
							text={subtitle}
							color={ColorTokens.text.secondary}
							textStyle={TextVariant.BodySmallMedium}
						/>
					</View>
				)}
			</View>

			{/* Right Content: Amount */}
			<View style={styles.amountContainer}>
				<Label
					text={`${amountPrefix} ${amountDisplay}`}
					color={amountColor}
					textStyle={TextVariant.BodyBold}
					position={Position.RIGHT}
				/>
			</View>
		</TouchableOpacity>
	);
};
