import { StyleSheet } from 'react-native';
import { useBorderRadius } from '../../../border';
import { useDimensions } from '../../../Utils/Dimensions';

export const useStyles = () => {
    const { borderRadius } = useBorderRadius();
    const { widthPixel, heightPixel } = useDimensions();

    return StyleSheet.create({
        container: {
            overflow: 'hidden',
            borderRadius: borderRadius.px_16,
        },
        content: {
            padding: widthPixel(16),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        section: {
            flex: 1,
        },
        valueContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: heightPixel(4),
        },
        labelContainer: {
            // Label spacing
        },
        iconContainer: {
            marginLeft: widthPixel(8),
        }
    });
};
