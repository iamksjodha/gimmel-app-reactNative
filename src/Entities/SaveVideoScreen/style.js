import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        color: colors.White,
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        alignItems: "center",
        // paddingTop: 20,
        paddingBottom: 12,
    },
    buttonCon: {
        borderColor: colors.Primary,
        borderWidth: 1,
        borderRadius: 20,
        height: 30,
        paddingHorizontal: 10,
        // paddingVertical: 5,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.LightBlue,
    },
    addIcon: {
        flexDirection: 'row',
    },
    searchicon: {
        marginRight: 16,
    },
    input: { fontFamily: "Manrope-SemiBold", fontSize: 14, fontWeight: "600", color: colors.Primary },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,

        // height: 20
    },
    backIcon: {
        flexDirection: "row",
        width: "65%",
        height: 50,
        alignItems: "center",
    },
    line: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    safeArea: {
        flex: 1,
        backgroundColor: colors.White,
        // paddingHorizontal: 15,
    },
    shortBY: {
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        fontSize: 14,
        color: colors.DarkGray,
        marginTop: 5,
        marginBottom: 5,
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
    menuIcon: {
        marginTop: 30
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
        backgroundColor: colors.RequirdBg
    },
    shortBy: {
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        fontSize: 14,
        color: colors.DarkGray,
        marginTop: 15,
    },
    ButtonCon: {
        paddingHorizontal: 15,
        paddingVertical: 15,
        backgroundColor: colors.White,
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
    addFolderText: {
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Medium',
        color: colors.Primary,
        marginLeft: 8,
    },
    add: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        bottom: 60,
        padding: 20,
        backgroundColor: colors.White,
        borderRadius: 8,
        width: '100%',
    },
    menuIcons: {
        marginTop: 3
    },
    image: {
        width: 150,
        height: 80,
        borderRadius: 8
    },
    ModelWidth: {
        width: "95%"
    },
    folderIconCon: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingRight: 15,
        marginTop: 30,
        marginBottom: 20,
        paddingLeft: 5,
        width: '100%'
    },
    modalText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        alignSelf: 'center',
        marginLeft: 10,
    },
    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: "bold",
        color: colors.Primary,
        marginBottom: 8
    },
    modalContent: {
        borderRadius: 8,
        paddingVertical: 15,
        width: '100%',
        // backgroundColor:'red'
        // position: 'absolute',
        // bottom: 0,
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    modalCon: {
        flexDirection: 'row',

    },
    modalCons: {
        flexDirection: 'row',
        marginTop: 15,
    },
    selectedFolderText: {
        color: colors.Orange,
    },
    nodata: {
        color: colors.Primary,
        fontFamily: 'Manrope-SemiBold',
        fontSize: 18,
        fontWeight: "bold",
    }

})

export default styles;