import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {
        // flexGrow: 1,
        color: colors.White,
    },
    safeArea: {
        // flex: 1,
        backgroundColor: colors.White,  
    },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.Primary,
        marginTop: 5,
        marginLeft:10
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        paddingHorizontal: 15,
        paddingBottom: 12,
    },
    line: {
        borderWidth: Platform.OS === 'ios' ? 0.5 : 0.3,
        borderColor: colors.DarkGray,
    },
    lable: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight:'600',
        fontSize: 14,
        color: colors.Primary,
        marginBottom: 8,
    },
    requestCon:{
        marginHorizontal:15,
        marginTop:10,
    },
    number:{
        marginsTop:5,
        fontSize:14,
        fontFamily: 'Manrope-SemiBold',
        color:colors.DeepGary
    },
    button:{
        paddingHorizontal:15,
        marginTop:10,
        marginBottom: Platform.OS === 'ios' ? "3%" : "2%",
        // justifyContent:"flex-end"
    },
    lines: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
        // marginTop:"25%"
    },
    inputCon:{
        marginTop:5,
        // marginBottom:10
        marginBottom: Platform.OS === 'ios' ? 20 : 0,
    },
    inputText:{
        color:colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontWeight:'600',
        fontSize:14
    },
    wordslimt:{
        color:colors.DeepGary,
        marginTop:8
    }
    
});

export default styles;

