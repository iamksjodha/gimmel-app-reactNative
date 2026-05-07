import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    keyboardAVoiding: {
        flex: 1,
        backgroundColor: colors.White,

    },
    container: {
        paddingHorizontal: 15,
        marginBottom: '10%'
    },
    googleCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        padding: 12,
        borderRadius: 16,
        borderColor: colors.BlackGray,
        marginTop: 22,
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
        overflow: 'hidden',


    },

    input: {
        fontWeight: '500',
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: colors.Primary,
    },
    googleText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.BlackGray,
        marginRight: 10
    },
    appleText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '600',
        color: colors.White,
        marginRight: 10
    },
    icon: {
        alignSelf: 'center',
        marginRight: 10,
        color: "black"
    },
    stackyStyle: {
        borderBottomWidth: 1,
        borderColor: colors.DeepGary,
        marginVertical: 24
    },

    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        color: colors.Primary,
        marginBottom: 8
    },
    stackInput: {
        marginTop: '5%'
    },
    textDecoration: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: Platform.OS === 'ios' ? 12 : 10,
        fontWeight: 'bold',
        color: colors.BlackGray,
        lineHeight: 12,
        marginTop: 5,
        letterSpacing: -0.5
    },
    privacyText: {
        fontFamily: 'Manrope-SemiBold',

        fontSize: Platform.OS === 'ios' ? 12 : 10,
        fontWeight: 'bold',
        color: colors.Primary,
        textDecorationLine: 'underline',
        lineHeight: 12,
        letterSpacing: -0.5
    },
    checkCon: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24
    },
    errorContaner: {
        width: '90%',
    },
    errorText: {
        color: colors.Red,
    },
    // stackInput: {
    //     marginVertical: 10,
    // },
    label: {
        fontSize: 16,
        marginBottom: 5,
        color: colors.Primary,
    },
    inputBox: {
        borderWidth: 1,
        borderColor: colors.Primary,
        borderRadius: 8,
        paddingVertical: 13,
        paddingHorizontal: 10,
        flexDirection: "row",
        justifyContent: "space-between"
    },
    dateText: {
        color: colors.Primary,
        fontSize: 16,
    },
    capcha: {
        marginBottom: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3, // Fully opaque shadow
        // elevation: 20, // For Android shadow intensity

    },
    headerShadow: {
        position: 'absolute',
        bottom: -8,
        left: 0,
        right: 0,
        height: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.08)'
    },
    headerShadowLayer1: {
        position: 'absolute',
        bottom: -2,
        left: 2,
        right: 2,
        height: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.15)'
    },
    headerShadowLayer2: {
        position: 'absolute',
        bottom: -4,
        left: 4,
        right: 4,
        height: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.10)'
    },
    headerShadowLayer3: {
        position: 'absolute',
        bottom: -6,
        left: 6,
        right: 6,
        height: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.05)'
    },
    recaptchaContainer: {
        flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 20
    },

    headerText: {
        fontSize: 16,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        marginLeft: 12,
        color: colors.Primary
    },

    bottomModal: {
        flex: 1,
        justifyContent: 'flex-end',  // Align modal content to the bottom
        margin: 0,  // Remove default margin
    },

    containers: {
        flex: 1,
        justifyContent: 'space-between', // Pushes content to the top and bottom
        alignItems: 'center',
        paddingBottom: 20, // Adds some padding at the bottom
    },
    recaptchaModal: {
        position: 'absolute',
        bottom: 20, // Position it at the bottomleft: 0,
        right: 0,
    },
    captchaIcon: {
        marginBottom: 15,
        width: "100%"
    }
});

export default styles;

