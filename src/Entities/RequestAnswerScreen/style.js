import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';
import { Center } from 'native-base';

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        color: colors.White,
    },
    safeArea: {
        flex: 1,
        backgroundColor: colors.White,
    },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        marginTop: 5,
        marginLeft: 10
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        alignItems: "center",
        paddingHorizontal: 15,
        paddingBottom: 12,
    },
    line: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    contantCon: {
        backgroundColor: colors.White,
        flex: 1,
        paddingHorizontal: 15,

    },
    loadingCon: {
        borderColor: colors.DeepGary,
        backgroundColor: colors.SoftGary,
        borderWidth: 1,
        borderRadius: 8,
        marginTop: 20
    },
    loadingimg: {
        marginTop: 10,

    },
    loadingText: {
        color: colors.LightPrimary,
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
        paddingHorizontal: 15,
        textAlign: "center",
        marginBottom: 20,
        marginTop: 10
    },
    requestCon: {
        paddingHorizontal: 10,
        marginBottom: 20
    },
    lable: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        color: colors.DarkGray,
        marginBottom: 5,
        marginTop: 10
    },
    inputText: {
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        fontWeight: '700'
    },
    inputCon: {
        marginTop: 5
    },
    button: {
        paddingHorizontal: 10,
        marginBottom: Platform.OS === 'ios' ? "1%" : "1%",
        paddingVertical: 10,
        backgroundColor: colors.White
    },

    buttonCOnfirm: {
        backgroundColor: colors.LightOrange,
        alignItems: "center",
        paddingVertical: 20,
        borderColor: colors.Orange,
        borderWidth: 1,
        borderRadius: 10
    },
    confirmText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        color: colors.Orange,
        fontWeight: '600',
        letterSpacing: -0.43,
    },
    videoListCon: {
        flexDirection: "row",
        marginTop: 15,
        justifyContent: "space-between"
    },
    image: {
        width: 120,
        height: 90,
        borderRadius: 8
    },
    videoTextCon: {
        width: "52%",
        marginLeft: 10,
    },
    videoTextHed: {
        fontSize: 14,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color: colors.Primary,
        width: "92%",

    },
    secondText: {
        fontSize: 12,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color: colors.LightPrimary,
        marginTop: 3
    },
    thirdText: {
        fontSize: 12,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color: colors.DeepGary,
        marginTop: 3
    },
    menuIcon: {
        marginTop: 30
    },
    modalContent: {
        borderRadius: 8,
        paddingVertical: 15,
        position: 'absolute',
        bottom: 0,
        backgroundColor: colors.White
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 5
    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12,
    },
    buttonCon: {
        marginHorizontal: 10,
        marginTop: 20,
        // marginBottom: "30%",
    },
    secondButton: {
        padding: 15,
        borderWidth: 1,
        marginBottom: 10,
        borderRadius: 10,
    },
    buttonText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        textAlign: 'center',
    },
    ModelBodyCon: {
        backgroundColor: colors.White,
        flex: 1
    },
    checkbox: {
        marginTop: 10
    },
    reportHeader: {
        flexDirection: "row",
        paddingHorizontal: 15,
        paddingVertical: 20,
        justifyContent: "space-between"
    },
    useMoadlText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 15,
        marginBottom: 10,
    },
    secondModalLine: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    reportText: {
        fontSize: 16,
        color: colors.Primary,
        fontFamily: 'Manrope-SemiBold',
        marginBottom: 20,
        marginTop: 10
    },
    feedback: {
        width: "100%",
    },
    removeIcon: {
        marginTop: 15
    }
});

export default styles;

