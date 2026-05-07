import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    Searchbutton: {
        flex: 1,
        borderRadius: 10,
        height: 56
    },
    buttonSec: {
        width:'100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    buttonText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        color: colors.White,
        fontWeight: '600',
        letterSpacing: -0.43,
    },
    buttonIcon: {
        alignSelf: 'center',
        marginTop: 2,
        marginLeft: 5
    }
});

export default styles;
