import { View, Text } from 'react-native'
import React from 'react'
import ResetPasswordLinkScreen from '../../Entities/ResetPasswordLinkScreen'
import { useNavigation } from '@react-navigation/native';
const ResetPasswordLink = ({route}) => {
  const {email} = route?.params
    const navigation = useNavigation();

    const handleNavigateFogotPassword = () => {
        navigation.navigate("Otp",{email:email});
    };
  return (
    <ResetPasswordLinkScreen handleNavigateFogotPassword={handleNavigateFogotPassword}/>
  )
}

export default ResetPasswordLink