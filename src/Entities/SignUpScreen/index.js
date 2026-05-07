import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { Button, Checkbox, Input, Stack, Text, View } from 'native-base';
import { Dimensions, Platform, TouchableOpacity, Image, StatusBar } from 'react-native';
import CustomToast from '../../utils/CustomToast';
import DatePicker from 'react-native-date-picker';
import Recaptcha from 'react-native-recaptcha-that-works';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import HeaderText from '../../CommonStyleSheet/HeaderText';
import CustomHeader from '../../CustomComponent/CustomHeader';
import CustomButton from '../../CustomComponent/CustomButton';
import GoggleIcon from '../../Assets/Images/google.svg';
import AppleIcon from '../../Assets/Images/apple.svg';
import { useForm } from '../../hooks/useForm';
import { signUpData } from '../../Constants/dummyData';
import { register } from '../../helper/Validation';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import CalenderIcon from '../../Assets/Images/calender.svg';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import WebView from 'react-native-webview';
import CaptchaImg from "../../Assets/Images/captcha.svg";
import CaptchaaActiveImg from "../../Assets/Images/captcha-box.png";
import formatDateToMMDDYYYY from '../../utils/utils';
import { useNavigation } from '@react-navigation/native';
import { ApiConfig } from '../../apiCall/apiConfig';
import { AppleButton } from '@invertase/react-native-apple-authentication';

