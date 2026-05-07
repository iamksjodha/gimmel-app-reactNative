/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, Text, View, Stack, Input } from 'native-base';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Dimensions, Platform, SafeAreaView, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { trackEvent } from '../../utils/mixpanelHelper';
import { launchImageLibrary } from 'react-native-image-picker';

import styles from './style';
import FastImage from 'react-native-fast-image';
import SaveIcon from '../../Assets/Images/ProfileSaveIcon.svg';
import RighttArrow from '../../Assets/Images/rightArrow.svg';
import WatchIcon from '../../Assets/Images/WatchIcon.svg';
import LoginIcon from '../../Assets/Images/LogoutIcon.svg';
import Delete from '../../Assets/Images/Delete.svg';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import profile from '../../Assets/Images/user.png'
import SelectIcon from '../../Assets/Images/Select-Icon.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';
import DwonIcon from '../../Assets/Images/Dropdwon-Icon.svg';
import GimmelIcon from '../../Assets/Images/Gimmel.svg';
import { Modalize } from 'react-native-modalize';
import CustomToast from '../../utils/CustomToast';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatTime } from '../../helper/calculateMonthAgo';
import Pen from '../../Assets/Images/Pen.svg'

import SupportIcon from '../../Assets/Images/SupportIcon.svg';
import Time from '../../Assets/Images/watchHistory.svg';
import { useNavigation } from '@react-navigation/native';
import { ApiConfig } from '../../apiCall/apiConfig';

const library = [
    {
        title: 'The Bystander Effect \n The Science of Empathy',
    },

    {
        title: 'Emma Jedow The Death \n of a Taylor Swift \n Wannabe (video)',
    },

    {
        title: 'Emma Jedow The Death \n of a Taylor Swift \n Wannabe (video)',
    },

    {
        title: 'Emma Jedow The Death \n of a Taylor Swift \n Wannabe (video)',
    },
];

