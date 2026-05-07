import { View, Text, BackHandler } from 'react-native'
import React, { useEffect } from 'react'
import RequestSuccesScreen from '../../Entities/RequestSuccesScreen'
import { useNavigation, useRoute } from '@react-navigation/native';
const RequestSucces = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { data } = route.params || {};

  useEffect(() => {
    const backAction = () => {
      return true; // Prevent default back action
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);
  const handleNavigateHome = () => {
    navigation.navigate('TabNavigation', {
      screen: 'Request',
    });
  };

  return (
    <RequestSuccesScreen handleNavigateHome={handleNavigateHome} />
  )
}

export default RequestSucces;