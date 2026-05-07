import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.Primary,
        paddingHorizontal: 15,
        justifyContent: 'flex-end',
    },
    welcomeText: {
        fontFamily: 'Manrope-ExtraBold',
        color: colors.White,
        fontSize: 28,
        fontWeight: '800',
        lineHeight: 32,
        marginBottom: '5%'
    },
    successText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.White,
        letterSpacing: -0.5
    },
    textCon: {
        gap: 5
    },
    scrollView: {
        justifyContent: 'space-between',
        height: '50%',
    }
});

export default styles;


