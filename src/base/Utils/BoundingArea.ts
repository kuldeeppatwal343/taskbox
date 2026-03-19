export const getBoundingArea = (toggle: boolean) => {
	return {
		paddingHorizontal: toggle ? 8 : 0,
		paddingVertical: toggle ? 4 : 0,
	};
};