const SignUpScreen = ({ handleNavigateWelcome, handleSignUp, handleNavigateGoBack, handleGoogleLogin, onAppleButtonPress }) => {
    const text = HeaderText.Signup;
    const navigation = useNavigation();
    const recaptcha = useRef(null);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isRepeatPasswordVisible, setIsRepeatPasswordVisible] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [date, setDate] = useState('');
    const [open, setOpen] = useState(false);
    const [dateError, setDateError] = useState('');
    const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
    const [captchaValue, setCaptchaValue] = useState("")
    const [user, setUser] = useState(null);

    // useEffect(() => {
    //     const unsubscribe = auth().onAuthStateChanged(onAuthStatusChanged);

    //     // Clean up the subscription on unmount
    //     return unsubscribe;
    // }, []);

    // function onAuthStatusChanged(user) {
    //     setUser(user);
    // }

    useEffect(() => {
        GoogleSignin.configure({
            webClientId: '505172879655-unqljv6d3dom0lreuvemsioqnv9fscbs.apps.googleusercontent.com',
            // offlineAccess: true,
        });
    }, []);

    // useEffect(() => {
    //     send();
    // }, []);

    const today = new Date();
    const cutOffDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());


    async function onGoogleButtonPress() {

        // if (user) {
        //     // user is already logged in so no need to do anything
        //     return null;
        // }
        try {
            // Check if your device supports Google Play
            await GoogleSignin.hasPlayServices({
                showPlayServicesUpdateDialog: true,
            });


            const userInfo = await GoogleSignin.signIn();
            const { type, accessToken, data } = userInfo;


            const tokens = await GoogleSignin.getTokens();
            console.log('Access Token:', tokens.accessToken);
            // handleGoogleLogin(tokens.accessToken)

            if (type === 'success') {
                const { id, name, email, photo, familyName, givenName } = data.user;

                // Create a Google credential with the token
                // const googleCredential = auth.GoogleAuthProvider.credential(data.idToken);
                handleGoogleLogin(tokens.accessToken)
                // return auth().signInWithCredential(googleCredential);
            } else if (type === 'cancelled') {
                return; // do nothing
            }
        } catch (error) {
            console.log('ERROR: ', error);
            return error;
        }
    }

    const send = () => {
        if (recaptcha.current) {
            recaptcha.current.open(); // Trigger the Recaptcha
            console.log("Recaptcha initialized");
        } else {
            console.error("Recaptcha ref is not initialized");
        }
    };

    const onVerify = (token) => {
        console.log('Recaptcha verified successfully!', token);
        setIsCaptchaVerified(true);
        setCaptchaValue(token)
    };

    const onExpire = () => {
        console.warn('Recaptcha expired. Please try again.');
        setIsCaptchaVerified(false);
    };
    const handleSend = (data) => {
        const regEx = /^\S{8,127}$/;;

        const signUpData = {
            firstName: data?.firstName.value,
            lastName: data?.lastName.value,
            email: data?.email.value.toLowerCase(),
            password: data?.password.value,
            confirmpassword: data?.confirmPassword?.value,
            dateOfBirth: date,
        };

        // Date validation
        if (!date) {
            setDateError('Date of Birth is required.');
            return;
        } else if (date > new Date()) {
            setDateError('Date of Birth cannot be in the future.');
            return;
        } else if (date > cutOffDate) {
            setDateError(`Date of Birth must be before ${cutOffDate.toDateString()}`);
            return;
        } else {
            setDateError('');
        }

        if (!data?.firstName?.value) {
            CustomToast.show('First Name is required');
            return;
        } else if (!data?.lastName.value) {
            CustomToast.show('Last Name is required');
            return;
        } else if (!data?.email.value) {
            CustomToast.show('Email is required');
            return;
        } else if (
            !data.password.value ||
            data.password.value !== data?.confirmPassword?.value
        ) {
            CustomToast.show('Password And Repeat Password should be same');
            return;
        } else if (!regEx.test(data?.password?.value)) {
            CustomToast.show('Password must contain at least 8 characters.');
            return;
        } else {
            handleSignUp(signUpData);
        }
    };

    const { state, disable, handleChange, handleSubmit, handleFocus } = useForm(
        signUpData,
        register,
        handleSend,
    );
    const handleWebView = (url, title) => {
        navigation.navigate("WebView", { url, title });
    }

    const {
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
    } = state;

    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <SafeAreaView style={styles.keyboardAVoiding}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleNavigateGoBack}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={styles.headerText}>Sign Up Gimmel</Text>
                    {/* Multiple shadow layers for spreading effect */}
                    {Platform.OS === 'android' && (
                        <>
                            <View style={styles.headerShadowLayer1} />
                            <View style={styles.headerShadowLayer2} />
                            <View style={styles.headerShadowLayer3} />
                        </>
                    )}
                </View>
                <KeyboardAvoidingScrollView >
                    <View style={styles.container}>
                        <TouchableOpacity style={styles.googleCon} onPress={onGoogleButtonPress}>
                            <GoggleIcon style={styles.icon} />
                            <Text style={styles.googleText}>Google Sign Up</Text>
                        </TouchableOpacity>

                        {/* Apple Login Button - Only for iOS */}
                        {Platform.OS === 'ios' && (

                            <TouchableOpacity style={styles.googleCon} onPress={onAppleButtonPress}>
                                <AppleIcon style={styles.icon} />
                                <Text style={styles.googleText}>Sign up With Apple</Text>
                            </TouchableOpacity>

                        )}

                        <View style={styles.stackyStyle} />
                        <View style={{ flex: 1, marginTop: 25 }}>
                            <Stack w="100%" maxW="100%" mx="auto">
                                <Text style={styles.lable}>First Name*</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    focusOutlineColor={colors.Primary}
                                    style={styles.input}
                                    value={firstName.value}
                                    py={Platform.OS === 'ios' ? 3.5 : 2.5}
                                    name="firstName"
                                    // placeholder="firstName"
                                    onFocus={() => handleFocus('firstName', true)}
                                    onBlur={() => handleFocus('firstName', false)}
                                    onChangeText={text =>
                                        handleChange('firstName', text, null, 'First Name')
                                    }
                                />
                                {firstName.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{firstName.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            <Stack w="100%" maxW="100%" mx="auto" style={styles.stackInput}>
                                <Text style={styles.lable}>Last Name*</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    style={styles.input}
                                    py={Platform.OS === 'ios' ? 3.5 : 2.5}
                                    focusOutlineColor={colors.Primary}
                                    value={lastName.value}
                                    name="lastName"
                                    onFocus={() => handleFocus('lastName', true)}
                                    onBlur={() => handleFocus('lastName', false)}
                                    onChangeText={text =>
                                        handleChange('lastName', text, null, 'Last Name')
                                    }
                                />
                                {lastName.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{lastName.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            <Stack w="100%" maxW="100%" mx="auto" style={styles.stackInput}>
                                <Text style={styles.lable}>Date of Birth*</Text>
                                <TouchableOpacity
                                    style={[styles.inputBox, { backgroundColor: colors.White }]}
                                    onPress={() => setOpen(true)}
                                >
                                    <Text style={styles.dateText}>
                                        {date ? formatDateToMMDDYYYY(date) : ''}
                                    </Text>
                                    <TouchableOpacity onPress={() => setOpen(true)}>
                                        <CalenderIcon />
                                    </TouchableOpacity>

                                </TouchableOpacity>
                                <DatePicker
                                    modal
                                    open={open}
                                    date={date || new Date()}
                                    mode="date"
                                    onPress={() => setOpen(true)}
                                    maximumDate={cutOffDate}
                                    onConfirm={(selectedDate) => {
                                        if (selectedDate > cutOffDate) {
                                            setDateError(`Date of Birth must be before ${cutOffDate.toDateString()}`);
                                        } else {
                                            setDateError('');
                                            setDate(selectedDate);
                                        }
                                        setOpen(false);
                                    }}
                                    onCancel={() => setOpen(false)}
                                />
                                {dateError ? (
                                    <Text style={styles.errorText}>{dateError}</Text>
                                ) : null}
                            </Stack>
                            <Stack w="100%" maxW="100%" mx="auto" style={styles.stackInput}>
                                <Text style={styles.lable}>Email Address*</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    style={styles.input}
                                    keyboardType='email-address'
                                    py={Platform.OS === 'ios' ? 3.5 : 2.5}
                                    focusOutlineColor={colors.Primary}
                                    value={email.value}
                                    name="email"
                                    onFocus={() => handleFocus('email', true)}
                                    onBlur={() => handleFocus('email', false)}
                                    onChangeText={text =>
                                        handleChange('email', text, null, 'e-mail address')
                                    }
                                />
                                {email.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{email.error}</Text>
                                    </View>
                                )}
                            </Stack>

                            <Stack w="100%" maxW="100%" mx="auto" style={styles.stackInput}>
                                <Text style={styles.lable}>Password*</Text>
                                <Input
                                    secureTextEntry={!isPasswordVisible}
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    py={Platform.OS === 'ios' ? 3.5 : 2.5}
                                    borderColor={colors.Primary}
                                    focusOutlineColor={colors.Primary}
                                    style={styles.input}
                                    value={password.value}
                                    name="password"
                                    onChangeText={text =>
                                        handleChange('password', text, null, 'Password')
                                    }
                                />
                                {password.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{password.error}</Text>
                                    </View>
                                )}
                            </Stack>

                            <Stack w="100%" maxW="100%" mx="auto" style={styles.stackInput}>
                                <Text style={styles.lable}>Repeat Password*</Text>
                                <Input
                                    secureTextEntry={!isPasswordVisible}
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    style={styles.input}
                                    py={Platform.OS === 'ios' ? 3.5 : 2.5}
                                    borderColor={colors.Primary}
                                    focusOutlineColor={colors.Primary}
                                    value={confirmPassword.value}
                                    name="confirmPassword"
                                    onFocus={() => handleFocus('confirmPassword', true)}
                                    onBlur={() => { }}
                                    onChangeText={text =>
                                        handleChange(
                                            'confirmPassword',
                                            text,
                                            password?.value,
                                            'Repeat Password',
                                        )
                                    }
                                />
                                {confirmPassword.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{confirmPassword.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            {/* <Stack w="100%" maxW="100%" mx="auto" style={styles.stackInput}>
                                <Text style={styles.lable}>Repeat password*</Text>
                                <Input
                                    secureTextEntry={!isRepeatPasswordVisible}
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    focusOutlineColor={colors.Primary}
                                    py={Platform.OS === 'ios' ? 3.5 : 2}
                                    value={confirmPassword.value}
                                    name="confirmPassword"
                                    onFocus={() => handleFocus('confirmPassword', true)}
                                    onBlur={() => handleFocus('confirmPassword', false)}
                                    onChangeText={text =>
                                        handleChange(
                                            'confirmPassword',
                                            text,
                                            password?.value,
                                            'ConfirmPassword',
                                        )
                                    }
                                />
                                {confirmPassword.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{confirmPassword.error}</Text>
                                    </View>
                                )}
                            </Stack> */}
                            <View style={styles.checkCon}>
                                <Checkbox
                                    boxType="square"
                                    size="sm"
                                    //    colorScheme="blue"
                                    borderColor={colors.Primary}
                                    borderWidth={1}
                                    borderRadius={2}
                                    _checked={{
                                        bg: colors.Primary,
                                        borderColor: 'black', // Black border when checked
                                    }}
                                    onChange={() => {
                                        setIsChecked(!isChecked);
                                    }}
                                />
                                <View style={{ flexDirection: 'row', width: '92%', flexWrap: 'wrap', alignItems: 'center', }}>
                                    <Text style={[styles.textDecoration, { marginLeft: 5 }]}>
                                        I agree with the terms and conditions and the{' '}
                                    </Text>
                                    <TouchableOpacity onPress={() => handleWebView(`https://gimmel.one/PrivacypolicyMobile/`, "Privacy Policy")}>
                                        <Text style={styles.privacyText}>Privacy Policy</Text>
                                    </TouchableOpacity>
                                    <Text style={styles.textDecoration}>*</Text>
                                </View>

                            </View>

                            <View style={{ ...styles.recaptchaContainer, paddingTop: 0 }}>
                                <Recaptcha
                                    ref={recaptcha}
                                    siteKey="6Lfx6acqAAAAAOZwVz6_5FBUx2PSsS82qP8oCEhI"
                                    baseUrl="https://www.google.com/recaptcha/api.js"
                                    onVerify={onVerify}
                                    onExpire={onExpire}
                                    size="normal"
                                    theme="light"
                                    badge="inline"
                                />
                            </View>
                            {!captchaValue ?
                                <TouchableOpacity onPress={send} style={{ width: '100%' }}>
                                    <CaptchaImg width={'100%'} style={styles.captchaIcon} />
                                </TouchableOpacity>
                                :
                                <Image source={CaptchaaActiveImg} resizeMode='contain' style={{ width: '100%', height: 90, marginBottom: 15 }} />
                            }

                            <CustomButton ButtonText={'Sign up'}
                                backgroundColor={!firstName || !lastName || !isChecked || !date || disable || !captchaValue ? colors.LightGray : colors.Primary}
                                borderColor={!isChecked || !date || disable || !captchaValue ? colors.LightGray : colors.Primary}
                                onPress={handleSubmit}
                                disabled={!isChecked || !date || disable || !captchaValue}
                            />
                        </View>
                    </View>
                </KeyboardAvoidingScrollView>


            </SafeAreaView>
        </>
    );
};

export default SignUpScreen;
