import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flexGrow: 1,
        backgroundColor: colors.Primary,
    },
    title: {
        fontFamily: 'Manrope-Regular',
        fontSize: 16,
        fontWeight: '600',
        color: colors.White,
        marginVertical: 16
    },
    tabText: {
        fontFamily: 'Manrope-Regular',
        fontSize: 16,
        fontWeight: '600',
        color: colors.TealBlue,
    },
    tabCon: {
        position: 'absolute',
        bottom: 0,
        paddingBottom: '13%'
    },
    splashCon: {
        marginTop: '20%'
    }
});

export default styles;
