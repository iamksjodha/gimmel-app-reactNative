import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    cardMainCon: {
        borderWidth: 1,
        borderColor: colors.SoftGary,
        borderRadius: 10,
        backgroundColor: colors.White,
        marginVertical: 7,
    },
    safe: {
        paddingHorizontal: 8
    },
    imageCon: {
        width: '100%',
        height: 215,
        position:"relative"
    },
    image: {
        width: '100%',
        height: '100%',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8
    },
    ratingNumText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '400',
        fontSize: 12,
        color: colors.Orange,
        // marginHorizontal: 2
    },
    
    ratingText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '400',
        fontSize: 12,
        color: colors.Primary,
    },
    flex: {
        flexDirection: 'row',
        marginTop:10,
        marginLeft:8
    },
    ratingIcon: {
        alignSelf: 'center',
        marginRight:3
    },
    trackText: {
        width: '100%',
        fontFamily: 'Manrope-Bold',
        fontWeight: 'bold',
        fontSize: 17,
        color: colors.Primary,
        lineHeight: 20,
        marginTop: 3
    },
    addText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '400',
        fontSize: 14,
        color: colors.LightPrimary,
        letterSpacing: -0.70,
        marginTop: 3,
        marginBottom: 10
    },
    timeText: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '400',
        fontSize: 14,
        color: colors.Orange,
        letterSpacing: -0.70,
        marginTop: 5,
        marginBottom: 10
    },
    justFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginLeft: 8
    },
    dwonIcon: {
        marginRight: 5,
        marginTop: 7
    },
    flexCon: {
        flexDirection: 'row'
    },
    ratingEng: {
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '400',
        fontSize: 12,
        color:colors.LightPrimary,
        marginLeft:4
    },
    timeOverlay: {
        position: 'absolute',
        bottom: 15,
        left: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    timeTexts: {
        color:colors.White,
        fontSize: 10,
        fontFamily: 'Manrope-Bold',
    },
    
});

export default styles;
