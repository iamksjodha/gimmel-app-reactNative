import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useAppTour } from '../../Context/AppTourContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../../CommonStyleSheet/Color';

const TourReset = ({ style, textStyle, children }) => {
    const { resetTour } = useAppTour();

    const handleReset = async () => {
        try {
            // Reset tour completion status
            await AsyncStorage.removeItem('app_tour_completed');
            // Reset home visit status
            await AsyncStorage.removeItem('has_visited_home');
            // Reset tour in context
            resetTour();
            console.log('🔄 Tour reset successfully');
        } catch (error) {
            console.error('❌ Error resetting tour:', error);
        }
    };

    return (
        <TouchableOpacity style={[styles.container, style]} onPress={handleReset}>
            {children || (
                <Text style={[styles.text, textStyle]}>
                    Reset Tour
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
        backgroundColor: colors.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
});

export default TourReset; 