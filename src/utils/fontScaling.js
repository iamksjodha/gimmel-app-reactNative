import { Text, TextInput } from 'react-native';

/**
 * Disable font scaling for Text and TextInput components globally
 * This should be called once when the app starts
 */
export const disableFontScaling = () => {
    // Disable font scaling for Text components
    Text.defaultProps = Text.defaultProps || {};
    Text.defaultProps.allowFontScaling = false;

    // Disable font scaling for TextInput components
    TextInput.defaultProps = TextInput.defaultProps || {};
    TextInput.defaultProps.allowFontScaling = false;
};

/**
 * Create a style object that ensures consistent font sizes
 * @param {Object} baseStyle - The base style object
 * @returns {Object} - Style object with font scaling disabled
 */
export const createNoScalingStyle = (baseStyle = {}) => {
    return {
        ...baseStyle,
        // Ensure font sizes are consistent
        fontSize: baseStyle.fontSize || 14,
    };
};

/**
 * HOC to wrap components with font scaling prevention
 * @param {React.Component} Component - The component to wrap
 * @returns {React.Component} - Wrapped component with font scaling disabled
 */
export const withNoFontScaling = (Component) => {
    return (props) => {
        const newProps = {
            ...props,
            allowFontScaling: false,
        };
        return <Component {...newProps} />;
    };
}; 