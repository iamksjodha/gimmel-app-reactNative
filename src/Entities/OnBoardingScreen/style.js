import { StyleSheet, Dimensions, Platform } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    safeContainer: {
        flex: 1,
        backgroundColor: colors.White,
        paddingBottom: 10
    },
    container: {
        height: '100%',
    },
    ageInput: {
        color: colors.Orange,
        fontSize: 16,
        fontFamily: 'Manrope-Bold',
        fontWeight: "600"
    },
    ageText: {
        color: colors.DarkGray,
        fontFamily: 'Manrope-Bold',
        fontWeight: '700',
        fontSize: 14,
    },
    errorMessage: {
        color: 'red',
        fontSize: 12,
        marginTop: 4,
        fontFamily: "Manrope-Medium",
        textAlign: "center",
        fontWeight: "500"
    },
    slide: {
        width,
        // height,
        marginBottom: Platform.OS === 'ios' ? '25%' : '0%',
        // paddingHorizontal: 15
    },
    scroll: {
        paddingHorizontal: 15,
        marginBottom: Platform.OS === 'ios' ? '50%' : '50%',
        flex: 1
    },
    imageCon: {
        alignItems: 'center',
        justifyContent: "center",
        // paddingTop:10
    },
    label: {
        fontFamily: 'Manrope-Bold',
        fontSize: 26,
        color: colors.Primary,
        fontWeight: Platform.OS === "android" ? '700' : '800',
        lineHeight: 32,
        marginBottom: '3%'
    },
    edLabel: {
        fontFamily: 'Manrope-ExtraBold',
        fontSize: 28,
        color: colors.Primary,
        lineHeight: 32,
        fontWeight: '900',
        marginBottom: '5%'
    },
    text: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        color: colors.Secondary,
        lineHeight: 14,
        fontWeight: 'bold',
    },
    secondButton: {
        padding: 15,
        borderWidth: 1,
        marginVertical: 8,
        borderRadius: 10,
    },
    buttonText: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
        textAlign: 'center'
    },
    cardCon: {
        // marginTop: '5%',
        marginBottom: 20,
    },
    deSelectText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        color: colors.Orange,
        alignSelf: 'center',
        marginLeft: 10
    },
    selectText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '600',
        fontSize: 16,
        alignSelf: 'center',
        marginLeft: 10,
        letterSpacing: -0.4
    },
    cardsText: {
        fontFamily: 'Manrope-Bold',
        fontWeight: '600',
        fontSize: 16,
        width: "90%",
        alignSelf: 'center',
        marginLeft: 10,
        letterSpacing: 0.5
    },
    selectCon: {
        flexDirection: 'row',
        marginVertical: 8,
        width: "90%",
    },
    radioCon: {
        marginVertical: 6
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

    numText2: {
        marginTop: '4%',
        marginLeft: 8,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        color: colors.Primary
    },
    numText1: {
        marginTop: '4%',
        marginRight: 8,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        color: colors.Primary
    },
    rangeCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: -6,
        width: "100%",
    },
    cardText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        color: colors.Orange
    },
    yearText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        fontSize: 16,
        color: colors.Primary
    },
    cardMainCon: {
        flexDirection: 'row',

        justifyContent: 'space-around',
        borderWidth: 1,
        borderColor: colors.Secondary,
        padding: 16,
        borderRadius: 10,
        marginTop: 16
    },
    cardTextCon: {
        flexDirection: 'row',
        width: '60%',
        justifyContent: 'space-around',
        alignItems: "center"
    },
    thumb: {
        width: 25,
        height: 25,
        backgroundColor: colors.Primary,
        borderRadius: 16,
    },

    skipCon: {
        marginLeft: '50%'
    },
    nextCon: {
        marginRight: '50%'
    },
    button: {
        marginBottom: "30%"
    },
    radioContainer: {
        paddingVertical: 5,
    },
    radioButton: {
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: colors.Secondary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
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
    cardConTime: {
        marginTop: "60%",
        marginBottom: '20%'
    },
    skip: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        color: colors.DarkBlack,
        alignItems: "center",
        textAlign: "center"
    },
    skipCons: {
        // marginBottom: 10,
        paddingHorizontal: 15

    },
    nextButton: {
        position: 'absolute',
        left: '1%',
        marginTop: 20,
        transform: [{ translateX: -50 }],
        marginBottom: 20,
        backgroundColor: colors.Primary,
        width: "100%"
    },
    ageText: {
        color: colors.DarkGray,
        fontFamily: 'Manrope-Bold',
        fontWeight: '700',
        fontSize: 14,
    }

});

export default styles;