import _ from 'lodash';
import React from 'react';
import { Text, View } from 'react-native';
import { useFonts } from '../../../font';

export enum TextVariant {
	HeroBold = 'heroBold',
	HeroMedium = 'heroMedium',
	HeroRegular = 'heroRegular',
	HeroSmallBold = 'heroSmallBold',
	HeroSmallMedium = 'heroSmallMedium',
	HeroSmallRegular = 'heroSmallRegular',
	XlTitleHeavy = 'xlTitleHeavy',
	XlTitleBold = 'xlTitleBold',
	XlTitleMedium = 'xlTitleMedium',
	XlTitleRegular = 'xlTitleRegular',
	LgTitleBold = 'lgTitleBold',
	LgTitleMedium = 'lgTitleMedium',
	LgTitleRegular = 'lgTitleRegular',
	HeaderBold = 'headerBold',
	HeaderMedium = 'headerMedium',
	HeaderRegular = 'headerRegular',
	BodyBold = 'bodyBold',
	BodyMedium = 'bodyMedium',
	BodyRegular = 'bodyRegular',
	BodySmallBold = 'bodySmallBold',
	BodySmallMedium = 'bodySmallMedium',
	BodySmallRegular = 'bodySmallRegular',
	LabelBold = 'labelBold',
	LabelMedium = 'labelMedium',
	LabelRegular = 'labelRegular',
	CurrencyBold = 'currencyBold',
}
export enum Position {
	LEFT = 'left',
	CENTER = 'center',
	RIGHT = 'right',
}
type LabelProps = {
	text: string | undefined | number;
	color: string | undefined;
	textStyle: TextVariant;
	line?: number;
	maxWidth?: number;
	shouldFormatCurrency?: boolean;
	currencyStyle?: TextVariant;
	position?: Position;
};
export function Label(props: LabelProps) {
	const {
		text,
		color,
		textStyle,
		line,
		maxWidth,
		shouldFormatCurrency,
		position,
	} = props;
	const textVariant = useFonts().textVariant;
	const styles = textVariant[textStyle];
	const currencyStyles = textVariant[_.get(props, 'currencyStyle', '')];
	const textColor = color || 'black';
	const textValue =  _.toString(text);
	return (
		<View>
			<Text
				numberOfLines={line}
				style={[{ color: textColor, maxWidth, textAlign: position }, styles]}
			>
				{textValue}
			</Text>
		</View>
	);
}
