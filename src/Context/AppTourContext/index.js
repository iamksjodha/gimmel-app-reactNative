import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppTourContext = createContext();

export const useAppTour = () => {
    const context = useContext(AppTourContext);
    if (!context) {
        console.error('❌ useAppTour must be used within an AppTourProvider');
        console.error('❌ Context is null - AppTourProvider may not be properly initialized');
        throw new Error('useAppTour must be used within an AppTourProvider');
    }
    return context;
};

export const AppTourProvider = ({ children }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [hasCompletedTour, setHasCompletedTour] = useState(false);
    const [currentScreen, setCurrentScreen] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [tourStartTime, setTourStartTime] = useState(null);

    useEffect(() => {
        loadTourState();
    }, []);

    const loadTourState = async () => {
        try {
            setIsLoading(true);
            const completed = await AsyncStorage.getItem('app_tour_completed');
            console.log('📱 Loading tour state:', { completed });

            if (completed === 'true') {
                setHasCompletedTour(true);
                console.log('✅ Tour already completed');
            } else {
                console.log('🆕 Tour not completed yet');
            }
        } catch (error) {
            console.error('❌ Error loading tour state:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const startTour = () => {
        console.log('🚀 Starting tour...');
        console.log('🚀 Tour state before start:', { currentStep, hasCompletedTour });
        setCurrentStep(0);
        setTourStartTime(Date.now());
        console.log('🚀 Tour state after start:', { currentStep: 0, hasCompletedTour, tourStartTime: Date.now() });
    };

    const stopTour = () => {
        console.log('⏹️ Stopping tour...');
        console.log('⏹️ Current tour state:', { currentStep, hasCompletedTour, tourStartTime });

        // Only stop tour if user explicitly closes it
        setCurrentStep(0);
        setTourStartTime(null);
    };

    const completeTour = async () => {
        try {
            console.log('✅ Completing tour...');
            await AsyncStorage.setItem('app_tour_completed', 'true');
            // Also mark home as visited to prevent re-triggering
            await AsyncStorage.setItem('has_visited_home', 'true');
            setHasCompletedTour(true);
            setCurrentStep(0);
            setTourStartTime(null);
            console.log('✅ Tour completed and permanently saved - will never show again');
        } catch (error) {
            console.error('❌ Error saving tour completion:', error);
        }
    };

    const resetTour = async () => {
        try {
            console.log('🔄 Resetting tour...');
            await AsyncStorage.removeItem('app_tour_completed');
            await AsyncStorage.removeItem('has_visited_home');
            setHasCompletedTour(false);
            setCurrentStep(0);
            setTourStartTime(null);
            console.log('✅ Tour reset successfully');
        } catch (error) {
            console.error('❌ Error resetting tour:', error);
        }
    };

    const nextStep = () => {
        setCurrentStep(prev => prev + 1);
    };

    const previousStep = () => {
        setCurrentStep(prev => Math.max(0, prev - 1));
    };

    const goToStep = (step) => {
        setCurrentStep(step);
    };

    const value = {
        currentStep,
        hasCompletedTour,
        currentScreen,
        isLoading,
        startTour,
        stopTour,
        completeTour,
        resetTour,
        nextStep,
        previousStep,
        goToStep,
        setCurrentScreen,
    };

    console.log('🔧 AppTourProvider rendering with value:', { currentStep, hasCompletedTour, isLoading });

    return (
        <AppTourContext.Provider value={value}>
            {children}
        </AppTourContext.Provider>
    );
}; 