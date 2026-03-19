import type { Meta, StoryObj } from '@storybook/react';
import { BankCard } from './BankCard';

const meta = {
	title: 'components/Atoms/BankCard',
	component: BankCard,
} satisfies Meta<typeof BankCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		balance: '₹ 10,000.67',
		balanceTitle: 'Available Balance',
		accountNumber: 'xxxxxxxx435',
		accountTitle: 'Savings Account',
		showBalance: true,
		bgColor: '#702DFF',
	},
};

export const CurrentAccount: Story = {
	args: {
		balance: '₹ 50,450.00',
		balanceTitle: 'Current Balance',
		accountNumber: 'xxxxxxxx999',
		accountTitle: 'Current Account',
		showBalance: true,
		bgColor: '#1A237E',
	},
};

export const HiddenInfo: Story = {
	args: {
		balance: '₹ 10,000.67',
		accountNumber: 'xxxxxxxx435',
		showBalance: false,
		showAccountNumber: false,
	},
};
