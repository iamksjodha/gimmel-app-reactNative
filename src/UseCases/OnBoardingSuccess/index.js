import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import OnBordingSuccessScreen from '../../Entities/OnBoardingSuccessScreen';

const OnBoardingSuccess = () => {
    const navigation = useNavigation();

    const handleNavigateTabNavigation = () => {
        navigation.navigate('Loader');
    };

    return <OnBordingSuccessScreen
        handleNavigateTabNavigation={handleNavigateTabNavigation}
    />;
};

export default OnBoardingSuccess;
