import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const styles = StyleSheet.create({
    safeView: {
        flex: 1,
        backgroundColor: colors.White
    },
    container: {
        // flex: 1,
        backgroundColor: colors.RequirdBg,
        paddingHorizontal: 20,
        width: '100%',


    },
    savedText: {
        color: colors.Orange
    },
    historyitem: {
        flexDirection: 'row',
        alignItems: 'center',
        // width:'65%',
        // backgroundColor:'red'
    },
    searchHistry: {
        flexDirection: 'row',
        marginTop: 20,
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    historyText: {
        lineHeight: 20,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        opacity: 0.75,
        color: "black",
        textAlign: "left",
        alignItems: "flex-start",
        marginTop: 10
    },
    textContainer: {
        width: '90%',
        marginLeft: 15,
    },
    roundIcon: {
        marginTop: 8,

    },
    imgContainer: {
        // width: '%',
        marginHorizontal: 10
    },
    historyTexts: {
        color: colors.Gray,
        marginRight: 10,
        lineHeight: 20,
        marginLeft: 8,
        fontFamily: 'Manrope-SemiBold',
    },
    modalContent: {
        borderRadius: 8,
        paddingVertical: 15,
        position: 'absolute',
        bottom: 0, // Increased margin to avoid tab bar
        left: 0,
        right: 0,
        // marginHorizontal: 16,
        maxHeight: '75%', // Ensure it doesn't exceed screen height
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
        alignItems: "center",
        marginVertical: 18,
        // marginBottom:15,
        justifyContent: "space-between",
    },
    modalLine: {
        borderWidth: 0.5,
        borderColor: colors.Secondary,
        marginVertical: 12
    },
    wrapperCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 10,
        marginTop: 10
    },
    removeIcon: {
        marginTop: 5,
        marginRight: 10
    },
    line: {
        width: "100%",
        height: 0.8,
        backgroundColor: colors.LightGray,
    },
    shortBY: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: "gray",
    },
    dropDownCon: {
        marginTop: 24
    },
    switchText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        fontWeight: '600',
        color: colors.Primary,

        // marginTop: 3
    },
    toggleContainer: {
        borderWidth: 2,
        borderColor: colors.Primary,
        borderRadius: 22,
        // marginBottom: 10,
    },
    age: {
        marginTop: 10,
        marginBottom: 15
    },
    switch: {
        // marginTop: 6
    },
    textStyle: {
        fontSize: 12,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: "bold"
    },
    switchTexts: {
        fontFamily: 'Manrope-Bold',
        fontWeight: 'bold',
        fontSize: 14,
        color: "gray",
        marginBottom: 8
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
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Bold'
    },
    sliderCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        // paddingHorizontal: 10,
    },
    radio: {
        marginVertical: 3
    },
    selectText: {
        fontSize: 14,
        fontFamily: 'Manrope-Bold',
        marginLeft: 8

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
        paddingVertical: 2,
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
    main: {
        backgroundColor: colors.RequirdBg,
        height: '100%'
    },
    safeArea: {
        // flexGrow: 1,
        backgroundColor: colors.White,
        height: '100%',
    },
    scroll: {
        marginHorizontal: 5,
        marginVertical: 8,
        width: '100%',
        height: '100%'
    },
    cardCon: {
        backgroundColor: colors.SoftGary,
        borderRadius: 8,
        padding: 10,
        marginLeft: 10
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
        marginRight: 10
    },
    cardText: {
        fontFamily: 'Manrope-Medium',
        fontWeight: '400',
        fontSize: 12,
        color: colors.Primary,
        lineHeight: 15,
        letterSpacing: -0.23,
        textAlign: 'center'
    },
    icon: {
        alignSelf: 'center',
        marginRight: 5
    },
    noDataText: {
        color: "black",
        textAlign: "center",
        marginTop: 20,
        fontSize: 14,
        fontFamily: 'Manrope-Medium',
        fontWeight: '400',
    },
    modalCons: {
        flexDirection: 'row',
        marginVertical: 12,
    },
    image: {
        width: 79,
        height: 48,
        objectFit: 'cover',
    },
    filtericon: {
        flexDirection: "row"
    },
    modalConH: {
        flexDirection: 'row',
        paddingTop: 6,
        paddingBottom: 12,
        justifyContent: "space-between",
        paddingHorizontal: 15
    },
    difficultyCon: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 14,
        color: "gray",
        marginBottom: 8
    },
    input: {
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontWeight: 'bold',
        fontSize: 16
    }
});

export default styles;
