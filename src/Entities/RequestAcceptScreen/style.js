import { StyleSheet } from 'react-native';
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
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    lable: {
        fontFamily: 'Manrope-Medium',
        fontSize: 14,
        color: colors.DarkGray,
        marginBottom: 5,
    },
    requestCon:{
        paddingHorizontal:15,
        marginTop:10
    },
    number:{
        marginTop:5,
        fontSize:14,
        fontFamily: 'Manrope-SemiBold',
        color:colors.DeepGary
    },
    button:{
        paddingHorizontal:15,
        marginTop:10,
    },
    lines: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
        // marginTop:"40%"
    },
    inputCon:{
        marginTop:20
    },
    inputText:{
        color:colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontWeight:"600",
        fontSize:14,
    }
    
});

export default styles;

