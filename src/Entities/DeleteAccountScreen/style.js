import { StyleSheet } from "react-native";
import colors from "../../CommonStyleSheet/Color";

export const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.White,
    },
    container: {
      padding: 20,
      paddingBottom: 40,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
      gap: 12,
    },
    cardLogo: {
        alignItems: 'center',
        marginTop: '5%',
        marginBottom:'20%'
    },
    headerText: {
        fontSize: 16,
        fontFamily: 'Manrope-SemiBold',
        fontWeight: '600',
        marginLeft: 12,
        color: colors.Primary
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.Black,
    },
    description: {
      fontSize: 15,
      color: colors.BlackGray,
      marginBottom: 20,
      lineHeight: 22,
    },
    warningBox: {
      backgroundColor: '#FFF7E6',
      borderLeftWidth: 4,
      borderLeftColor: colors.Primary,
      padding: 15,
      borderRadius: 8,
      marginBottom: 20,
    },
    warningTitle: {
      fontWeight: '600',
      color: colors.Primary,
      marginBottom: 8,
    },
    warningText: {
      fontSize: 14,
      color: colors.Primary,
      marginBottom: 8,
      lineHeight: 20,
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 20,
    },
    checkbox: {
      width: 18,
      height: 18,
      borderWidth: 1,
      borderColor: colors.colorPrimary,
      borderRadius: 4,
      marginRight: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    activeCheckbox: {
      width: 18,
      height: 18,
      backgroundColor: colors.colorPrimary,
      borderRadius: 4,
      marginRight: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    confirmText: {
      fontSize: 13,
      color: colors.Primary,
      flex: 1,
    },
    deleteBtn: {
      backgroundColor: colors.Primary,
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
    },
    disabledBtn: {
      backgroundColor: '#ccc',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
    },
    deleteBtnText: {
      color: 'white',
      fontWeight: 'bold',
    },
  });
  