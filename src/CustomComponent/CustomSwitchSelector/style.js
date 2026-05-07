import { StyleSheet } from "react-native";
import colors from "../../CommonStyleSheet/Color";

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.LightGray,
    borderRadius: 50,
    padding: 4,
    justifyContent: 'center',
  },
  option: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 5,
    // backgroundColor: 'red',
    //   marginHorizontal: 4,
    borderRadius: 8,
    //   backgroundColor: '#ccc',
  },
  selectedOption: {
    backgroundColor: colors.Orange,
    borderRadius: 50
    //   color:"white"
  },
  optionText: {
    color: colors.DarkGray,
    fontSize: 14,
    fontFamily: "Manrope-Bold",
    fontWeight: "500"
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
    fontFamily: "Manrope-Bold",
    fontWeight: "500",
    fontSize: 14,
  },
});
export default styles;