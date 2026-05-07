import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({

    Container: {
        flex: 1,
        backgroundColor: colors.White,
        height: '100%',

    },
    headerCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // marginVertical: 10,
        paddingBottom: 10,
        paddingHorizontal: 15,
    },
    inputContainer: {
        marginTop: 10,
        flexDirection: 'row',
        paddingBottom: 20
    },
    wordslimt: {
        color: colors.DeepGary,
        marginTop: 8
    },

    inputText: {
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontWeight: '600',
        fontSize: 14
    },
    ShareiconCon: {
        flexDirection: 'row',
    },
    saveicon: {
        marginLeft: 5,
        marginTop: 2
    },
    Video: {
        width: '100%',
        height: 221,
        flex: 1,
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'center',
        padding: 5,
    },
    controlButton: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        backgroundColor: 'gray',
        borderRadius: 5,
    },
    controlText: {
        color: 'white',
    },
    videoCon: {

    },
    contantCon: {
        paddingHorizontal: 15,
        height: '70%',
    },
    ratingIcon: {
        alignSelf: 'center',
    },
    ratingNumText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '400',
        fontSize: 12,
        color: colors.Orange,
        marginLeft: 3,
    },
    flex: {
        flexDirection: 'row',
        marginRight: 30
    },
    ratingEng: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: 'semibold',
        fontSize: 13,
        color: colors.LightPrimary,
        marginLeft: 5,

    },
    videoText: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    videoTitleText: {
        width: '75%',
        fontFamily: 'Manrope-Bold',
        fontWeight: 'bold',
        fontSize: 18,
        color: colors.Primary,
        lineHeight: 20,
        marginTop: 10,
    },
    doteicon: {
        marginTop: 25,
    },
    shareIconText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 11,
        color: colors.Primary,
        alignItems: 'center',
        // marginHorizontal: 5,
        textAlign: 'center',

    },
    shareIconCon: {
        flexDirection: 'row',
        backgroundColor: colors.LightBlue,
        width: '31.5%',
        paddingLeft: 20,
        borderRadius: 8,
        textAlign: 'center',
        alignItems: 'center',
    },
    shareSaveIcon: {
        width: '100%',
        marginTop: 10,
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    smallShareIcon: {
        marginRight: 5,
        marginLeft: 10
    },
    tabView: {
        height: "80%",
        // paddingBottom: Platform.OS === 'ios' ? "32%" : 0,

    },
    tabbarText: {
        color: colors.Primary,
        fontSize: 13,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Bold',
    },
    tabText: {
        color: 'black',
    },
    tabContent: {
        // flexGrow: 1/4,
        backgroundColor: '#fff',
        width: '100%',
        height: '80%',
    },
    cardCon: {
        backgroundColor: colors.LightBlue,
        borderRadius: 8,
        padding: 10,
        alignSelf: 'center',
        marginRight: 10,
        width: 120,
        borderWidth: 1,
    },
    cardText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        color: colors.Primary,
        lineHeight: 16,
        letterSpacing: -0.23,
        textAlign: 'center',
        // backgroundColor:'red'
    },
    materialsCon: {
        height: 50,
        marginTop: 10,
    },
    qution1: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Bold',
        color: colors.Primary,
        marginLeft: -4
    },
    Qtext: {
        marginTop: 25,
    },
    qExplaneText: {
        fontSize: 14,
        fontFamily: 'Manrope-Medium',
        fontWeight: '600',
        color: colors.Primary,
        lineHeight: 20,
        marginTop: 5,
    },
    radioButton: {
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.Primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 2,
        marginTop: 5,
    },
    radioButtonSelected: {
        borderColor: colors.Orange,
    },
    radioButtonInner: {
        height: 10,
        width: 10,
        borderRadius: 5,
        backgroundColor: colors.Orange,
    },
    selectCon: {
        flexDirection: 'row',
        marginVertical: 8,
    },
    radioContainer: {
        // paddingVertical: 5,
    },
    selectText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '500',
        fontSize: 14,
        alignSelf: 'center',
        marginLeft: 10,
    },
    qSelect: {
        width: '100%',

    },
    boxs: {
        marginTop: 6,
    },
    wordCountText: {
        marginTop: 5,
        color: 'grey',
        fontSize: 14,
        alignSelf: 'flex-start',
    },
    cardsText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '600',
        fontSize: 14,
        alignSelf: 'center',
        marginLeft: 5,
        marginBottom: 5,
    },
    tikebox: {
        marginTop: -5,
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
    buttonCon: {
        marginHorizontal: 10,
        marginTop: 20,
        marginBottom: "30%",
    },
    line: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
    },
    commentCon: {

    },
    commentTexthed: {
        marginTop: 20,
        flexDirection: 'row',
    },
    commentText: {
        color: colors.DarkGray,
        width: '89%',
        marginLeft: 10,
        fontSize: 12,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'medium',

    },
    likeCon: {
        flexDirection: 'row',
    },
    commentNo: {
        color: colors.Primary,
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
        fontWeight: '500',
    },
    likeCons: {
        flexDirection: 'row',
        // marginTop: 10,
        marginLeft: 40,
    },
    icon: {
        marginTop: 5,
        marginHorizontal: 10,
        color: "black"
    },
    replyarrow: {
        flexDirection: 'row',
        marginLeft: 30,
        marginTop: 2
    },
    boxes: {
        marginTop: 10,
        marginBottom: 10,
        flexDirection: 'row',
        // marginBottom: Platform.OS === 'ios' ? 90 : 10,
        // backgroundColor:"green"
    },
    imgIcon: {
        marginRight: 10,
    },
    modalContent: {
        borderRadius: 8,
        paddingVertical: 15,
        position: 'absolute',
        bottom: 0,
        backgroundColor: colors.White,
        paddingHorizontal: 10
    },
    modalText: {
        fontFamily: 'Manrope-Medium',
        fontSize: 16,
        fontWeight: 'bold',
        alignSelf: 'center',
        marginLeft: 15,
        color: colors.Primary
    },
    modalCon: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,

    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12,
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        // marginBottom: 10,
    },
    addText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.DeepSecondary,
        lineHeight: 22,
        alignSelf: 'center',
        marginLeft: 10,
    },
    selectMoadl: {
        fontFamily: 'Manrope-Bold',
        fontSize: 15,
        color: colors.Secondary,
        lineHeight: 14,
        marginTop: 15,
        width: '95%',
        marginBottom: 5,
        lineHeight: 20,
    },
    useMoadlText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 18,
        marginBottom: 10,
    },
    secondModalLine: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    deSelectText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        color: colors.Orange,
        alignSelf: 'center',
        marginLeft: 10,
    },
    copyfooter: {
        flexDirection: 'row',
        paddingHorizontal: 22,
        marginTop: 15,
        marginBottom: 10,
    },
    shareIcon: {
        marginTop: 8,
        marginRight: 23,
    },
    ShareHeader: {
        marginHorizontal: 15,
        marginTop: 10,
        flexDirection: "row",
        marginBottom: 12
    },
    notInt: {
        marginTop: 10,
    },
    detailsHeader: {
        paddingHorizontal: 15,
    },
    detailsText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 20,
        marginBottom: 15,
    },
    textCon: {

    },
    detailsHead: {
        color: colors.DarkGray,
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    details: {
        color: colors.Primary,
        fontFamily: 'Manrope-Ragular',
        fontSize: 16,
        fontWeight: 'bold',
    },
    Detailsline: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
        marginTop: 20,
        marginBottom: 15,
    },
    detailssecond: {
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
    },
    keyboard: {

    },
    modalIcon: {
        alignSelf: 'center',
        // marginTop: 15,
    },
    modalFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    addFlex: {
        flexDirection: 'row',
        marginVertical: 8,
    },
    ratingCon: {
        flexDirection: "row"
    },
    viewText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: 'semibold',
        fontSize: 13,
        color: colors.LightPrimary,
        marginLeft: 3,
    },
    reportHeader: {
        flexDirection: "row",
        paddingHorizontal: 15,
        marginTop: 10,
        marginBottom: 12
    },
    reportIcon: {
        marginTop: 12,
        marginRight: 10
    },
    reportText: {
        fontSize: 16,
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        marginBottom: 5
    },
    saveIcon: {
        marginLeft: 15,
        marginRight: 5
    },
    commentTexthedReplay: {
        marginTop: 20,
        flexDirection: 'row',
        marginBottom: 20
    },

    tabLabel: {
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontSize: 14
    },
    bottomInputContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff', // Adjust as per your design
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderTopWidth: 1,
        borderTopColor: '#ccc', // Optional border
    },

    shareIcons: {
        marginTop: 5,
        marginRight: 7
    },
    noRew: {
        color: colors.Primary,
        textAlign: "center",
        marginTop: "35%",
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
    }

});


export default styles;
