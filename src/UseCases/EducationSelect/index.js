import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import EducationSelectScreen from '../../Entities/EducationSelectScreen'
import { useNavigation } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FunctionSetInputValue } from 'native-base/lib/typescript/components/composites/Typeahead/useTypeahead/types';
const EducationSelect = () => {
  const navigation = useNavigation();
  const [isOnboardingDone, setIsOnboardingDone] = useState(false);
  useEffect(() => {
    const checkIfOnboarded = async () => {

      const value = await AsyncStorage.getItem('isOnboarding');
      console.log(value, "isON")
      setIsOnboardingDone(value)
    };

    checkIfOnboarded();
  }, []);
  const handleNavigateHomeScreen = async () => {

    navigation.navigate('TabNavigation');

  };

  const handleNavigateTeaching = (option) => {
    navigation.navigate('OnBoarding', { option: option });
  };
  const handleNavigateLearning = (option) => {
    navigation.navigate('LearningOnboarding', { option: option });
  };

  const handleSkipData = async () => {
    LoaderHelper.loaderStatus(true)
    try {
      const result = await AuthService.SkipData();
      if (result) {
        LoaderHelper.loaderStatus(false)
        await AsyncStorage.setItem('isOnboarding', 'true');
        navigation.navigate('Loader')
        // navigation.navigate('TabNavigation', {
        //   screen: 'Home',
        // })
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  return (
    <EducationSelectScreen isOnboarding={isOnboardingDone} handleNavigateTeaching={handleNavigateTeaching} handleNavigateLearning={handleNavigateLearning} handleNavigateHomeScreen={handleNavigateHomeScreen} handleSkipData={handleSkipData} />
  )
}

export default EducationSelect