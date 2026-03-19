import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { FeatureCard } from './FeatureCard';

const meta = {
	title: 'components/Molecules/FeatureCard',
	component: FeatureCard,
	decorators: [
		(Story) => (
			<View style={{ flex: 1, padding: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
				<Story />
			</View>
		),
	],
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SquareGrid: Story = {
	render: () => (
		<>
			<FeatureCard
				title="Transfer"
				bgColor="#702DFF"
				size={100}
				icon="https://cdn-icons-png.flaticon.com/512/1043/1043431.png"
			/>
			<FeatureCard
				title="UPI"
				bgColor="#FF2171"
				size={100}
				icon="https://cdn-icons-png.flaticon.com/512/4814/4814917.png"
			/>
			<FeatureCard
				title="Insurance"
				bgColor="#2B1B61"
				size={100}
				icon="https://cdn-icons-png.flaticon.com/512/2850/2850358.png"
			/>
			<FeatureCard
				title="Rewards"
				bgColor="#03D570"
				size={100}
				icon="https://cdn-icons-png.flaticon.com/512/1041/1041888.png"
			/>
		</>
	),
};

export const SquareWithSubtitle: Story = {
	args: {
		title: 'Support',
		subtitle: '24/7 Help',
		bgColor: '#621EF2',
		size: 110,
	},
};
