import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useAppTour } from '../../Context/AppTourContext';
import colors from '../../CommonStyleSheet/Color';

const TourTrigger = ({
    style,
    textStyle,
    children,
    onPress,
    showOnlyIfNotCompleted = true
}) => {
    const { startTour, hasCompletedTour } = useAppTour();

    const handlePress = () => {
        if (onPress) {
            onPress();
        }
        startTour();
    };

    // If showOnlyIfNotCompleted is true and tour is completed, don't render
    if (showOnlyIfNotCompleted && hasCompletedTour) {
        return null;
    }

    return (
        <TouchableOpacity style={[styles.container, style]} onPress={handlePress}>
            {children || (
                <Text style={[styles.text, textStyle]}>
                    Take Tour
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default TourTrigger; 