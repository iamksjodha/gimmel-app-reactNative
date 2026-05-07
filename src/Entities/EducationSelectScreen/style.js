import { StyleSheet, Dimensions } from 'react-native';
import colors from '../../CommonStyleSheet/Color';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    safeContainer: {
        flex: 1,
        backgroundColor: colors.White,
        justifyContent:'space-between'
    },
    container: {
        height: '100%',
    },
    slide: {
        width,
        height:"84%",
    },
    scroll: {
        paddingHorizontal: 15,
        marginBottom: '30%'
    },
    imageCon: {
        alignItems: 'center',
        marginRight: 60
    },
    label: {
        fontFamily: 'Manrope-ExtraBold',
        fontSize: 28,
        color: colors.Primary,
        lineHeight: 32,
        fontWeight: '800',
        marginBottom: '8%'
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
        marginTop: '11%'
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
        alignSelf: 'center',
        marginLeft: 10,
        letterSpacing: 0.5
    },
    selectCon: {
        flexDirection: 'row',
        marginVertical: 8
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
    },
    rangeCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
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
        padding: 15,
        borderRadius: 10,
        marginTop: 16
    },
    cardTextCon: {
        flexDirection: 'row',
        width: '60%',
        justifyContent: 'space-around'
    },
    thumb: {
        width: 25,
        height: 25,
        backgroundColor: colors.Primary,
        borderRadius: 16,
    },
    nextCon: {
        marginRight: '50%'
    },
    button: {
        marginBottom: "20%"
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
        marginTop: "80%"
    },
    skip: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        color:colors.DarkBlack ,
        alignItems: "center",
        textAlign: "center"
    },
    skipCon: {
        marginTop:"3%"
    }

});

export default styles;