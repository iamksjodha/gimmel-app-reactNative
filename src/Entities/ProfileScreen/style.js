import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F3F6F7',
    },
    header: {
        marginTop: 20,
        alignItems: "center",

        marginBottom: 40,
        marginHorizontal: 15,
    },
    accountText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
    },
    line: {
        borderWidth: Platform.OS === 'ios' ? 0.5 : 0.3,
        borderColor: colors.DarkGray,
    },
    modalContainer: {
        maxHeight: 300,
    }
    ,
    imageOuterConatiner: {
        width: 56,
        alignItems: 'center',
        height: 60
    },
    imageContainer: {
        width: 56,
        height: 56,
        borderRadius: 93,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F1F1F1',
        position: 'relative',
    },
    editProfileIconContainer: {
        backgroundColor: colors.colorA,
        width: 22,
        height: 22,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        right: 0,
        bottom: 0,
    },
    ProfileCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // marginTop: 20,
        marginBottom: 24,
    },
    editCon: {
        paddingHorizontal: 24,
        flexGrow: 1
    },
    editText: {
        color: colors.Orange,
        marginTop: 12,
        fontSize: 12,
    },
    profile: {
        flexDirection: 'row',
    },
    profileText: {
        marginTop: 5,
        marginLeft: 12,
        width: "60%"
    },
    userName: {
        fontSize: 20,
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',

    },
    offName: {
        fontSize: 14,
        color: colors.DarkGray,
        fontFamily: 'Manrope-Bold',
    },
    infoCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 8,
    },
    infoTextCon: {
        justifyContent: 'space-between',
    },
    infoText: {
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
        fontWeight: '600',
        color: colors.DarkGray,
    },
    useInfo: {
        color: colors.Primary,
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
        fontWeight: '600',
        width: '50%',
        textAlign: 'right',
    },
    UserInfoCon: {
        marginBottom: 10,
    },
    textDecoCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    textDecoration: {
        fontFamily: 'Manrope-Medium',
        fontWeight: "600",
        fontSize: 18,
        color: colors.Primary,
        marginLeft: 15,
        textAlignVertical: 'center'
        // marginBottom: 5
    },
    textGray: {
        fontFamily: 'Manrope-Bold',
        fontWeight: "500",
        fontSize: 14,
        color: colors.DeepGary,
        marginLeft: 5,
        marginBottom: 5
    },
    privacyText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Orange,
        textDecorationLine: 'underline',
        lineHeight: 20,
    },
    cardMainCon: {
        marginTop: 15,
        marginBottom: 10,
        height: 85,
        width: 130,

    },
    decoCon: {
        width: '100%',
        marginTop: 20,
        marginBottom: 20

    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: 8,
        backgroundColor: colors.LightGray
    },
    choicesText: {
        color: colors.Primary,
        fontSize: 10,
        fontWeight: '600',
        lineHeight: 15,
        fontFamily: 'Manrope-Bold',

    },
    textViewAll: {
        color: colors.Orange,
        fontSize: 12,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '500'
    },
    saveIcon: {
        marginTop: 2,
    },
    logOutCon: {
        flexDirection: 'row',
        marginVertical: 20,
    },
    logoutText: {
        color: colors.Orange,
        marginLeft: 16,
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
        marginTop: 2
    },
    modalContent: {
        borderRadius: 8,
        paddingVertical: 15,
        position: 'absolute',
        bottom: 0,
    },
    modalText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
    },
    modalCon: {
        flexDirection: 'row',
    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12,
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20,
        marginTop: 16
    },
    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: colors.DarkGray,
        marginBottom: 5,
    },
    lableDrop: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: colors.DarkGray,
        marginBottom: 5,
        marginTop: 15
    },
    dropDownCon: {
        marginBottom: 10
    },
    buttonCon: {
        marginHorizontal: 15,
        marginTop: 10,
        marginBottom: 15
    },
    modalFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderWidth: 1.2,
        borderColor: '#ccc',
        borderRadius: 5,
        paddingHorizontal: 15,
        paddingBottom: 10
    },
    useMoadlText: {
        fontFamily: 'Manrope-Bold',
        width: '95%',
        fontSize: 16,
        fontWeight: '600',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 15,
    },
    modalIcon: {
        alignSelf: 'center',
        marginTop: 15,
    },
    addFlex: {
        flexDirection: 'row',
        marginVertical: 8,
    },
    addText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        fontWeight: "600",
        color: colors.DarkGray,
        lineHeight: 22,
        alignSelf: 'center',
        marginLeft: 10,
    },
    errorContaner: {
        width: '90%',
    },
    errorText: {
        color: colors.Red,
    },
    videoText: {
        width: 140,
        marginLeft: 5,
    },
    inputText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: "600",
        fontSize: 14,
        // fontWeight: 'bold',
        color: colors.Primary,
        // lineHeight: 16,
        // marginTop: 15,
    },
    timeOverlay: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    timeTexts: {
        color: '#fff',
        fontSize: 12,
    },
    imageCon: {
        position: 'relative',
    },
    footerButton: {
        // position: 'absolute',
        // bottom: Platform.OS === 'ios' ? 70 : 80,
        // left: 0,
        // right: 0,
        paddingBottom: 100,
        padding: 16,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    }
});


export default styles;


