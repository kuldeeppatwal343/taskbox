import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { TransactionCard, TransactionType } from './TransactionCard';

const meta = {
	title: 'components/Molecules/TransactionCard',
	component: TransactionCard,
	decorators: [
		(Story) => (
			<View style={{ flex: 1, padding: 20, backgroundColor: 'white' }}>
				<Story />
			</View>
		),
	],
} satisfies Meta<typeof TransactionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		title: 'Starbucks Coffee',
		subtitle: '19 Mar 2026, 05:30 PM',
		amount: 350.00,
		type: TransactionType.DEBIT,
		icon: 'https://cdn-icons-png.flaticon.com/512/3054/3054889.png',
	},
};

export const CreditTransaction: Story = {
	args: {
		title: 'Salary Deposit',
		subtitle: '01 Mar 2026, 09:00 AM',
		amount: 85000.00,
		type: TransactionType.CREDIT,
		icon: 'https://cdn-icons-png.flaticon.com/512/3258/3258446.png',
	},
};

export const TransactionList: Story = {
	render: () => (
		<View>
			<TransactionCard
				title="Netflix Subscription"
				subtitle="Entertainment • Subscription"
				amount={199.00}
				type={TransactionType.DEBIT}
				icon="https://cdn-icons-png.flaticon.com/512/732/732228.png"
			/>
			<HorizontalDivider />
			<TransactionCard
				title="Money Received from John"
				subtitle="Peer-to-peer Transfer"
				amount={1500.00}
				type={TransactionType.CREDIT}
				icon="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
			/>
			<HorizontalDivider />
			<TransactionCard
				title="Grocery Store"
				subtitle="Food & Drinks"
				amount={1250.45}
				type={TransactionType.DEBIT}
				icon="https://cdn-icons-png.flaticon.com/512/3724/3724723.png"
			/>
		</View>
	),
};

const HorizontalDivider = () => (
	<View style={{ height: 1, backgroundColor: '#F0F0F0', marginHorizontal: 16 }} />
);