function ProfileScreen({ teachingTopic, handleLoadMoreRestrictions, contentMaturity, handleLoadMoreTopics, handleImageUpdate, teachingLocation, eduction, handleEditProfile, profileInfo, handleNavigateWatchHistory, handleNavigateSaveVideo, logout, handleNavigateLogout, handleNavigateLibrary, libraryVideo, watchHistoryData, handleNavigateVideo, handleDeleteAccount }) {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets()
    const [editModel, setEditModel] = useState(false);
    const [healthSection, sethealthSection] = useState(false);
    const [selectedHealth, setSelectedHealth] = useState(normalizeArrayValue(profileInfo?.onboarding?.teachingTopics) || []);
    const [content, setContent] = useState(false);
    const [selectContent, setSelectContent] = useState(normalizeArrayValue(profileInfo?.onboarding?.contentMaturityRestrictions) || []);
    const [objective, setObjective] = useState(false);
    const [selectObjective, setSelectObjective] = useState(normalizeArrayValue(profileInfo?.onboarding?.educationalObjectives) || []);
    const [states, setStates] = useState(false);
    const [selectstate, setSelectState] = useState(profileInfo?.onboarding?.teachLocation);
    const [minAge, setMinAge] = useState('');
    const [maxAge, setMaxAge] = useState('');
    const [disableBtn, setDisableBtn] = useState();
    const [hasChanges, setHasChanges] = useState(true);
    const [imagePath, setImagePath] = useState(profileInfo?.image);
    const [numberPopUp, setNumberPopUp] = useState(false);
    const [imgFile, setImgFile] = useState();
    const [showProfile, setShowProfile] = useState(false);

    const [hideUi, setHideUi] = useState(false);
    const [age, setAge] = useState({
        error: '',
        focus: null,
        value: "",
    });
    const [phoneNumber, setPhoneNumber] = useState({
        error: '',
        focus: null,
        value: profileInfo?.phone?.toString() || "",
    });
    const height = Dimensions.get("screen").height
    const [schoolName, setSchoolName] = useState({
        error: '',
        focus: null,
        value: profileInfo?.school || ""
    });
    // const editData = {
    //     phoneNumber: {
    //         value: profileInfo?.phone?.toString() || "",
    //         error: '',
    //         focus: null,
    //     },
    //     schoolName: {
    //         value: profileInfo?.school || "",
    //         error: '',
    //         focus: null,
    //     },
    //     age: {
    //         value: '',
    //         error: '',
    //         focus: null,
    //     },
    // };

    useEffect(() => {
        // Assuming profileInfo is available and has the structure you want
        const ageFrom = profileInfo?.onboarding?.ageFrom?.toString();
        const ageTo = profileInfo?.onboarding?.ageTo?.toString();
        const topic = profileInfo?.onboarding?.teachingTopics;
        const content = profileInfo?.onboarding?.contentMaturityRestrictions;
        const education = profileInfo?.onboarding?.educationalObjectives
        const state = profileInfo?.onboarding?.teachLocation;
        if (ageFrom && ageTo && ageFrom !== 'undefined' && ageTo !== 'undefined') {
            setAge({
                error: '',
                focus: null,
                value: `${ageFrom} - ${ageTo}`,
            });
        } else {
            setAge((prevState) => ({
                ...prevState,
                value: '',
            }));
        }
        setPhoneNumber({
            ...phoneNumber,
            value: profileInfo?.phone?.toString() || "",
        }),
            setSchoolName({
                ...schoolName,
                value: profileInfo?.school?.toString() || "",
            })

        setSelectState(state)
        setSelectedHealth(normalizeArrayValue(topic));
        setSelectContent(normalizeArrayValue(content));
        setSelectObjective(normalizeArrayValue(education));
    }, [profileInfo]);
    const handleInputChange = () => {
        setHasChanges(false); // Mark state as changed
    };

    const handleAgeChange = (text) => {

        const [min, max] = text?.split('-').map(value => value?.trim());
        setHasChanges(false)
        setMinAge(min || '');
        setMaxAge(max || '');
        setAge({
            ...age,
            value: text,
            error: (min === '' || min === null || isNaN(min)) ||
                (max === '' || max === null || isNaN(max)) ||
                (Number(min) > Number(max))
                ? 'Invalid age range'
                : ''
        });

    };

    const handleMobileInputChange = (text) => {
        // Remove non-numeric characters
        const cleanedText = text.trim();

        // Update state (assuming you have setMobileNumber and setError state functions)
        setPhoneNumber({
            ...phoneNumber,
            value: cleanedText,
            error:
                !cleanedText || cleanedText.length === 0
                    ? ""
                    : cleanedText.length < 10 || cleanedText.length > 15
                        ? "Invalid mobile number"
                        : ""
        });
        setHasChanges(false)
    };
    const handleSchoolNameChange = (text) => {
        // Trim the input to remove extra spaces
        const cleanedText = text;

        setSchoolName({
            ...schoolName,
            value: cleanedText,
            error: cleanedText?.length === 0 ? "" : cleanedText.length < 3 ? 'School name is too short' : ''
        });

        setHasChanges(false)
    };
    const handleSend = data => {
        var regEx = RegExp(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        );
        const signUpData = {
            phoneNumber: data?.phoneNumber.value,
            schoolName: data?.schoolName.value,
        };

        if (!data?.phoneNumber?.value) {
            CustomToast.show('Phone Number is required');
            return;
        } else if (!data?.schoolName.value) {
            CustomToast.show('School Name is required');
        } else {
            signUpData;
        }
        setHasChanges(false);
    };



    const handleSelectHealth = (health) => {
        if (selectedHealth?.includes(health)) {
            setSelectedHealth(selectedHealth?.filter(item => item !== health));
        } else {
            setSelectedHealth([...(selectedHealth || []), health]);
        }
    };
    const isHealthSelected = (health) => normalizeArrayValue(selectedHealth)?.includes(health);

    const handleSelectContent = (health) => {
        if (selectContent?.includes(health)) {
            setSelectContent(selectContent?.filter(item => item !== health));
        } else {
            setSelectContent([...(selectContent || []), health]);
        }
    };
    const isContentSelect = (health) => {
        return (Array.isArray(selectContent) || typeof selectContent === 'string') && normalizeArrayValue(selectContent).includes(health);
    };

    const handleSelectObjective = (health) => {
        if (selectObjective?.includes(health)) {
            setSelectObjective(selectObjective?.filter(item => item !== health));
        } else {
            setSelectObjective([...(selectObjective || []), health]);
        }
    };
    const isObjectiveSelect = (health) => normalizeArrayValue(selectObjective)?.includes(health);
    const handleSelectState = (health) => {
        if (selectstate?.includes(health)) {
            setSelectState(selectstate?.filter(item => item !== health));
        } else {
            setSelectState([...selectstate, health]);
        }
    };
    const isStateSelect = (health) => selectstate?.includes(health);
    const modalizeRef = useRef(null);
    const isButtonEnabled = hasChanges;
    const launchGallery = async () => {
        const resultGallery = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0,
        });

        if (!resultGallery?.didCancel) {
            setImagePath(resultGallery?.assets[0]?.uri);
            handleImageUpdate(resultGallery?.assets[0])
            setImgFile(resultGallery?.assets[0]);
        } else {

        }

    };
    function normalizeArrayValue(value) {
        // Check if value is null, undefined, or not an array
        if (!value || !Array.isArray(value)) {
            return [];
        }

        // ✅ Case 1: already a clean array of strings (no brackets inside)
        if (value.every(v => typeof v === 'string' && !v.includes('[') && !v.includes(']'))) {
            return value;
        }

        // ✅ Case 2: array with broken stringified array parts (like ["[\"Abuse\"", "\"Death\"]"])
        if (value.length > 0 && Array.isArray(value[0]) && value.every(v => typeof v[0] === 'string')) {
            try {
                const joined = value.join('');
                const parsed = JSON.parse(joined);
                if (Array.isArray(parsed)) console.log("2")
                return parsed;
            } catch (e) { }
        }

        // ✅ Case 3: it's a plain stringified array
        if (value.length > 0 && typeof value[0] === 'string') {
            try {
                const parsed = JSON.parse(value);
                if (Array.isArray(parsed))
                    return parsed;
            } catch (e) { }
        }
        // ❌ fallback — return original
        return value;
    }


    const handleWebView = (url, title) => {
        navigation.navigate("WebView", { url, title });
    }

    const resetData = () => {
        setPhoneNumber({
            value: profileInfo?.phone?.toString() || "",
            focus: false,
            error: "",
            isValid: true,
        });
        setSchoolName({
            value: profileInfo?.school?.toString() || "",
            focus: false,
            error: "",
            isValid: true,
        });
        setAge({
            value: `${profileInfo?.onboarding?.ageFrom?.toString()} - ${profileInfo?.onboarding?.ageTo?.toString()}`,
            focus: false,
            error: "",
            isValid: true,
        });


    }

    return (
        <>
            <SafeAreaView style={{ flex: 1, backgroundColor: '#F3F6F7' }}>

                <KeyboardAwareScrollView style={styles.safeArea} contentContainerStyle={{ minHeight: '90%' }}>
                    <View style={styles.header}>
                        <GimmelIcon />
                    </View>
                    <View style={styles.editCon}>

                        <TouchableOpacity onPress={() => { try { trackEvent('Profile_Edited', { screen_name: 'Profile', action_type: 'Edit', changed_fields: ['Account'] }); } catch { }; navigation.navigate('AccountDetails') }} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: 'center', paddingVertical: 25 }}>
                            <View style={{ flexDirection: "row", alignItems: 'center' }}>

                                <FastImage
                                    source={imagePath ? { uri: imagePath } : profile}
                                    style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: colors.LightGray }}
                                />
                                <Text style={styles.textDecoration}>
                                    Account
                                </Text>
                            </View>
                            <RighttArrow />
                        </TouchableOpacity>

                        <View style={styles.line} />
                        <TouchableOpacity onPress={handleNavigateLibrary} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: 'center', paddingVertical: 25 }}>
                            <View style={{ flexDirection: "row", alignItems: 'center' }}>
                                <View style={{ width: 24, height: 25 }}>
                                    <SaveIcon /></View>
                                <Text style={styles.textDecoration}>
                                    My Library
                                </Text>
                            </View>
                            <RighttArrow />
                        </TouchableOpacity>

                        <View style={styles.line} />
                        <TouchableOpacity onPress={handleNavigateWatchHistory} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: 'center', paddingVertical: 25 }}>
                            <View style={{ flexDirection: "row", alignItems: 'center' }}>
                                <View style={{ width: 24, height: 25 }}>
                                    <Time />
                                </View>
                                <Text style={styles.textDecoration}>
                                    Watch History
                                </Text>
                            </View>
                            <RighttArrow />
                        </TouchableOpacity>
                        <View style={styles.line} />
                        <TouchableOpacity onPress={() => handleWebView("https://gimmel.one/supportMobile/", "Support")} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: 'center', paddingVertical: 25 }}>
                            <View style={{ flexDirection: "row", alignItems: 'center' }}>
                                <View style={{ width: 24, height: 25 }}>
                                    <SupportIcon />
                                </View>
                                <Text style={styles.textDecoration}>
                                    Support
                                </Text>
                            </View>
                            <RighttArrow />
                        </TouchableOpacity>
                        <View style={styles.line} />
                        <TouchableOpacity style={styles.logOutCon} onPress={handleNavigateLogout}>
                            <View>
                                <LoginIcon />
                            </View>
                            <View>
                                <Text style={styles.logoutText}>Log Out</Text>
                            </View>
                        </TouchableOpacity>
                        {/* <TouchableOpacity style={[styles.logOutCon, { marginTop: 10 }]} onPress={handleDeleteAccount}>
                            <View>
                                <Delete />
                            </View>
                            <View>
                                <Text style={styles.logoutText}>Delete Account</Text>
                            </View>
                        </TouchableOpacity> */}
                    </View>
                    <View style={{ flex: 1, marginTop: 70, }} />
                    <View style={{ justifyContent: "center", alignItems: 'center', paddingVertical: 25, paddingBottom: 70, marginBottom: 70 }}>
                        <TouchableOpacity onPress={() => handleWebView(`https://gimmel.one/PrivacypolicyMobile/`, "Privacy Policy")}>
                            <Text style={styles.textGray}>Privacy Policy</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleWebView("https://gimmel.one/marketing/", "Marketing Preferences")}>
                            <Text style={styles.textGray}>Marketing Preferences</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleWebView("https://gimmel.one/copy-right/", "Copy Rights")}>
                            <Text style={styles.textGray}>Copy Rights</Text>
                        </TouchableOpacity>
                    </View>

                </KeyboardAwareScrollView>
            </SafeAreaView>





        </>
    );
}

export default ProfileScreen;
