import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: colors.Primary, 
        justifyContent:'space-between' ,
        paddingBottom:20
    },
    succesimg:{
        alignItems:"center",
        marginTop:"20%"
    },
    requestText:{
        textAlign:"center",
        fontFamily: 'Manrope-Bold',
        fontWeight:'900',
        fontSize:28,
        color:colors.White,
    },
    button:{
        paddingHorizontal:15,
        // marginTop:"25%"
        marginTop: Platform.OS === 'ios' ? "10%" : "25%",
    }
});

export default styles;

