import { View, Text } from 'react-native'
import React from 'react'
import ForgotPasswordScreen from '../../Entities/ForgotPasswordScreen'
import { useNavigation } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
const ForgotPassword = ({route}) => {
  const {email} = route.params;
    const navigation = useNavigation();
    const handleNavigateBack = () => {
        navigation.goBack();
    };
    const  handleReset = async(password) => {
      LoaderHelper.loaderStatus(true);
      try {
          const result = await AuthService.ResetPassword(email,password);
          if (result?.success) {
              LoaderHelper.loaderStatus(false);
              AlertHelper.show("success","Gimmel",result?.message)
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
          } else {
              LoaderHelper.loaderStatus(false);
              AlertHelper.show('danger', 'Gimmel', result?.message);
          }
      } catch (error) {
          LoaderHelper.loaderStatus(false);
          console.log('Error occurred:', 'Gimmel', error);
      }
     }
  return (
    <ForgotPasswordScreen handleNavigateBack={handleNavigateBack} handleReset={handleReset}/>
  )
}

export default ForgotPassword