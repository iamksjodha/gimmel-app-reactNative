import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import SplashScreen from '../../Entities/SplashScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';

const Splash = () => {
    const navigation = useNavigation();
    useEffect(() => {
        checkUserLogin()
    })
    const handleNavigateLogin = () => {
        navigation.navigate('Login');
    };
    console
    const checkUserLogin = async () => {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            checkUserOnboard();
            // setTimeout(() => {
            //   navigation.replace('TabNavigation');
            // }, 2000);
        } else {
            setTimeout(() => {
                navigation.replace('Login');
            }, 2000);
        }
    };
    const checkUserOnboard = async () => {
        try {
            const result = await AuthService.userInfo();
            if (result?.success) {
                // LoaderHelper.loaderStatus(false);
                if (Object?.keys(result?.data?.onboarding)?.length === 0) {
                    setTimeout(() => {
                        navigation.replace('Welcome');
                    }, 2000);
                } else {
                    setTimeout(() => {
                        navigation.replace('TabNavigation');
                    }, 2000);
                }

            } else {
                navigation.replace('Login');
                // LoaderHelper.loaderStatus(false);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    return <SplashScreen handleNavigateLogin={handleNavigateLogin} />;
};

export default Splash;
