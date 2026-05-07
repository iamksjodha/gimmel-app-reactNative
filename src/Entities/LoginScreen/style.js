import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    keyboardAVoiding: {
        flex: 1,
        backgroundColor: colors.White
    },
    container: {
        paddingHorizontal: 15,
        marginBottom: 20
    },
    cardLogo: {
        alignItems: 'center',
        marginVertical: '20%'
    },
    email: {
        fontFamily: "Manrope-SemiBold",
        fontWeight: "600",
        fontSize: 14,
        color: colors.Primary
    },
    googleCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        padding: 16,
        borderRadius: 16,
        borderColor: colors.BlackGray,
    },
    appleCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        borderWidth: 1,
        padding: 25,
        borderRadius: 16,
        borderColor: colors.BlackGray,
        backgroundColor: colors.Black,
        marginTop: 12,
        overflow: 'hidden'
    },
    googleText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.BlackGray,
    },
    appleText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.Black,
    },
    icon: {
        alignSelf: 'center',
        marginRight: 10,
        color: 'black'
    },
    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        color: colors.Primary,
        marginBottom: 8
    },
    forgotText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '700',
        color: colors.Orange,
        marginTop: 16
    },
    signText: {
        fontSize: 18,
        color: colors.Primary,
        textAlign: 'center',
        marginTop: '8%',
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600'
    },
    stackyStyle: {
        borderBottomWidth: 1,
        borderColor: colors.DeepGary,
        marginVertical: 24
    },
    stackStyle: {
        marginTop: 16
    },
    errorContaner: {
        width: '90%',
    },
    errorText: {
        color: colors.Red,
    },
    forgotePasswordCon: {
        width: "50%"
    }

});

export default styles;
