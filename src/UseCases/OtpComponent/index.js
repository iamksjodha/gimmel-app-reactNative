import { View, Text } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import OtpScreen from '../../Entities/OtpScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';

const OtpComponent = ({route}) => {
  const {email} = route?.params
    const navigation = useNavigation();
    const [otp,setOtp] = useState('')
    
   const  handleVerify = async() => {
    LoaderHelper.loaderStatus(true);
    try {
        const result = await AuthService.VerifyOtp(email,otp);
        if (result?.success) {
            LoaderHelper.loaderStatus(false);
            navigation.navigate("ForgotPassword",{email:email})
        } else {
            LoaderHelper.loaderStatus(false);
            AlertHelper.show('danger', 'Gimmel', result?.message);
        }
    } catch (error) {
        LoaderHelper.loaderStatus(false);
        console.log('Error occurred:', 'Gimmel', error);
    }
   }

   const handleResetPassword = async() => {
    LoaderHelper.loaderStatus(true);
    try {
        const result = await AuthService.ResetEmail(email);
        if (result?.success) {
            LoaderHelper.loaderStatus(false);
            AlertHelper.show('success', 'Gimmell', result?.message);
            // navigation.navigate('ResetPasswordLink',{email:email});
        } else {
            LoaderHelper.loaderStatus(false);
            AlertHelper.show('danger', 'Gimmel', result?.message);
        }
    } catch (error) {
        LoaderHelper.loaderStatus(false);
        console.log('Error occurred:', 'Gimmel', error);
    }
   
};

   const handleNaviagteBack = () => {
    navigation.navigate("Login")
   }
   
  return (
    <OtpScreen  handleVerify={handleVerify} resendOtp={handleResetPassword} otp={otp} setOtp={setOtp} handleNaviagteBack={handleNaviagteBack}/>
  )
}

export default OtpComponent;