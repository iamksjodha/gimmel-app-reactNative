import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

import WelcomeScreen from '../../Entities/WelcomeScreen';

const Welcome = () => {
    const navigation = useNavigation();

    const handleNavigateOnBording = () => {
        navigation.navigate('EducationSelect');
    };

    return <WelcomeScreen handleNavigateOnBording={handleNavigateOnBording} />;
};

export default Welcome;
