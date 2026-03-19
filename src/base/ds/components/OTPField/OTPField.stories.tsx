import type { Meta, StoryObj } from '@storybook/react';
import OTPField, { OTPBoxSize } from './OTPField';

const meta = {
	title: 'components/Molecules/OTPField',
	component: OTPField,
} satisfies Meta<typeof OTPField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		onPress: () => {},
		error: true,
		value: '1',
		isHidden: true,
		type: OTPBoxSize.LARGE,
	},
};
