import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    container:{
        flex: 1,
         color:colors.White,
    },
    header: {
        backgroundColor: colors.White,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        // paddingTop: 5,
        paddingBottom:12,
    },
    addIcon: {
        flexDirection: 'row',
    },
    searchicon: {
        marginRight: 16,
    },
    headerText: {
        fontFamily: 'Manrope-Bold',
        fontSize: 14,
        fontWeight: 'bold',
        color: colors.Primary,
        marginTop:6,
        marginLeft:7
    },
    backIcon:{
        flexDirection:"row"
    },
    line: {
        borderWidth: 0.3,
        borderColor: colors.DarkGray,
    },
    safeArea: {
        flex: 1,
        backgroundColor: colors.White,
    },
    shortBY:{
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        fontSize: 14,
        color:colors.DarkGray,
        marginTop:5,
        marginBottom:5,
    },
    videoListCon:{
        flexDirection:"row",
        marginTop:15,
        justifyContent:"space-between"
    },
    videoTextHed:{
        fontSize:14,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color:colors.Primary,
        width:"92%",

    },
    videoTextCon:{
        width:"48%",
        marginLeft:10
    },
    secondText:{
        fontSize:12,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color:colors.LightPrimary,
        marginTop:3
    },
    thirdText:{
        fontSize:12,
        fontFamily: 'Manrope-Medium',
        fontWeight: 'bold',
        color:colors.DeepGary,
        marginTop:3
    },
    menuIcon:{
        marginTop:30
    },
    filterIcon:{
        marginTop:7
    },
    image: {
        width: 150,
        height: 80,
        borderRadius:8
    },
    noDataText: {
        fontSize: 16,
        color: colors.gray, 
        textAlign: 'center',
        marginTop: 20,
    }
})

export default styles;