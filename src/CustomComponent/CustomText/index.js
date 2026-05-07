import React from 'react';
import { Text as RNText } from 'react-native';

const CustomText = ({ children, style, allowFontScaling = false, ...props }) => {
    return (
        <RNText
            allowFontScaling={allowFontScaling}
            style={style}
            {...props}
        >
            {children}
        </RNText>
    );
};

export default CustomText; 