import React from 'react';
import { CustomImage } from '../Image/Image';
import { useDimensions } from '../../../Utils/Dimensions';
import Unselected from './CheckboxV1/UnselectedV1.webp'
import Selected from './CheckboxV1/SelectedV1.webp'

export enum ChoiceButtonVariants {
	v1 = 1,
	v2 = 2,
	v3 = 3,
	v4 = 4,
	v5 = 5,
	v6 = 6,
}

export enum ChoiceButtonSize {
	SMALL = 'small',
	LARGE = 'large',
}

interface ChoiceButtonProps {
	isSelected: boolean;
	isDisabled: boolean;
	variant: ChoiceButtonVariants;
	size?: ChoiceButtonSize;
}

function ChoiceButton({
	isSelected,
	isDisabled,
	variant,
	size = ChoiceButtonSize.SMALL,
}: ChoiceButtonProps) {
	const { heightPixel, widthPixel } = useDimensions();
	const dimensions = () => {
		switch (size) {
			case ChoiceButtonSize.LARGE:
				return { height: heightPixel(24), width: widthPixel(24) };
			case ChoiceButtonSize.SMALL:
				return { height: heightPixel(16), width: widthPixel(16) };
			default:
				return { height: heightPixel(16), width: widthPixel(16) };
		}
	};
	const variants = [
		{
			selected: Selected,
			unSelected: Unselected,
			disabled: Unselected,
		},
	];
	const selectedVariant = variants[variant - 1];
	const choiceButtonImage = isDisabled
		? selectedVariant.disabled
		: isSelected
			? selectedVariant.selected
			: selectedVariant.unSelected;
	return <CustomImage Image={choiceButtonImage} {...dimensions()} />;
}

export { ChoiceButton };
