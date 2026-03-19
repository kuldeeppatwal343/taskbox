
import React from 'react';
import { Text, View } from 'react-native';
import { useStyles } from './StylesStyledLabel';
import { fastUniqueKey } from '../../../../Utils/CommonUtils';
export const noSpace = '-';

export function StyledLabel({ text }: { text: string }) {
	const splitText = text
		.split(/(@\[.*?@\]|\[@.*?@\]|@\.{3}@|\[.*?\]|)(?=\s|$)/)
		.filter(Boolean)
		.map((word) => word.trim())
		.filter((word) => word.length);
	const styles = useStyles();
	const shouldHighLightText = (word: string) =>
		word.includes('@') && word.includes('@') ? 'coloredText' : 'simpleText';
	const isTextSmall = (word: string) =>
		word.includes('[') && word.includes(']') ? 'smallText' : 'bigText';
	const stripSpecialChars = (word: string) => {
		const matches =
			word.match(/\[@(.*?)@\]/) ||
			word.match(/@\[(.*?)\]@/) ||
			word.match(/\[(.*?)\]/) ||
			word.match(/@(.+?)@/);
		if (matches) {
			return matches[1].trim();
		}
		return word.trim();
	};

	const shouldAddSpace = (idx: number) => {
		if (idx === splitText.length - 1) return '';
		return splitText[idx + 1] === noSpace ? '' : ' ';
	};

	return (
		<View style={styles.container}>
			{splitText?.map((word, idx) => {
				if (word === noSpace) return;
				return (
					<Text
						style={[
							styles.textStyle,
							styles[isTextSmall(word)],
							styles[shouldHighLightText(word)],
						]}
						key={fastUniqueKey('StyledLabel', idx?.toString())}
					>
						{stripSpecialChars(word) + shouldAddSpace(idx)}
					</Text>
				);
			})}
		</View>
	);
}
export const highLight = (word: string) => {
	return `@${word}@`;
};
export const smallText = (word: string) => {
	return `[${word}]`;
};
