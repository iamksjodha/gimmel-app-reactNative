import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    mainCon: {
        backgroundColor: '#104E5B',
        flex: 1,
        paddingHorizontal: 15,
        paddingVertical:40,
        justifyContent:'space-between'
    },
    imgCon: {
        alignItems: 'center',
        justifyContent: 'center',
        height:'50%',
        // backgroundColor:'white',
        // marginTop: '10%',
        marginRight:25,
    },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 28,
        color: colors.White,
    },
    textCon: {
        // marginTop: 25,
    },
    secondText: {
        color: colors.White,
        marginTop: 18,
        fontFamily: 'Manrope-Medium',
        fontSize: 16,
    },
    buttonCon: {
        marginTop: '15%',
    },
});


export default styles;
