import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {

        color: colors.White,
        // width: "100%"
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
        marginLeft: 10,
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        paddingHorizontal: 15,
        paddingBottom: 12,
        // marginTop: Platform.OS === 'ios' ? "6%" : 0,
    },
    line: {
        // borderWidth: 0.3,
        borderWidth: Platform.OS === 'ios' ? 0.4 : 0.3,
        borderColor: colors.DarkGray,

    },
    cateCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        marginBottom: 5,
        marginTop: 10
    },
    categoriesText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '700',
        fontSize: 16,
        color: colors.Primary,
    },
    seeFullCat: {
        fontFamily: 'Manrope-Medium',
        fontSize: 12,
        color: colors.Orange,

    },
    scroll: {
        // marginVertical: 8,
        width: '100%',
        height: '100%',
    },
    cardCon: {
        borderRadius: 8,
        width: 170,
        height: 120,
        marginRight: 15,
        marginTop: 5,
        // backgroundColor:"black"
    },
    imgText: {
        color: 'black',
        width: "40%",

    },
    sliderCon: {
        height: 180,
    },
    ScrollCon: {
        flexGrow: 1,
        height: "100%"
    },
    mainimg: {
        marginRight: 10,
    },
    thumbnail: {
        width: "100%",
        height: "100%",
        borderRadius: 8
    },

    cardMainCon: {
        marginTop: 5,
        marginBottom: 5,
        height: 95,
        width: 150,
        marginHorizontal: 5,

    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: 8,
    },
    videoText: {
        width: 155,
        marginLeft: 5
    },
    choicesText: {
        color: colors.Primary,
        fontSize: 12,
        fontWeight: '800',
        lineHeight: 15,
        fontFamily: 'Manrope-Bold',

    },
});

export default styles;

