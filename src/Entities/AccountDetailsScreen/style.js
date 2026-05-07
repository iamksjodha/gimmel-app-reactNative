import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.RequirdBg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: colors.White,
        borderBottomWidth: 1,
        borderBottomColor: colors.LightGray,
        zIndex: 77,
        elevation: 5,
        paddingTop: Platform.OS === 'android' ? 10 : 15,
    },
    backButton: {
        marginRight: 15,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        flex: 1,
    },
    editCon: {
        flex: 1,
        paddingHorizontal: 20,
    },
    ProfileCon: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 25,
    },
    profile: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    imageOuterConatiner: {
        position: 'relative',
    },
    imageContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        overflow: 'hidden',
        backgroundColor: colors.LightGray,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    editProfileIconContainer: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: colors.Primary,
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileText: {
        marginLeft: 15,
        width: "60%"
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
    },
    offName: {
        fontSize: 14,
        color: colors.DeepDarkGary,
        fontFamily: 'Manrope-Bold',
    },
    editText: {
        fontSize: 16,
        color: colors.Orange,
        fontFamily: 'Manrope-Semibold',
    },
    UserInfoCon: {
        marginTop: 20,
    },
    infoCon: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
        width: '100%',
    },
    infoText: {
        fontSize: 14,
        color: colors.DeepDarkGary,
        width: '48%',
        fontFamily: 'Manrope-Bold',
        // marginBottom: 5,
    },
    useInfo: {
        fontSize: 14,
        color: colors.Primary,
        fontFamily: 'Manrope-Semibold',
        flex: 1,
        flexWrap: 'wrap',
        textAlign: 'right',
        width: '50%',
    },
    textGray: {
        fontSize: 14,
        color: colors.Gray,
        fontFamily: 'Manrope-Regular',
        marginVertical: 5,
    },
    deleteAccountCon: {
        // backgroundColor: '#FFF5F5',
        borderWidth: 1,
        borderColor: '#FECACA',
        borderRadius: 12,
        padding: 20,
        marginBottom: 40,
        marginTop: 30,
        // marginHorizontal: 20,
    },
    deleteAccountTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.Primary,
        fontFamily: 'Manrope-Bold',
        marginBottom: 10,
    },
    deleteAccountText: {
        fontSize: 16,
        color: colors.Primary,
        fontFamily: 'Manrope-Semibold',
        lineHeight: 20,
        marginBottom: 20,
    },
    deleteAccountButton: {
        backgroundColor: '#FF493D26',
        borderWidth: 1,
        borderColor: '#FF493D',
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    deleteAccountButtonText: {
        fontSize: 16,
        color: '#FF493D',
        fontFamily: 'Manrope-Semibold',
    },
});

export default styles; 