import type { Meta, StoryObj } from '@storybook/react';
import { Label, TextVariant } from './Label';

const meta = {
	title: 'components/Atoms/Label',
	component: Label,
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
		color: 'black',
		textStyle: TextVariant.BodyRegular,
		line: 1,
		maxWidth: 200,
		shouldFormatCurrency: false,
		currencyStyle: TextVariant.BodyBold,
	},
};
