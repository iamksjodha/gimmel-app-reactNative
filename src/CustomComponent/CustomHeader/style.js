import { StyleSheet } from 'react-native';
import colors from '../../CommonStyleSheet/Color';

const styles = StyleSheet.create({
    safeArea: {
        // shadowColor: 'red',
        // shadowOffset: { width: 0, height: 50 },
        // shadowOpacity: 0.5,
        // shadowRadius: 5,
        // elevation: 1,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        backgroundColor: colors.White,
    },
    flex: {
        flexDirection: 'row',
        // width: '100%',
    },
    gap: {
        alignSelf: 'center',
        margisnTop: 5
    },
    icon: {
        alignSelf: 'center',
        marginTop: 5,
    },
    title: {
        fontFamily: 'Manrope-SemiBold',
        fontSize: 16,
        fontWeight: '700',
        color: colors.Primary,
        lineHeight: 24,
        marginLeft: 10
    },
    input: {
        height: 35,
        borderRadius: 8,
        color: colors.DarkBlue,
        fontSize: 14,
        fontWeight: 'bold',
        fontFamily: 'Manrope-Bold'
    },

    line: {
        borderWidth: 0.5,
        borderColor: colors.Secondary
    },
    removeIcon: {
        marginRight: 10
    },
    iconHead: {
        marginTop: 5,
    }
});

export default styles;
