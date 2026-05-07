import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar, Alert, Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import profile from '../../Assets/Images/user.png';
import GimmelIcon from '../../Assets/Images/Gimmel.svg';
import RighttArrow from '../../Assets/Images/rightArrow.svg';
import Pen from '../../Assets/Images/Pen.svg';
import Back from '../../Assets/Images/backNew.svg';
// Utility function for normalizing array values
const normalizeArrayValue = (value) => {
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
};

const AccountDetailsScreen = ({ profileInfo, handleNavigateEditProfile, handleDeleteAccount }) => {
    const navigation = useNavigation();
    const [imagePath, setImagePath] = useState(profileInfo?.image);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        setImagePath(profileInfo?.image);
    }, [profileInfo]);

    const handleWebView = (url, title) => {
        navigation.navigate("WebView", { url, title });
    };

    const handleDeleteAccountPress = () => {
        Alert.alert(
            "Delete Account",
            "Are you sure you want to delete your account? This action cannot be undone.",
            [
                {
                    text: "No",
                    style: "cancel",
                    onPress: () => {
                        // Do nothing, just dismiss the alert
                    }
                },
                {
                    text: "Delete account",
                    style: "destructive",
                    onPress: () => {
                        // Call the delete account API
                        handleDeleteAccount();
                    }
                }
            ],
            { cancelable: true }
        );
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.White }}>
            <StatusBar
                backgroundColor={colors.White}
                barStyle="dark-content"
                translucent={Platform.OS === 'android'}
            />
            <View style={[styles.header, Platform.OS === 'android' && { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Back />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Account</Text>
            </View>
            <KeyboardAwareScrollView style={styles.safeArea} contentContainerStyle={{ minHeight: '90%' }}>


                <View style={styles.editCon}>
                    {/* Profile Section */}
                    <View style={styles.ProfileCon}>
                        <View style={styles.profile}>
                            <View style={styles.imageOuterConatiner}>
                                <View style={styles.imageContainer}>
                                    <FastImage
                                        source={imagePath ? { uri: imagePath } : profile}
                                        resizeMode="cover"
                                        style={styles.image}
                                    />
                                </View>
                            </View>
                            <View style={styles.profileText}>
                                <Text style={styles.userName}>{`${profileInfo?.firstName || ""} ${profileInfo?.lastName || ""}`}</Text>
                                <Text style={styles.offName}>@{profileInfo?.firstName}{profileInfo?.lastName}</Text>
                            </View>
                        </View>
                        <TouchableOpacity onPress={handleNavigateEditProfile}>
                            <Text style={styles.editText}>Edit info</Text>
                        </TouchableOpacity>
                    </View>

                    {/* User Info Section */}
                    <View style={styles.UserInfoCon}>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>Email Address</Text>
                            <Text numberOfLines={1} style={styles.useInfo}>{profileInfo?.email || ""}</Text>
                        </View>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>Phone number</Text>
                            <Text style={styles.useInfo}>{profileInfo?.phone || ""}</Text>
                        </View>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>School Name</Text>
                            <Text numberOfLines={1} style={styles.useInfo}>{profileInfo?.school || ""}</Text>
                        </View>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>Students age</Text>
                            <Text style={styles.useInfo}>{profileInfo?.onboarding?.ageFrom}-{profileInfo?.onboarding?.ageTo}</Text>
                        </View>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>Teaching interests</Text>
                            <Text numberOfLines={1} style={styles.useInfo}>
                                {Array.isArray(profileInfo?.onboarding?.teachingTopics)
                                    ? normalizeArrayValue(profileInfo?.onboarding?.teachingTopics)?.join(', ')
                                    : ''}
                            </Text>
                        </View>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>Maturity restrictions</Text>
                            <Text numberOfLines={1} style={styles.useInfo}>
                                {profileInfo?.onboarding?.contentMaturityRestrictions
                                    ? normalizeArrayValue(profileInfo.onboarding.contentMaturityRestrictions)?.join(', ')
                                    : ''}
                            </Text>
                        </View>
                        <View style={styles.infoCon}>
                            <Text style={styles.infoText}>Educational objectives</Text>
                            <Text numberOfLines={1} style={styles.useInfo}>
                                {Array.isArray(profileInfo?.onboarding?.educationalObjectives)
                                    ? normalizeArrayValue(profileInfo.onboarding.educationalObjectives)?.join(', ')
                                    : ''}
                            </Text>
                        </View>
                    </View>

                    {/* Delete Account Section */}
                    <View style={styles.deleteAccountCon}>
                        <Text style={styles.deleteAccountTitle}>Delete account</Text>
                        <Text style={styles.deleteAccountText}>
                            You're about to delete your account. This action is permanent and cannot be undone. 🔒 All your data will be erased.
                        </Text>
                        <TouchableOpacity style={styles.deleteAccountButton} onPress={handleDeleteAccountPress}>
                            <Text style={styles.deleteAccountButtonText}>Delete account</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
};

export default AccountDetailsScreen; 