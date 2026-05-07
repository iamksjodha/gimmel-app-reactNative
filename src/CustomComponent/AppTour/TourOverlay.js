import React from 'react';
import AppTour from './index';
import { useAppTour } from '../../Context/AppTourContext';

const TourOverlay = () => {
    const {
        isTourVisible,
        currentStep,
        stopTour,
        completeTour,
        nextStep,
        previousStep
    } = useAppTour();

    const handleStepChange = (step) => {
        // Handle any additional logic when step changes
        console.log('Tour step changed to:', step);
    };

    const handleComplete = () => {
        completeTour();
    };

    return (
        <AppTour
            visible={isTourVisible}
            currentStep={currentStep}
            onClose={stopTour}
            onComplete={handleComplete}
            onStepChange={handleStepChange}
        />
    );
};

export default TourOverlay; 