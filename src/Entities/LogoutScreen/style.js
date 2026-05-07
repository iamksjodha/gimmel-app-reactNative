import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.Primary,
        justifyContent: "space-between",
    },
    imageCon: {
        justifyContent: 'center',
        alignItems: "center",
        marginTop: '15%'
    },
    welcomeText: {
        fontFamily: 'Manrope-ExtraBold',
        color: colors.White,
        fontSize: 28,
        fontWeight: '800',
        lineHeight: 32,
    },
    successText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.White,
        letterSpacing: -0.4
    },
    textCon: {
        gap: 2,
        paddingHorizontal: 15,
    },
    buttonCon:{
        paddingHorizontal:15,
    },
    buttonText:{
        color:colors.Orange
    }
});


export default styles;


