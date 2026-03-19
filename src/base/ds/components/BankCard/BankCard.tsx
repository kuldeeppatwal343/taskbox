import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Line } from 'react-native-svg';
import { useDimensions } from '../../../Utils/Dimensions';
import { Label, TextVariant, Position } from '../Label/Label';
import { useStyles } from './StylesBankCard';

export interface BankCardProps {
	balance?: string | number;
	balanceTitle?: string;
	accountNumber?: string;
	accountTitle?: string;
	showBalance?: boolean;
	showAccountNumber?: boolean;
	bgColor?: string;
}

export const BankCard = ({
	balance = '₹ 10,000.67',
	balanceTitle = 'Available Balance',
	accountNumber = 'xxxxxxxx435',
	accountTitle = 'Savings Account',
	showBalance = true,
	showAccountNumber = true,
	bgColor = '#702DFF',
}: BankCardProps) => {
	const { widthPixel, heightPixel } = useDimensions();
	const styles = useStyles();

	return (
		<View style={[styles.container, { backgroundColor: bgColor }]}>
			{/* Content */}
			<View style={styles.content}>
				{/* Left Section: Account */}
				<View style={styles.section}>
					<View style={styles.labelContainer}>
						<Label
							text={accountTitle}
							color="rgba(255,255,255,0.7)"
							textStyle={TextVariant.BodySmallMedium}
						/>
					</View>
					<View style={styles.valueContainer}>
						<Label
							text={accountNumber}
							color="white"
							textStyle={TextVariant.HeaderBold}
						/>
						{/* Eye-off Icon */}
						<View style={styles.iconContainer}>
							<Svg width={widthPixel(18)} height={widthPixel(18)} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<Path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
								<Line x1="1" y1="1" x2="23" y2="23" />
							</Svg>
						</View>
					</View>
				</View>

				{/* Right Section: Balance */}
				<View style={[styles.section, { alignItems: 'flex-end' }]}>
					<View style={styles.labelContainer}>
						<Label
							text={balanceTitle}
							color="rgba(255,255,255,0.7)"
							textStyle={TextVariant.BodySmallMedium}
							position={Position.RIGHT}
						/>
					</View>
					<View style={styles.valueContainer}>
						<Label
							text={balance}
							color="white"
							textStyle={TextVariant.HeaderBold}
							position={Position.RIGHT}
						/>
						{/* Eye Icon */}
						<View style={styles.iconContainer}>
							<Svg width={widthPixel(18)} height={widthPixel(18)} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
								<Circle cx="12" cy="12" r="3" />
							</Svg>
						</View>
					</View>
				</View>
			</View>
		</View>
	);
};
