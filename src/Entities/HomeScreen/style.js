import { Dimensions, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.RequirdBg,
        height: '100%',
        // Ensure proper layering for refresh control
        zIndex: 1,
    },
    scroll: {
        width: '100%',
        height: '100%',
        paddingHorizontal: 12
    },
    background: {
        width: '100%',
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontFamily: 'Manrope-Medium',
        fontWeight: '700',
        fontSize: 20,
        color: 'black',
        // lineHeight: 15,
        letterSpacing: -0.23,
        textAlign: 'center',
    },
    cardText: {
        fontFamily: 'Manrope-Medium',
        fontWeight: '400',
        fontSize: 12,
        color: colors.Primary,
        lineHeight: 15,
        letterSpacing: -0.23,
        textAlign: 'center',
    },
    cardCon: {
        width: 170,
        height: 120,
        marginRight: -2,

        // marginHorizontal: 4,

    },
    bgImage: {
        width: "100%",
        height: "100%",
    },
    innerCon: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#104e5b80",
    },
    categoryText: {
        color: colors.White,
        fontFamily: "Manrope-Bold",
        fontWeight: "600",
        fontSize: 14
    },
    savedText: {
        color: colors.Orange
    },
    secondCardText: {
        fontFamily: 'Manrope-Medium',
        fontWeight: '400',
        fontSize: 12,
        color: colors.Orange,
        lineHeight: 15,
        letterSpacing: -0.23,
        textAlign: 'center',
    },
    secondCardCon: {
        backgroundColor: colors.DeepOrange,
        borderRadius: 8,
        padding: 10,
        marginLeft: 10,
        flexDirection: 'row',
        marginRight: 10,
    },
    icon: {
        alignSelf: 'center',
        marginRight: 5,
    },
    line: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
    },
    container: {
        marginTop: 5,
        // width:"100%",
        // height:"100%",
        // justifyContent:"center"
    },
    decoCon: {
        width: '100%',
        backgroundColor: colors.DeepOrange,
        paddingVertical: 20,
        marginVertical: 5,
        borderTopColor: colors.Orange,
        borderBottomColor: colors.Orange,
        borderBottomWidth: 1,
        borderTopWidth: 1
    },
    textDecoCon: {
        width: '100%',
        paddingHorizontal: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardMainCon: {
        marginHorizontal: 10,
        marginVertical: 15,
    },
    textDecoration: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        lineHeight: 20,
        // width: '90%',
    },
    privacyText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Orange,
        textDecorationLine: 'underline',
        lineHeight: 20,
    },
    imageCon: {
        width: 240,
        height: 150,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: 8,
    },
    choiesText: {
        fontFamily: 'Manrope-ExtraBold',
        fontSize: 14,
        fontWeight: '900',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 5,
        width: 180,
    },
    aboutCon: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
    },
    aboutText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        color: colors.Orange,
        letterSpacing: -0.5,
        width: '85%',
    },
    removeIcon: {
        marginTop: 5,
    },
    aboutMainCon: {
        backgroundColor: colors.DeepOrange,
        borderWidth: 1,
        borderColor: colors.Orange,
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    paddingCon: {
        paddingHorizontal: 8,
        marginVertical: 5,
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
        alignSelf: 'center',
        marginLeft: 10
    },
    modalCon: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 12,
        paddingHorizontal: 15,
    },
    modalIcon: {
        width: 25,
        height: 25,
    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12,
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 15,
        marginBottom: 5
    },
    secondModalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginBottom: 12,
    },
    selectMoadl: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.DarkGray,
        lineHeight: 14,
        // marginBottom:10
    },
    useMoadlText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        lineHeight: 16,
        marginTop: 15,
    },
    modalFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 13
    },
    dropdownIcon: {
        alignSelf: 'center',
        marginTop: 15,
    },
    upIcon: {
        alignSelf: 'center',
        marginTop: 15,
        width: 5,
        height: 5
    },
    addFlex: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
    },
    addText: {
        fontFamily: 'Manrope-Bold',
        fontFamily: 'bold',
        fontSize: 16,
        color: colors.DarkGray,
        lineHeight: 22,
        alignSelf: 'center',
        marginLeft: 10,
    },
    textarea: {
        color: colors.DarkGray,
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
        fontWeight: 'bold',
        marginBottom: 5
    },
    choicesText: {
        color: colors.Primary,
        fontSize: 14,
        fontWeight: "400",
        width: "100%",
        fontFamily: 'Manrope-Bold',
    },
    shortBY: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: "gray",
    },
    dropDownCon: {
        marginTop: 24,
    },
    switchText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: "semibold",
        color: colors.Primary,
        marginTop: 3
    },
    toggleContainer: {
        borderWidth: 2,
        borderColor: colors.Primary,
        borderRadius: 22,
        marginBottom: 5
    },
    age: {
        marginTop: 10,
        marginBottom: 15
    },
    switch: {
        marginTop: 5
    },
    textStyle: {
        fontSize: 12,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: "bold"
    },
    switchTexts: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: "gray",
    },
    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        color: colors.Primary,
        marginBottom: 8
    },
    filterinput: {
        fontWeight: 'bold',
        color: colors.Primary,
        fontSize: 16,
        marginLeft: 5,
    },
    difficulty: {
        marginBottom: 10
    },
    track: {
        height: 10,
        backgroundColor: colors.Black,
    },
    selectedTrack: {
        backgroundColor: colors.Orange,

    },
    unselectedTrack: {
        backgroundColor: '#ddd',
        borderRadius: 8
    },
    thumb: {
        width: 25,
        height: 25,
        backgroundColor: colors.Primary,
        borderRadius: 16,
    },
    slider: {
        color: colors.Primary,
        fontSize: 14,
    },
    sliderCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 10,
    },
    radio: {
        marginVertical: 3
    },
    selectText: {
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
    },
    primary: {
        marginBottom: 15,
        marginTop: 15
    },
    chipText: {
        color: "white",
        marginHorizontal: 5,
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
    },
    chip: {
        flexDirection: "row",
        backgroundColor: colors.Orange,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 5,
        marginRight: 5,
        marginBottom: 5,
        alignItems: 'center',
    },
    removeIcons: {
        marginTop: 4,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        marginTop: 5
    },
    chipCon: {
        marginTop: 6,
        marginBottom: 25
    },
    time: {
        marginBottom: 15
    },
    dropdownCon: {
        width: '100%',
        marginTop: 4
    },
    remove: {
        marginTop: 3,
        marginRight: 10
    },
    modalCons: {
        flexDirection: 'row',
        marginVertical: 12,
        justifyContent: "space-between"
    },
    topSlider: {
        width: 120,
        height: 60,
    },
    categoriesText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '700',
        fontSize: 16,
        color: colors.Primary
    },
    cateCon: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 10,
        marginTop: 18,
        marginBottom: 5

    },
    seeFullCat: {
        fontFamily: 'Manrope-Medium',
        fontSize: 12,
        color: colors.Orange

    },
    Recommended: {
        paddingHorizontal: 10,
        // marginTop:12
    },
    RecommendedText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '700',
        fontSize: 16,
        color: colors.Primary
    },
    numberText: {
        color: colors.White,
        fontFamily: 'Manrope-Bold',
        textAlign: "center",
    },
    numberCon: {
        backgroundColor: colors.Orange,
        width: 22,
        height: 22,
        borderRadius: 20,
        marginTop: 10,
        marginRight: 20
    },
    // cardMainCon: {
    //     marginTop: 5,
    //     marginBottom:10,
    //     height:115,
    //     width:150,
    //     marginHorizontal:10,

    // },
    image: {
        width: 240,
        height: 150,
        objectFit: 'cover',
        borderRadius: 8,
    },
    videoText: {
        width: 155,
        marginLeft: 5
    },
    wordslimt: {
        color: colors.DarkGray,
        textAlign: "left",
        marginTop: 10,
        fontFamily: 'Manrope-Medium',
    },
    timeOverlay: {
        position: 'absolute',
        bottom: 25,
        left: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    timeTexts: {
        color: colors.White,
        fontSize: 10,
        fontFamily: 'Manrope-Bold',
    },
    topic: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        alignSelf: 'center',
        marginLeft: 23,
    }
});


export default styles;


