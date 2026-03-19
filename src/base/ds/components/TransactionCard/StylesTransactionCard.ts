import { StyleSheet } from 'react-native';
import { useBorderRadius } from '../../../border';
import { useDimensions } from '../../../Utils/Dimensions';

export const useStyles = () => {
    const { borderRadius } = useBorderRadius();
    const { widthPixel, heightPixel } = useDimensions();

    return StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: heightPixel(12),
            paddingHorizontal: widthPixel(16),
            backgroundColor: 'transparent', // Usually as part of a list
        },
        iconWrapper: {
            width: widthPixel(44),
            height: widthPixel(44),
            borderRadius: widthPixel(12),
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: widthPixel(12),
        },
        textInfo: {
            flex: 1,
            justifyContent: 'center',
        },
        titleContainer: {
            // Title spacing
        },
        subtitleContainer: {
            marginTop: heightPixel(2),
        },
        amountContainer: {
            alignItems: 'flex-end',
            justifyContent: 'center',
            marginLeft: widthPixel(12),
        }
    });
};
