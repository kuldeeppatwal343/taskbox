import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

type BgAccordingToPercentProps = (
	price: number,
	contractPrice: number,
) => string;
export const BgAccordingToPercent: BgAccordingToPercentProps = (
	price,
	contractPrice,
) => {
	return `${(price / contractPrice) * 100}%`;
};
export function formatNumber(value: number) {
	return value.toLocaleString('en-US', { maximumFractionDigits: 1 });
}
export const handleTickAndNegativeSign = (value: number): number => {
	if (value < 0) {
		return -value;
	}
	return value;
};

export const parseUptoTwoDecimalPlaces = (figure: number) => {
	return Number.parseFloat(figure?.toFixed(2));
};
export function daysRemaining(dateToCheckAgainst: string | number) {
	dayjs.extend(relativeTime);

	return dayjs().to(dayjs(new Date(dateToCheckAgainst)));
}
export function getInitials(name: string) {
	const cleanName = name?.replace(/[^a-zA-Z\s]/g, '')?.trim();
	const nameParts = cleanName?.split(/\s+/);
	const initials = nameParts
		.map((part) => part.substring(0, 1).toUpperCase())
		.join('');
	return initials?.length > 0 ? initials : name[0]?.toUpperCase();
}

export function fastUniqueKey(tag: string, input: string): string {
	const formattedTag = tag.replace(/\s+/g, '_');

	let hash = 0;
	for (let i = 0; i < input.length; i++) {
		hash = (hash * 31 + input.charCodeAt(i)) | 0; // Fast hashing with prime multiplier
	}

	return `${formattedTag}_${hash.toString(36)}`; // Combine tag and hash in Base-36
}

export function capitalizeFirstLetteRrFunc(str: string): string {
	if (!str || typeof str !== 'string') {
		return '';
	}
	return str.charAt(0).toUpperCase() + str.slice(1);
}
