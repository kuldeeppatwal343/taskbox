
import type { Meta, StoryObj } from '@storybook/react';import { Button, ButtonSize, ButtonType } from './Button';
import DisabledImage from './DisableImage.webp';
import TickCircle from './TickCircle.webp';
import { ButtonImagePosition } from '../../types/EngineTypes';
import { ColorTokens } from '../../../color_tokens';

const meta = {
	title: 'components/Atoms/Button',
	component: Button,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
	args: {
		show: true,
		id: 1,
		trackId: '123',
		title: 'Button',
		bgColor: ColorTokens.button.primary.bgColor,
		titleColor: ColorTokens.button.primary.textColor,
		image_position: ButtonImagePosition.LEFT,
		type: ButtonType.PRIMARY,
		Icon: TickCircle,
		onClick: () => {},
		loading: false,
		size: ButtonSize.LARGE,
		disabledIcon: DisabledImage,
		disabled: false,
	},
};
