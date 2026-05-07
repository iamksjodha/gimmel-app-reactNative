import React from 'react';
import { View } from 'react-native';
import { Button } from 'native-base';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
const CustomButton = ({
    ButtonText,
    onPress,
    marginVertical,
    marginHorizontal,
    marginBottom,
    paddingVertical,
    backgroundColor,
    borderColor,
    disabled,
    color,
    height
}) => {
    return (
        <View style={[styles.buttonSec, {
            marginVertical,
            marginBottom,
            paddingVertical,
            marginHorizontal,


        }]}>
            <Button
                variant="outline"
                colorScheme={"white"}
                _text={{ ...styles.buttonText, color: disabled ? colors.Black : color || colors.White }}
                style={[styles.Searchbutton, { backgroundColor, borderColor, color, height }]}
                onPress={onPress}
                isDisabled={disabled}
            >
                {ButtonText}
            </Button>
        </View>
    );
};

export default CustomButton;
