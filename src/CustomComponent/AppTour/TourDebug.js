import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppTour } from '../../Context/AppTourContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../../CommonStyleSheet/Color';

const TourDebug = () => {
    const { resetTour, startTour, isTourVisible, hasCompletedTour } = useAppTour();

    const handleResetTour = async () => {
        try {
            await AsyncStorage.removeItem('app_tour_completed');
            await AsyncStorage.removeItem('has_visited_home');
            resetTour();
            console.log('🔄 Tour reset for testing');
        } catch (error) {
            console.error('❌ Error resetting tour:', error);
        }
    };

    const handleForceStartTour = () => {
        startTour();
        console.log('🎯 Force starting tour');
    };

    const checkTourStatus = async () => {
        try {
            const tourCompleted = await AsyncStorage.getItem('app_tour_completed');
            const hasVisitedHome = await AsyncStorage.getItem('has_visited_home');
            console.log('🔍 Tour Status:', { tourCompleted, hasVisitedHome, hasCompletedTour, isTourVisible });
        } catch (error) {
            console.error('❌ Error checking tour status:', error);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tour Debug Panel</Text>

            <TouchableOpacity style={styles.button} onPress={handleResetTour}>
                <Text style={styles.buttonText}>Reset Tour</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleForceStartTour}>
                <Text style={styles.buttonText}>Force Start Tour</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={checkTourStatus}>
                <Text style={styles.buttonText}>Check Status</Text>
            </TouchableOpacity>

            <View style={styles.statusContainer}>
                <Text style={styles.statusText}>
                    Tour Visible: {isTourVisible ? 'Yes' : 'No'}
                </Text>
                <Text style={styles.statusText}>
                    Tour Completed: {hasCompletedTour ? 'Yes' : 'No'}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 100,
        right: 20,
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 16,
        borderRadius: 8,
        zIndex: 9999,
    },
    title: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    button: {
        backgroundColor: colors.Orange,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginBottom: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
        textAlign: 'center',
    },
    statusContainer: {
        marginTop: 8,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.3)',
    },
    statusText: {
        color: 'white',
        fontSize: 10,
        marginBottom: 4,
    },
});

export default TourDebug; 