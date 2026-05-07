import React, { useContext, useEffect, useState } from 'react';

import DeleteAccountScreen from '../../Entities/DeleteAccountScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { SearchListContext } from '../../Context/SearchListContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { trackLogout } from '../../utils/mixpanelHelper';

const DeleteAccount = ({ navigation }) => {

    const [register, setRegister] = useState("");
    const [loginMethod, setLoginMethod] = useState('')
    const [searchListState, updateSearchListState] = useContext(SearchListContext)

    useEffect(() => {
        getRegisterFromStorage();
    }, [])
    const getRegisterFromStorage = async () => {
        const value = await AsyncStorage.getItem('register');
        const loginMethod = await AsyncStorage.getItem('login');
        setRegister(value);
        setLoginMethod(loginMethod);
    };
    const handleDeleteAccount = async () => {
        LoaderHelper.loaderStatus(true)
        try {
            const result = await AuthService.DeleteAccount();

            if (result?.success) {
                LoaderHelper.loaderStatus(false)
                logout();
            } else {
                LoaderHelper.loaderStatus(false)
            }

            // console.log(result, 'result1');
        } catch (error) {
            console.error('Error occurred:', error);
            LoaderHelper.loaderStatus(false);
        } finally {
            LoaderHelper.loaderStatus(false);
        }
    };
    const logout = () => {
        trackLogout()
        const clearAndRedirect = async () => {
            try {
                const savedEmail = await AsyncStorage.getItem('signinEmail');
                await AsyncStorage.clear();
                if (savedEmail) {
                    await AsyncStorage.setItem('signinEmail', savedEmail);
                }
                await AsyncStorage.setItem('app_first_install', 'true');
                updateSearchListState([]);
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Login' }],
                });
            } catch (err) {
                console.error("AsyncStorage clear error:", err);
            }
        };


        if (loginMethod !== 'google') {
            clearAndRedirect();
        } else {
            GoogleSignin.signOut()
                .then(clearAndRedirect)
                .catch((err) => {
                    console.error("Google Signout error:", err);
                    clearAndRedirect(); // still clear data if signout fails
                });
        }

    }
    return <DeleteAccountScreen handleDelete={handleDeleteAccount} />;
};

export default DeleteAccount;
