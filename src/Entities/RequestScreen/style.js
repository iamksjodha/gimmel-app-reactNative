import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        color: colors.White,
    },
    safeArea: {
        flex: 1,
        backgroundColor: colors.White,
    },
    requestButton: {
        borderColor: colors.Primary,
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
        backgroundColor: colors.LightBlue,
        justifyContent: "center",
        marginTop: 10
    },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        marginTop: 10,
    },
    addIcon: {
        flexDirection: 'row',
        marginTop: 3
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingBottom: 12,
    },
    line: {
        borderWidth: Platform.OS === 'ios' ? 0.5 : 0.3,
        borderColor: colors.DarkGray,
    },
    requirdCon: {
        paddingHorizontal: 15,
        paddingBottom: 80
    },
    requirdBox: {
        borderWidth: 1,
        borderColor: colors.LightPrimary,
        backgroundColor: colors.RequirdBg,
        borderRadius: 8,
        marginTop: 15,
        padding: 10,
        width: "100%"
    },
    requirdTitle: {
        fontFamily: 'Manrope-Bold',
        fontWeight: 'bold',
        color: colors.Primary,
        fontSize: 17,
    },
    requirdText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: 'semibold',
        color: colors.LightPrimary,
        fontSize: 14,
        marginTop: 3

    },
    requridList: {
        paddingBottom: "25%"
    },
    textContaner: {
        width: "90%"
    },
    textMainCont: {
        justifyContent: "space-between",
        flexDirection: "row",
        width: "100%"
    },
    nodata: {
        color: colors.Primary,
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
        width: 330,
        textAlign: "center"
    }
});

export default styles;

