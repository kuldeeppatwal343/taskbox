import type { Meta, StoryObj } from '@storybook/react';
import InputBox, { DefaultKeyboardTypes, Size } from './InputBox';
const meta = {
	title: 'components/Molecules/InputBox',
	component: InputBox,
} satisfies Meta<typeof InputBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		size: Size.Small,
		errorMessage: '',
		helperText: 'ads',
		showHelperText: true,
		placeHolderText: 'Enter Phone number',
		legendText: 'Phone number',
		value: '',
		firstImage: '',
		secondImage: '',
		keyboardType: DefaultKeyboardTypes.DEFAULT
	},
};
