import React, { useContext, useEffect, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import ProfileScreen from '../../Entities/ProfileScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileInfoContext } from '../../Context/ProfileContext';
import { SearchListContext } from '../../Context/SearchListContext';
import { Alert } from 'react-native';
import { trackLogout } from '../../utils/mixpanelHelper';

const Profile = () => {
    const navigation = useNavigation();

    const [searchListState, updateSearchListState] = useContext(SearchListContext)
    const [ProfileInfoState, updateProfileInfoState] = useContext(ProfileInfoContext)
    const [teachingTopic, setTeachingTopic] = useState([])
    const [contentMaturity, setContentMaturity] = useState([])
    const [teachingLocation, setTeachingLocation] = useState([])
    const [eduction, setEducation] = useState([])
    const [profileInfo, setProfileInfo] = useState(ProfileInfoState[0])
    const [libraryVideo, setLibraryVideo] = useState('')
    const [watchHistoryData, setWatchHistoryData] = useState('')
    const [restrictionTotal, setRestrictionTotal] = useState('');
    const [pageRestriction, setPageRestriction] = useState(1);
    const [page, setPage] = useState(1);
    const [register, setRegister] = useState("");
    const [loginMethod, setLoginMethod] = useState('')
    const [teachingTotal, setTeachingTotal] = useState('');
    useEffect(() => {
        handleUserInfo();
        // handleTeachingLocations();
        handleEducationalObjectives();
        getRegisterFromStorage();
    }, [])

    useEffect(() => {
        handleTeachingToic(page);
    }, [page])

    useEffect(() => {
        handleContentmaturity(pageRestriction);
    }, [pageRestriction])

    useFocusEffect(
        React.useCallback(() => {
            handleWatchHistory();
            handleLibraryVideos();
        }, [])
    );



    const handleNavigateVideo = (item) => {
        navigation.navigate('Watch', { data: item });
    };

    const handleNavigateWatchHistory = () => {
        navigation.navigate('WatchHistory');
    };

    const handleNavigateSaveVideo = () => {
        navigation.navigate('SaveVideo');
    };

    const handleNavigateLogout = () => {
        navigation.navigate('Logout', { data: register });
    };


    const handleNavigateLibrary = () => {
        navigation.navigate('TabNavigation', {
            screen: 'My Library',
        });
    };

    const handleTeachingToic = async (page) => {
        try {
            const result = await AuthService.Teaching(page);
            if (result?.success) {
                setTeachingTotal(result?.data?.total)
                if (page === 1) {
                    setTeachingTopic(result?.data?.teachTopic || []);
                } else {
                    setTeachingTopic(prev => [...prev, ...(result?.data?.teachTopic || [])]);
                }

            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            console.log('Error occurred:topic', 'Gimmel', error);
        }
    };

    const handleContentmaturity = async (pageRestriction) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.Contentmaturity(pageRestriction);

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setRestrictionTotal(result?.data?.total)
                if (pageRestriction === 1) {
                    setContentMaturity(result?.data?.contMaturity || []);
                } else {
                    setContentMaturity(prev => [...prev, ...(result?.data?.contMaturity || [])]);
                }
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:maturity', 'Gimmel', error);

        }
    };



    const handleEducationalObjectives = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.EducationalObjectives();
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setEducation(result?.data?.education)
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleEditProfile = async (selectedHealth, selectContent, selectObjective, selectstate, phoneNumber, schoolName, minAge, maxAge) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.editProfile(selectedHealth, selectContent, selectObjective, selectstate, phoneNumber, schoolName, minAge, maxAge, profileInfo);

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', result?.data);
                handleUserInfo();
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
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

        // clearAndRedirect()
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

    const handleUserInfo = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.userInfo();
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                if (result?.data?.isDeleted) {
                    Alert.alert(
                        'Account Deleted',
                        'Your account has been deleted.',
                        [
                            {
                                text: 'Okay',
                                onPress: () => logout()
                            }
                        ],
                        { cancelable: false }
                    );
                }
                setProfileInfo(result?.data)
                updateProfileInfoState([result?.data])
                const register = result?.data?.isType === true ? '1' : '0'
                AsyncStorage.setItem('register', register);

            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };



    const handleLibraryVideos = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.LibraryVideo();
            if (result?.message === "No videos found in history.") {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('warning', 'Gimmel', 'No data available');
                return;
            }
            console.log("libraryVideos", result?.data)

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setLibraryVideo(result?.data);
            } else {
                LoaderHelper.loaderStatus(false);
                // AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleWatchHistory = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.WatchHistory();
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setWatchHistoryData(result?.data);
            } else {
                LoaderHelper.loaderStatus(false);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const getRegisterFromStorage = async () => {
        const value = await AsyncStorage.getItem('register');
        const loginMethod = await AsyncStorage.getItem('login');
        console.log(loginMethod, "inne");
        setRegister(value);
        setLoginMethod(loginMethod);
    };
    const handleImageUpdate = async data => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.UpdateProfileImage(data);
            if (result?.success) {
                handleUserInfo()
                // navigation.navigate('Profile');
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', result?.data);
            } else {
                LoaderHelper.loaderStatus(false);
                // setError(result?.message);
                AlertHelper.show('error', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.error('Error occurred:', error);
        }
    };
    const handleLoadMore = () => {
        if (teachingTopic?.length < teachingTotal) {
            setPage(page + 1);
        } else {
            return;
        }
    }

    const handleLoadMoreRestriction = () => {
        if (contentMaturity?.length < restrictionTotal) {
            setPageRestriction(pageRestriction + 1);
        } else {
            return;
        }
    }

    return <ProfileScreen handleImageUpdate={handleImageUpdate} handleLoadMoreRestriction={handleLoadMoreRestriction} handleLoadMoreTopics={handleLoadMore} teachingTopic={teachingTopic} contentMaturity={contentMaturity} teachingLocation={teachingLocation} eduction={eduction} handleEditProfile={handleEditProfile} profileInfo={profileInfo} handleNavigateWatchHistory={handleNavigateWatchHistory} handleNavigateSaveVideo={handleNavigateSaveVideo} handleNavigateLogout={handleNavigateLogout} handleNavigateLibrary={handleNavigateLibrary} libraryVideo={libraryVideo} watchHistoryData={watchHistoryData} handleNavigateVideo={handleNavigateVideo} register={register} />;

};

export default Profile;
