import { Platform, StatusBar, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    mainCon: {
        backgroundColor: '#104E5B',
        flex: 1,
        paddingHorizontal: 15,
        paddingVertical:40,
        justifyContent:'space-between'
    },
    otpInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginHorizontal:20,
        // marginHorizontal: '12%',
        marginTop: 42
      },
      otpInput:{
        width:50,
        height:50,
        fontSize:20,
        color:colors.Orange
      },
      textContainer : {
        alignItems: 'center',
        paddingVertical: 20,
      },
      buttonContainer: {
        paddingHorizontal: 15,
        paddingBottom:40
    },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingTop: Platform.OS === "android"? StatusBar.currentHeight :StatusBar.currentHeight+55,
        backgroundColor: colors.White,
        shadowColor: colors.Primary,
        shadowOffset: { width: 0, height: 10 }, // Shift shadow only downward
        shadowOpacity: 0.4, // Reduce opacity for a softer shadow
        shadowRadius: 5, // Increase radius for smooth spread
        elevation: 6,
        zIndex: 1,
    },
    headerText: {
        fontSize: 16,
        fontFamily: 'Manrope-SemiBold',
        fontWeight:"500",
        marginLeft: 12,
        color: colors.Primary
    },
    keyboardAVoiding: {
        flex: 1,
        justifyContent:"space-between",
        backgroundColor: colors.White,
    },
    imgCon: {
        alignItems: 'center',
        justifyContent: 'center',
        height:'50%',
        // backgroundColor:'white',
        // marginTop: '10%',
        marginRight:25,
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
