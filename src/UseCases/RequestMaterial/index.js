import { View, Text } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import RequestMaterialScreen from '../../Entities/RequestMaterialScreen';
const RequestMaterial = () => {
  const route = useRoute();
    const navigation = useNavigation();
    const { data } = route.params || {};


    const handleNavigateBack = () => {
        navigation.goBack();
      };

      const handleNavigateRequestAnswer = () => {
        navigation.navigate('RequestAnswer');
      };
  return (
    <RequestMaterialScreen handleNavigateBack={handleNavigateBack} handleNavigateRequestAnswer={handleNavigateRequestAnswer} data={data}/>
  )
}

export default RequestMaterial;