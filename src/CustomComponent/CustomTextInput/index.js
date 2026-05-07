import React from 'react';
import { TextInput as RNTextInput } from 'react-native';

const CustomTextInput = ({ style, allowFontScaling = false, ...props }) => {
    return (
        <RNTextInput
            allowFontScaling={allowFontScaling}
            style={style}
            {...props}
        />
    );
};

export default CustomTextInput; 