import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    keyboardAVoiding: {
        flex: 1,
        backgroundColor: colors.White,
    },
    container: {
        paddingHorizontal: 15,
        marginBottom: 20,
        marginTop: 30
    },
    cardLogo: {
        alignItems: 'center',
        marginVertical: '20%'
    },
    googleCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        borderWidth: 1,
        padding: 16,
        borderRadius: 16,
        borderColor: colors.BlackGray,
        marginVertical: 10,
    },
    googleText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.BlackGray,
    },
    icon: {
        alignSelf: 'center',
        marginRight: 10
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
        fontWeight: '700',
        color: colors.Primary,
        textAlign: 'center',
        marginTop: '8%'
    },
    stackyStyle: {
        borderBottomWidth: 1,
        borderColor: colors.DeepGary,
        marginVertical: 10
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        shadowColor: colors.Primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 3,
        shadowRadius: 4,
        elevation: 20,
        zIndex: 1,
    },
    headerText: {
        fontSize: 18,
        fontFamily: 'Manrope-SemiBold',
        marginLeft: 12,
        color: colors.Primary
    },
    buttonContainer: {
        marginTop: 500
    },
});

export default styles;
