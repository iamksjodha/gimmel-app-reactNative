import { View, Text } from 'react-native'
import React from 'react'
import ForgotEmailScreen from '../../Entities/ForgotEmailScreen'
import { useNavigation } from '@react-navigation/native';
const ForgotEmail = () => {
    const navigation = useNavigation();
    const handleNavigateBack = () => {
        navigation.goBack();
    };
    const handleNavigateEmailLink = () => {
        navigation.navigate("ResetPasswordLink");
    };
  return (
    <ForgotEmailScreen handleNavigateBack={handleNavigateBack} handleNavigateEmailLink={handleNavigateEmailLink}/>
  )
}

export default ForgotEmail