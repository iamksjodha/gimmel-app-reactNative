import React, { useContext, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import AccountDetailsScreen from '../../Entities/AccountDetailsScreen';
import { ProfileInfoContext } from '../../Context/ProfileContext';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { SearchListContext } from '../../Context/SearchListContext';
import { trackLogout } from '../../utils/mixpanelHelper';

const AccountDetails = () => {
    const navigation = useNavigation();
    const [ProfileInfoState, updateProfileInfoState] = useContext(ProfileInfoContext);
    const [profileInfo, setProfileInfo] = useState(ProfileInfoState[0]);
    const [register, setRegister] = useState("");
    const [loginMethod, setLoginMethod] = useState("");
    const [searchListState, updateSearchListState] = useContext(SearchListContext);

    useEffect(() => {
        setProfileInfo(ProfileInfoState[0]);
        getRegisterFromStorage();
    }, [ProfileInfoState]);

    const getRegisterFromStorage = async () => {
        const value = await AsyncStorage.getItem('register');
        const loginMethod = await AsyncStorage.getItem('login');
        setRegister(value);
        setLoginMethod(loginMethod);
    };

    const handleNavigateEditProfile = () => {
        navigation.navigate('EditProfile');
    };

    const handleDeleteAccount = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.DeleteAccount();

            if (result?.success) {

                logout();
                LoaderHelper.loaderStatus(false);
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message || 'Failed to delete account');
            }
        } catch (error) {
            console.error('Error occurred:', error);
            LoaderHelper.loaderStatus(false);
            AlertHelper.show('danger', 'Gimmel', 'An error occurred while deleting account');
        } finally {
            LoaderHelper.loaderStatus(false);
        }
    };

    const logout = () => {
        trackLogout()
        const clearAndRedirect = () =>
            AsyncStorage.clear()
                .then(() => {
                    updateSearchListState([]);
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'Login' }],
                    });
                })
                .catch((err) => console.error("AsyncStorage clear error:", err));

        if (loginMethod === "google") {
            GoogleSignin.signOut()
                .then(clearAndRedirect)
                .catch((err) => {
                    console.error("Google Signout error:", err);
                    clearAndRedirect(); // still clear data if signout fails
                });

        } else {
            clearAndRedirect();
        }
    };

    return (
        <AccountDetailsScreen
            profileInfo={profileInfo}
            handleNavigateEditProfile={handleNavigateEditProfile}
            handleDeleteAccount={handleDeleteAccount}
        />
    );
};

export default AccountDetails; 