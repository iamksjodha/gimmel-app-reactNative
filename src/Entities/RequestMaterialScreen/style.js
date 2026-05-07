import { Platform, StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        color: colors.White,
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
    contantCon:{
        backgroundColor:colors.White,
        flex:1,
        paddingHorizontal:15,

    },
    loadingCon:{
        borderColor:colors.DeepGary,
        backgroundColor:colors.SoftGary,
        borderWidth:1,
        borderRadius:8,
        marginTop:20
    },
    loadingimg:{
        marginTop:10,
    },
    loadingText:{
        color:colors.LightPrimary,
        fontSize:16,
        fontFamily: 'Manrope-Bold',
        paddingHorizontal:15,
        textAlign:"center",
        marginBottom:20,
        marginTop:10
    },
    requestCon:{
       marginVertical:10
    },
    lable: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        color: colors.DarkGray,
        marginBottom: 5,
        marginTop:10
    },
    inputText:{
        color:colors.Primary,
        fontFamily: 'Manrope-Bold',
        fontWeight:"700",
        fontSize:14,
    },
    inputCon:{
        marginTop:5
    },
});

export default styles;

