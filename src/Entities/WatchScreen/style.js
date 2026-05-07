import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({

    Container: {
        flexGrow: 1,
        backgroundColor: colors.White,
        // height: '100%',

    },
    headerCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // marginVertical: 10,
        paddingBottom: 10,
        paddingHorizontal: 15,
    },
    viewRepliesBtn: {
        paddingVertical: 4,
        paddingLeft: 40,
    },
    viewRepliesText: {
        fontSize: 13,
        color: '#007bff',
    },
    repliesContainer: {
        paddingLeft: 40,
        paddingTop: 4,
    },
    replyItem: {
        // flexDirection: 'row',
        // alignItems: 'center',
        marginBottom: 6,
    },

    image: {
        width: 32,
        height: 32,
        borderRadius: 32,

        backgroundColor: colors.LightGray
    },
    content: {
        flex: 1,
        // marginTop:10
        // paddingBottom:250
    },
    inputContainer: {
        marginTop: 5, // Further reduced top margin for minimal spacing
        flexDirection: 'row',
        paddingBottom: Platform.OS === 'ios' ? 20 : 10, // Add bottom padding to fill the notch area
        alignItems: 'center', // Ensure proper alignment
        minHeight: 45, // Further reduced minimum height for minimal spacing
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
    inputWrapper: {
        width: "90%",
        marginLeft: "5%",
        paddingHorizontal: 8, // Reduced horizontal padding
    },
    inputContainerWrapper: {
        backgroundColor: colors.White,
        borderTopWidth: 1,
        borderTopColor: colors.LightGray,
        paddingBottom: 0,
        marginBottom: Platform.OS === 'ios' ? -20 : 0,
        elevation: 5,
        shadowColor: colors.Black,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        ...(Platform.OS === 'android' && {
            elevation: 8,
        }),
        minHeight: 65,
        width: '100%',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'bottom 0.3s ease',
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
        zIndex: 100
    },
    contantCon: {
        paddingHorizontal: 15,
        minHeight: '100%',
        // paddingBottom: 100,
    },
    ratingIcon: {
        alignItems: 'center',
    },
    tabContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        // paddingVertical: 10,
        backgroundColor: "#fff",
    },
    tabButton: {
        paddingVertical: Platform.OS === "android" ? 12 : 15,
        paddingHorizontal: 20,
        width: '50%',
        alignItems: 'center',

        borderBottomWidth: 0,
        borderBottomColor: "#ddd",
        // borderRadius: 5,
    },
    activeTab: {
        borderBottomWidth: 2,

        borderBottomColor: colors.Primary,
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
        alignItems: 'center',
        marginRight: 10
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
        // marginTop:25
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
        paddingVertical: 8,
    },
    shareSaveIcon: {
        width: '100%',
        marginTop: 10,
        justifyContent: 'space-between',
        flexDirection: 'row',
        backgroundColor: "#fff"
    },
    smallShareIcon: {
        marginRight: 5,
        marginLeft: 10
    },
    tabView: {
        flexGrow: 1,
        // height: "auto",
        // paddingBottom: Platform.OS === 'ios' ? "32%" : 0,
        // backgroundColor:'red'
    },
    tabbarText: {
        color: colors.Primary,
        fontSize: 13,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Bold',
    },
    tabText: {
        color: colors.Primary,
        fontSize: 16,
        fontFamily: "Manrope-Bold",
        fontWeight: "600",
        opacity: 0.75
    },
    activeText: {
        opacity: 1
    },
    tabContent: {
        flexGrow: 1,
        backgroundColor: '#fff',
        width: '100%',
        // minHeight:200,
        height: '80%',
    },
    cardCon: {
        backgroundColor: colors.LightBlue,
        borderRadius: 8,
        // padding: 10,
        justifyContent: 'center',
        textAlignVertical: 'center',
        marginRight: 10,
        width: 120,
        height: 35,
        // borderWidth: 1,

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
        height: 38,
        marginTop: 10,
        marginBottom: 10,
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
        color: colors.Primary,
        lineHeight: 20,
        marginTop: 5,
    },
    questionText: {
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
        color: colors.Primary,
        fontWeight: '900',
        lineHeight: 24,
        marginTop: 14,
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
        marginTop: 10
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
        // marginBottom: "30%",
    },
    line: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        // marginTop:-50
    },
    commentCon: {

    },
    commentTexthed: {
        marginTop: 20,
        flexDirection: 'row',
    },
    commentText: {
        color: colors.GrayComment,
        // width: '50%',
        marginLeft: 10,
        fontSize: 14,
        fontFamily: 'Manrope-Medium',
        fontWeight: '500',

    },
    likeCon: {
        flexDirection: 'row',
        alignItems: 'center'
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
        fontWeight: '500',
        alignSelf: 'center',
        color: colors.Primary,
        marginLeft: 10
    },
    modalCon: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,

    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12,
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 12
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
    },
    useMoadlText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        // lineHeight: 16,
        // marginTop: 18,
        // marginBottom: 15,
    },
    secondModalLine: {
        borderWidth: 1,
        borderColor: colors.Gray,
        opacity: 0.25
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
        alignItems: 'center',
        // marginTop: 15,
        marginBottom: 10,
    },
    shareIcon: {
        marginTop: 8,
        marginRight: 12,
        marginLeft: -8
    },
    ShareHeader: {
        marginHorizontal: 15,
        marginTop: 10,
        flexDirection: "row",
        alignItems: 'center'
        // marginBottom: 12
    },
    notInt: {
        marginTop: 16,
    },
    detailsHeader: {
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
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
        borderBottomWidth: 1,
        borderColor: colors.Gray25,

        paddingBottom: 22,
        marginTop: 16,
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
        marginVertical: 12
    },
    Detailsline: {

    },
    detailssecond: {
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
    },
    keyboard: {
        paddingHorizontal: 8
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
        letterSpacing: -0.53,
        // marginLeft: 3,
    },
    reportHeader: {
        flexDirection: "row",
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        // marginTop: 5,
        marginBottom: 8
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
    keyboardAvoidingContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.White,
        zIndex: 1000,
        ...(Platform.OS === 'android' && {
            elevation: 5,
            shadowColor: colors.Black,
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        }),
        ...(Platform.OS === 'ios' && {
            shadowColor: colors.Black,
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        }),
    },
    inputSection: {
        backgroundColor: colors.White,
        paddingBottom: Platform.OS === 'ios' ? 20 : 10,
        borderTopWidth: 1,
        borderTopColor: colors.LightGray,
    },
    androidInputContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.White,
        zIndex: 1000,
        elevation: 5,
        shadowColor: colors.Black,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    shareIcons: {
        marginTop: 5,
        marginRight: 7
    },
    noRew: {
        color: colors.Primary,
        textAlign: "center",
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
    }

});


export default styles;
