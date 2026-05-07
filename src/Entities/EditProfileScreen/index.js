import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Dimensions, Platform, StatusBar } from 'react-native';
import { FlatList, Input, Stack } from 'native-base';
import { launchImageLibrary } from 'react-native-image-picker';
import { Modalize } from 'react-native-modalize';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import colors from '../../CommonStyleSheet/Color';
import FastImage from 'react-native-fast-image';
import profile from '../../Assets/Images/user.png';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import SelectIcon from '../../Assets/Images/Select-Icon.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';
import DwonIcon from '../../Assets/Images/Dropdwon-Icon.svg';
import Pen from '../../Assets/Images/Pen.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import CustomToast from '../../utils/CustomToast';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import Back from '../../Assets/Images/backNew.svg';
import styles from './style';
const { height } = Dimensions.get('window');

const EditProfileScreen = ({
    profileInfo,
    onProfileUpdate,
    teachingTopic,
    contentMaturity,
    eduction,
    handleLoadMore,
    handleLoadMoreRestriction
}) => {
    const navigation = useNavigation();
    const modalizeRef = useRef(null);
    const insets = useSafeAreaInsets();

    // State for form fields
    const [phoneNumber, setPhoneNumber] = useState({
        error: '',
        focus: null,
        value: profileInfo?.phone?.toString() || "",
    });
    const [schoolName, setSchoolName] = useState({
        error: '',
        focus: null,
        value: profileInfo?.school || ""
    });
    const [age, setAge] = useState({
        error: '',
        focus: null,
        value: "",
    });
    const [imagePath, setImagePath] = useState(profileInfo?.image);
    const [imgFile, setImgFile] = useState();
    const [hasChanges, setHasChanges] = useState(true);

    // State for dropdowns
    const [healthSection, setHealthSection] = useState(false);
    const [content, setContent] = useState(false);
    const [objective, setObjective] = useState(false);

    // State for selected values
    const [selectedHealth, setSelectedHealth] = useState(normalizeArrayValue(profileInfo?.onboarding?.teachingTopics) || []);
    const [selectContent, setSelectContent] = useState(normalizeArrayValue(profileInfo?.onboarding?.contentMaturityRestrictions) || []);
    const [selectObjective, setSelectObjective] = useState(normalizeArrayValue(profileInfo?.onboarding?.educationalObjectives) || []);
    const [selectstate, setSelectState] = useState(profileInfo?.onboarding?.teachLocation);
    const [minAge, setMinAge] = useState('');
    const [maxAge, setMaxAge] = useState('');
    console.log(age.value, "valeu")
    // Update form fields when profileInfo changes
    useEffect(() => {
        if (profileInfo) {
            // Update phone number
            setPhoneNumber({
                error: '',
                focus: null,
                value: profileInfo?.phone?.toString() || "",
            });

            // Update school name
            setSchoolName({
                error: '',
                focus: null,
                value: profileInfo?.school || ""
            });

            // Update age range
            const ageFrom = profileInfo?.onboarding?.ageFrom?.toString();
            const ageTo = profileInfo?.onboarding?.ageTo?.toString();

            if (ageFrom && ageTo && ageFrom !== 'undefined' && ageTo !== 'undefined') {
                setAge({
                    error: '',
                    focus: null,
                    value: `${ageFrom} - ${ageTo}`,
                });
            } else {
                setAge({
                    error: '',
                    focus: null,
                    value: "",
                });
            }

            // Update image path
            setImagePath(profileInfo?.image);

            // Update selected values
            setSelectedHealth(normalizeArrayValue(profileInfo?.onboarding?.teachingTopics) || []);
            setSelectContent(normalizeArrayValue(profileInfo?.onboarding?.contentMaturityRestrictions) || []);
            setSelectObjective(normalizeArrayValue(profileInfo?.onboarding?.educationalObjectives) || []);
            setSelectState(profileInfo?.onboarding?.teachLocation);

            // Update age range values
            setMinAge(profileInfo?.onboarding?.ageFrom?.toString() || '');
            setMaxAge(profileInfo?.onboarding?.ageTo?.toString() || '');
        }
    }, [profileInfo]);

    const handleEditProfile = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.editProfile(
                selectedHealth,
                selectContent,
                selectObjective,
                selectstate,
                phoneNumber,
                schoolName,
                minAge,
                maxAge,
                profileInfo
            );

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', typeof result?.data === 'string' ? result?.data : JSON.stringify(result?.data) || 'Profile updated successfully');
                onProfileUpdate(); // Callback to refresh profile data
                navigation.goBack();
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', typeof result?.message === 'string' ? result?.message : JSON.stringify(result?.message) || 'Failed to update profile');
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            AlertHelper.show('danger', 'Gimmel', typeof error === 'string' ? error : error?.message || 'An error occurred');
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleImageUpdate = async (data) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.UpdateProfileImage(data);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', typeof result?.data === 'string' ? result?.data : JSON.stringify(result?.data) || 'Image updated successfully');
                onProfileUpdate(); // Callback to refresh profile data
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('error', 'Gimmel', typeof result?.message === 'string' ? result?.message : JSON.stringify(result?.message) || 'Failed to update image');
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.error('Error occurred:', error);
        }
    };

    // Form handlers
    const handleAgeChange = (text) => {
        const [min, max] = text?.split('-').map(value => value?.trim());
        setHasChanges(false);
        setMinAge(min || '');
        setMaxAge(max || '');

        let errorMessage = '';

        if (min === '' || min === null || isNaN(min) || max === '' || max === null || isNaN(max)) {
            errorMessage = 'Invalid age range';
        } else if (Number(min) > Number(max)) {
            errorMessage = 'Invalid age range';
        } else if (Number(max) > 75) {
            errorMessage = 'Maximum age cannot be greater than 75';
        }

        setAge({
            ...age,
            value: text,
            error: errorMessage
        });
    };

    const handleMobileInputChange = (text) => {
        const cleanedText = text.trim();
        setPhoneNumber({
            ...phoneNumber,
            value: cleanedText,
            error: !cleanedText || cleanedText.length === 0
                ? ""
                : cleanedText.length < 10 || cleanedText.length > 15
                    ? "Invalid mobile number"
                    : ""
        });
        setHasChanges(false);
    };

    const handleSchoolNameChange = (text) => {
        const cleanedText = text;
        setSchoolName({
            ...schoolName,
            value: cleanedText,
            error: cleanedText?.length === 0 ? "" : cleanedText.length < 3 ? 'School name is too short' : ''
        });
        setHasChanges(false);
    };

    // Selection handlers
    const handleSelectHealth = (health) => {
        if (selectedHealth?.includes(health)) {
            setSelectedHealth(selectedHealth?.filter(item => item !== health));
        } else {
            setSelectedHealth([...(selectedHealth || []), health]);
        }
        setHasChanges(false);
    };

    const closeOtherDropdowns = (currentDropdown) => {
        if (currentDropdown !== 'health') setHealthSection(false);
        if (currentDropdown !== 'content') setContent(false);
        if (currentDropdown !== 'objective') setObjective(false);
    };

    const handleSelectContent = (health) => {
        if (selectContent?.includes(health)) {
            setSelectContent(selectContent?.filter(item => item !== health));
        } else {
            setSelectContent([...(selectContent || []), health]);
        }
        setHasChanges(false);
    };

    const handleSelectObjective = (health) => {
        if (selectObjective?.includes(health)) {
            setSelectObjective(selectObjective?.filter(item => item !== health));
        } else {
            setSelectObjective([...(selectObjective || []), health]);
        }
        setHasChanges(false);
    };

    // Image picker
    const launchGallery = async () => {
        const resultGallery = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0,
        });

        if (!resultGallery?.didCancel) {
            setImagePath(resultGallery?.assets[0]?.uri);
            handleImageUpdate(resultGallery?.assets[0]);
            setImgFile(resultGallery?.assets[0]);
        }
    };

    // Utility functions
    function normalizeArrayValue(value) {
        if (Array.isArray(value) && value.every(v => typeof v === 'string' && !v.includes('[') && !v.includes(']'))) {
            return value;
        }
        if (Array.isArray(value[0]) && value.every(v => typeof v[0] === 'string')) {
            try {
                const joined = value.join('');
                const parsed = JSON.parse(joined);
                if (Array.isArray(parsed)) return parsed;
            } catch (e) { }
        }
        if (typeof value[0] === 'string') {
            try {
                const parsed = JSON.parse(value);
                if (Array.isArray(parsed)) return parsed;
            } catch (e) { }
        }
        return value;
    }

    const isHealthSelected = (health) => normalizeArrayValue(selectedHealth)?.includes(health);
    const isContentSelect = (health) => {
        return (Array.isArray(selectContent) || typeof selectContent === 'string') && normalizeArrayValue(selectContent).includes(health);
    };
    const isObjectiveSelect = (health) => normalizeArrayValue(selectObjective)?.includes(health);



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
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.White }}>

            <StatusBar backgroundColor={colors.White} barStyle="dark-content" translucent={Platform.OS === 'android'} />
            <View style={[styles.header, Platform.OS === 'android' && { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Back />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Account</Text>
                {/* <View style={{ width: 50 }} /> */}
            </View>

            <ScrollView
                style={styles.container}
                contentContainerStyle={{
                    paddingBottom: 50,
                    // paddingTop: insets.top
                }}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >


                {/* Profile Image Section */}
                <View style={styles.profileImageSection}>
                    <View style={styles.imageOuterConatiner}>
                        <TouchableOpacity style={styles.imageContainer} onPress={launchGallery}>
                            <FastImage
                                source={imagePath ? { uri: imagePath } : profile}
                                resizeMode="cover"
                                style={styles.image}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={launchGallery} style={styles.editProfileIconContainer}>
                            <Pen />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.profileTextContainer}>
                        <Text style={styles.userName}>{`${profileInfo?.firstName || ""} ${profileInfo?.lastName || ""}`}</Text>
                        <Text style={styles.offName}>@{profileInfo?.firstName}{profileInfo?.lastName}</Text>
                    </View>
                </View>

                {/* Form Fields */}
                <View style={styles.formContainer}>
                    <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                        <Text style={styles.lable}>Email Address</Text>
                        <Input
                            borderRadius={8}
                            backgroundColor="transparent"
                            borderColor={colors.DeepGary}
                            py={Platform.OS === "ios" ? 3 : 2}
                            focusOutlineColor={colors.Primary}
                            name="email"
                            keyboardType="email-address"
                            value={profileInfo?.email}
                            editable={false}
                            style={styles.inputText}
                        />
                    </Stack>

                    <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                        <Text style={{ ...styles.lable, color: phoneNumber.focus ? colors.Primary : colors.DeepDarkGary }}>Phone number</Text>
                        <Input
                            borderRadius={8}
                            backgroundColor="transparent"
                            borderColor={colors.DeepGary}
                            focusOutlineColor={colors.Primary}
                            py={Platform.OS === "ios" ? 3 : 2}
                            name="phoneNumber"
                            keyboardType="number-pad"
                            value={phoneNumber?.value}
                            onFocus={() => setPhoneNumber({ ...phoneNumber, focus: true })}
                            onBlur={() => setPhoneNumber({ ...phoneNumber, focus: false })}
                            placeholder="Phone Number"
                            onChangeText={handleMobileInputChange}
                            style={styles.inputText}
                        />
                        {phoneNumber.error && (
                            <View style={styles.errorContaner}>
                                <Text style={styles.errorText}>{phoneNumber.error}</Text>
                            </View>
                        )}
                    </Stack>

                    <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                        <Text style={{ ...styles.lable, color: schoolName.focus ? colors.Primary : colors.DeepDarkGary }}>School Name</Text>
                        <Input
                            borderRadius={8}
                            backgroundColor="transparent"
                            borderColor={colors.DeepGary}
                            focusOutlineColor={colors.Primary}
                            py={Platform.OS === "ios" ? 3 : 2}
                            name="schoolName"
                            value={schoolName.value}
                            onFocus={() => setSchoolName({ ...schoolName, focus: true })}
                            onBlur={() => setSchoolName({ ...schoolName, focus: false })}
                            placeholder="School Name"
                            onChangeText={handleSchoolNameChange}
                            style={styles.inputText}
                        />
                        {schoolName.error && (
                            <View style={styles.errorContaner}>
                                <Text style={styles.errorText}>{schoolName.error}</Text>
                            </View>
                        )}
                    </Stack>

                    <Stack w="100%" maxW="100%" mx="auto" mb={1}>
                        <Text style={{ ...styles.lable, color: age.focus ? colors.Primary : colors.DeepDarkGary }}>Age range of your students</Text>
                        <Input
                            borderRadius={8}
                            backgroundColor="transparent"
                            borderColor={colors.DeepGary}
                            focusOutlineColor={colors.Primary}
                            keyboardType="default"
                            name="age"
                            py={Platform.OS === "ios" ? 3 : 2}
                            placeholder="Enter age range (e.g., 20-25)"
                            value={age.value}
                            style={styles.inputText}
                            onFocus={() => setAge({ ...age, focus: true })}
                            onBlur={() => setAge({ ...age, focus: false })}
                            onChangeText={handleAgeChange}
                        />
                        {age.error && (
                            <View style={styles.errorContaner}>
                                <Text style={styles.errorText}>{age.error}</Text>
                            </View>
                        )}
                    </Stack>

                    {/* Teaching Interests Dropdown */}
                    <View style={{ position: "relative", marginBottom: 20, marginTop: 20 }}>
                        <Text style={{ ...styles.lableDrop, color: healthSection ? colors.Primary : colors.DeepDarkGary }}>Teaching interests</Text>
                        <TouchableOpacity style={{ ...styles.modalFlex, borderColor: healthSection ? colors.Primary : colors.DeepGary }} onPress={() => {
                            closeOtherDropdowns('health');
                            setHealthSection(!healthSection);
                        }} >
                            <Text numberOfLines={1} style={styles.useMoadlText}>
                                {normalizeArrayValue(selectedHealth)?.length > 0
                                    ? `${normalizeArrayValue(selectedHealth)[0]}${normalizeArrayValue(selectedHealth).length > 1 ? `, +${normalizeArrayValue(selectedHealth).length - 1} more` : ''}`
                                    : 'Select teaching interests'
                                }
                            </Text>
                            <DwonIcon style={styles.modalIcon} />
                        </TouchableOpacity>
                        {healthSection && (
                            <View style={styles.modalContainer}>
                                {teachingTopic && teachingTopic.length > 0 ? (
                                    <FlatList
                                        data={teachingTopic}
                                        nestedScrollEnabled={true}
                                        keyExtractor={(item) => item.name.toString()}
                                        renderItem={({ item }) => (
                                            <TouchableOpacity
                                                style={[styles.addFlex, { width: "90%" }]}
                                                onPress={() => handleSelectHealth(item.name)}
                                            >
                                                {!isHealthSelected(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                <Text style={styles.addText}>{item.name}</Text>
                                            </TouchableOpacity>
                                        )}
                                        onEndReached={handleLoadMore}
                                        onEndReachedThreshold={0.5}
                                    />
                                ) : (
                                    <Text>No interest available</Text>
                                )}
                            </View>
                        )}
                    </View>

                    {/* Content Maturity Restrictions Dropdown */}
                    <View style={{ position: "relative", marginBottom: 20 }}>
                        <Text style={{ ...styles.lableDrop, color: content ? colors.Primary : colors.DeepDarkGary }}>Content Maturity Restrictions</Text>
                        <TouchableOpacity style={{ ...styles.modalFlex, borderColor: content ? colors.Primary : colors.DeepGary }} onPress={() => {
                            closeOtherDropdowns('content');
                            setContent(!content);
                        }} >
                            <Text numberOfLines={1} style={styles.useMoadlText}>
                                {normalizeArrayValue(selectContent)?.length > 0
                                    ? `${normalizeArrayValue(selectContent)[0]}${normalizeArrayValue(selectContent).length > 1 ? `, +${normalizeArrayValue(selectContent).length - 1} more` : ''}`
                                    : 'Select content maturity restrictions'
                                }
                            </Text>
                            <DwonIcon style={styles.modalIcon} />
                        </TouchableOpacity>
                        {content && (
                            <View style={styles.modalContainer}>
                                {contentMaturity && contentMaturity.length > 0 ? (
                                    <FlatList
                                        data={contentMaturity}
                                        nestedScrollEnabled={true}
                                        contentContainerStyle={{ paddingBottom: 10 }}
                                        keyExtractor={(item) => item.name.toString()}
                                        renderItem={({ item }) => (
                                            <TouchableOpacity
                                                style={styles.addFlex}
                                                onPress={() => handleSelectContent(item.name)}
                                            >
                                                {!isContentSelect(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                <Text style={styles.addText}>{item.name}</Text>
                                            </TouchableOpacity>
                                        )}
                                        onEndReached={handleLoadMoreRestriction}
                                        onEndReachedThreshold={0.5}
                                    />
                                ) : (
                                    <Text>No content available</Text>
                                )}
                            </View>
                        )}
                    </View>

                    {/* Educational Objectives Dropdown */}
                    <View style={{ position: "relative", marginBottom: 10 }}>
                        <Text style={{ ...styles.lableDrop, color: objective ? colors.Primary : colors.DeepDarkGary }}>Educational Objectives</Text>
                        <TouchableOpacity style={{ ...styles.modalFlex, borderColor: objective ? colors.Primary : colors.DeepGary }} onPress={() => {
                            closeOtherDropdowns('objective');
                            setObjective(!objective);
                        }} >
                            <Text numberOfLines={1} style={styles.useMoadlText}>
                                {normalizeArrayValue(selectObjective)?.length > 0
                                    ? `${normalizeArrayValue(selectObjective)[0]}${normalizeArrayValue(selectObjective).length > 1 ? `, +${normalizeArrayValue(selectObjective).length - 1} more` : ''}`
                                    : 'Select educational objectives'
                                }
                            </Text>
                            <DwonIcon style={styles.modalIcon} />
                        </TouchableOpacity>
                        {objective && (
                            <View style={styles.modalContainer}>
                                {eduction && eduction.length > 0 ? (
                                    <FlatList
                                        data={eduction}
                                        nestedScrollEnabled={true}
                                        keyExtractor={(item) => item.name.toString()}
                                        renderItem={({ item }) => (
                                            <TouchableOpacity
                                                style={styles.addFlex}
                                                onPress={() => handleSelectObjective(item.name)}
                                            >
                                                {!isObjectiveSelect(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                <Text style={styles.addText}>{item.name}</Text>
                                            </TouchableOpacity>
                                        )}
                                    />
                                ) : (
                                    <Text>No education items available</Text>
                                )}
                            </View>
                        )}
                    </View>
                </View>
                {/* Save Button */}
                <View style={styles.footerButton}>
                    <CustomButton
                        ButtonText="Save Changes"
                        backgroundColor={hasChanges || age?.error || phoneNumber?.error || schoolName?.error ? colors.Disable : colors.Orange}
                        borderColor={hasChanges || age?.error || phoneNumber?.error || schoolName?.error ? colors.Disable : colors.Orange}
                        disabled={hasChanges || !!age?.error || !!phoneNumber?.error || !!schoolName?.error}
                        onPress={() => {
                            if (selectedHealth.length < 3) {
                                CustomToast.show("Please select at least 3 teaching interests");
                                return;
                            }
                            handleEditProfile();
                        }}
                    />
                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>


        </SafeAreaView>
    );
};

export default EditProfileScreen; 