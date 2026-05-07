import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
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
    line: {
        borderWidth: 0.5,
        borderColor: colors.Secondary
    },


});

export default styles;


