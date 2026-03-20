import type { Meta, StoryObj } from '@storybook/react';
import { ChoiceButton, ChoiceButtonVariants } from './ChoiceButton';

const meta = {
	title: 'components/Atoms/ChoicePanel/ChoiceButton',
	component: ChoiceButton,
} satisfies Meta<typeof ChoiceButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		isSelected: false,
		isDisabled: false,
		variant: ChoiceButtonVariants.v1,
	},
};
