import type { Meta, StoryObj } from '@storybook/react';
import OTPGroupField, { OTPLabelPosition } from './OTPFieldGroup';
import { OTPBoxSize } from '../OTPField/OTPField';

const meta = {
	title: 'components/Organism/OTPGroupField',
	component: OTPGroupField,
} satisfies Meta<typeof OTPGroupField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		length: 4,
		value: '1234',
		onChange: () => {},
		error: false,
		isHidden: false,
		label: 'PIN is not matched, try again!',
		labelPosition: OTPLabelPosition.CENTER,
		type: OTPBoxSize.LARGE,
	},
};
