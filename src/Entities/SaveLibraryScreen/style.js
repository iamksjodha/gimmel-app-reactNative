import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        // color: colors.White,
    },
    safeArea: {
        backgroundColor: colors.RequirdBg,
        flex: 1,
    },
    buttonCon: {
        borderColor: colors.Primary,
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
        backgroundColor: colors.LightBlue,
        justifyContent: "center"
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        // paddingTop: 20,
        paddingBottom: 12,

    },
    addIcon: {
        flexDirection: 'row',
    },
    searchicon: {
        marginRight: 16,
    },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        marginLeft: 8,
    },
    line: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    modalFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderWidth: 1,
        color: colors.LightGray,
        borderRadius: 10,
        paddingHorizontal: 16,
        borderColor: colors.DarkGray,
    },
    useMoadlText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 10,
        marginBottom: 8,
    },
    modalIcon: {
        alignSelf: 'center',
    },
    addFlex: {
        flexDirection: 'row',
        marginVertical: 8,
    },
    selectText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '500',
        fontSize: 14,
        alignSelf: 'center',
        marginLeft: 10,
    },
    modalContainer: {
        borderWidth: 1,
        borderColor: colors.DarkGray,
        borderRadius: 10,
        marginTop: 5,
        paddingHorizontal: 10,
    },
    shortBy: {
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        fontSize: 14,
        color: colors.DarkGray,
        marginTop: 15,
    },
    folder: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: colors.LightBlue,
        borderWidth: 1.5,
        borderRadius: 10,
        padding: 13,
        marginTop: 15,
        borderColor: colors.Primary,
        alignItems: 'center',
        marginVertical: 5,
    },
    folderName: {
        flexDirection: 'row',
    },
    folderText: {
        fontSize: 16,
        color: colors.Primary,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Medium',
        marginLeft: 10,

        textTransform: 'capitalize'
    },
    addFolder: {
        flexDirection: 'row',
    },
    // scrollContainer: {
    //     // paddingHorizontal: 10,
    //     // paddingTop: 20,
    // },
    addFolderText: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Medium',
        color: colors.Primary,
        marginLeft: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        bottom: Platform.OS === 'ios' ? "0%" : "100%",
    },
    pluseIcon: {
        bottom: Platform.OS === 'ios' ? "0%" : "100%",
    },
    add: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        width: '100%',
        marginTop: Platform.OS === 'ios' ? "8%" : "14%",
        marginBottom: Platform.OS === 'ios' ? "5%" : '0%'
        // bottom: Platform.OS === 'ios' ? "0%" : "6%",

    },
    modalContent: {
        borderRadius: 8,
        paddingVertical: 15,
        width: '100%'
        //position: 'absolute',
        //bottom: 0,
    },
    modalText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        alignSelf: 'center',
        marginLeft: 10,
    },
    modalCon: {
        flexDirection: 'row',

    },
    modalCons: {
        flexDirection: 'row',
        marginTop: 15,
    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12,
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: "bold",
        color: colors.Primary,
        marginBottom: 8
    },
    removeIcon: {
        // marginTop: 3,
        // marginRight: 10
    },
    folderIconCon: {
        flexDirection: "row",
        width: '100%',
        justifyContent: "space-between",
        paddingRight: 15,
        marginTop: 30,
        marginBottom: 20,
        paddingLeft: 3
    },
    input: {
        flex: 1,
    },
    inputNew: {
        fontFamily: "Manrope-SemiBold", fontSize: 14, fontWeight: "600", color: colors.Primary,
    },
    Deleteline: {
        borderWidth: 1,
        borderColor: colors.DarkGray,
    },
    ModelWidth: {
        width: "95%"
    },
    dropdown: {
        borderWidth: 0,
        paddingHorizontal: 10,
        height: 50,
        justifyContent: 'center',
    },
    dropdownContainer: {
        borderWidth: 0,
    },
    text: {
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center',
    },
    icon: {
        position: 'absolute',
        left: -10,
    },
    dropdownCon: {
        flexDirection: "row",
        backgroundColor: colors.RequirdBg,
    },
    ButtonCon: {
        paddingHorizontal: 15,
        paddingVertical: 15,
        paddingBottom: 25,
        backgroundColor: colors.White,
        borderTopWidth: 0.3,
        borderTopColor: colors.DarkGray,
    },
    selectedFolderText: {
        color: colors.Orange,
    },
    scrollContainer: {
        // height:"83%"
        height: Platform.OS === 'ios' ? "88%" : "89%",
    },
    nodata: {
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
        fontWeight: "700",
        textAlign: "center",
        color: colors.Primary,
    },
    videoListCon: {
        flexDirection: "row",
        marginTop: 15,
        justifyContent: "space-between"
    },
    videoTextHed: {
        fontSize: 14,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color: colors.Primary,
        width: "92%",
    },
    videoTextCon: {
        width: "55%",
        marginLeft: 10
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
    image: {
        width: 150,
        height: 80,
        borderRadius: 8
    },
});

export default styles;


