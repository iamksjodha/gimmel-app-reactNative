import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TourTrigger from './TourTrigger';
import { useAppTour } from '../../Context/AppTourContext';
import colors from '../../CommonStyleSheet/Color';

const TourExample = () => {
    const { startTour, hasCompletedTour, resetTour } = useAppTour();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>App Tour Demo</Text>

            <View style={styles.buttonContainer}>
                <TourTrigger style={styles.tourButton}>
                    <Text style={styles.buttonText}>Start Tour</Text>
                </TourTrigger>

                {hasCompletedTour && (
                    <TourTrigger
                        style={[styles.tourButton, styles.resetButton]}
                        showOnlyIfNotCompleted={false}
                        onPress={() => resetTour()}
                    >
                        <Text style={styles.buttonText}>Reset Tour</Text>
                    </TourTrigger>
                )}
            </View>

            <Text style={styles.description}>
                This demonstrates how to integrate the app tour feature.
                The tour will guide users through different screens and features.
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: 'white',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 20,
        textAlign: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    tourButton: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: colors.primary,
    },
    resetButton: {
        backgroundColor: colors.border,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    description: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default TourExample; 