import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { Input, Stack, Text, View } from 'native-base';
import { TouchableOpacity, ActivityIndicator, Platform, StatusBar } from 'react-native';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import appleAuth, {
    AppleButton,
} from '@invertase/react-native-apple-authentication';
// import auth from '@react-native-firebase/auth';
import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import AppLogo from '../../Assets/Images/Gimmel.svg';
import GoggleIcon from '../../Assets/Images/google.svg';
import AppleIcon from '../../Assets/Images/apple.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import { useForm } from '../../hooks/useForm';
import { loginData } from '../../Constants/dummyData';
import { SigninValidate } from '../../helper/Validation';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = ({ handleNavigateSignUp, handleLogIn, handleResetPassword, handleGoogleLogin, onGoogleButtonPress, onAppleButtonPress, loading }) => {
    const [isLoginPasswordVisible, setIsLoginPasswordVisible] = useState(false);


    const handleSend = data => {
        const loginData = {
            signId: data?.email?.value.toLowerCase(),
            password: data?.password.value,
        };
        if (!data?.email?.value) {
            return;
        } else if (!data?.password?.value) {
            return;
        } else if (data?.password?.error || data?.email?.error) {
            return;
        }
        handleLogIn(loginData);
    };

    const { state, disable, handleChange, handleSubmit, handleFocus } = useForm(
        loginData,
        SigninValidate,
        handleSend,
    );

    const { email, password } = state;

    const handleForgotPassword = () => {
        if (!email.value) {
            alert("Please enter your email address.");
            return;
        }

        if (email.error) {
            alert("Please enter a valid email address.");
            return;
        }
        handleResetPassword(email?.value)
    };

    const insets = useSafeAreaInsets()
    return (
        <>
            <SafeAreaView style={[styles.keyboardAVoiding, { paddingTop: 0 }]}>
                <StatusBar
                    translucent={true}
                    backgroundColor="transparent"
                    barStyle="dark-content"
                />
                <KeyboardAvoidingScrollView >
                    <View style={styles.container}>
                        <View style={styles.cardLogo}>
                            <AppLogo />
                        </View>

                        <TouchableOpacity
                            // activeOpacity={1}
                            style={styles.googleCon}
                            onPress={() => onGoogleButtonPress()}
                        // disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator size="small" color={colors.Primary} />
                            ) : (
                                <>
                                    <GoggleIcon style={styles.icon} />
                                    <Text style={styles.googleText}>Google Login</Text>
                                </>
                            )}
                        </TouchableOpacity>

                        {/* Apple Login Button - Only for iOS */}
                        {Platform.OS === 'ios' && (
                            <TouchableOpacity
                                // activeOpacity={1}
                                style={[styles.googleCon, { marginTop: 16 }]}
                                onPress={onAppleButtonPress}
                            // disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator size="small" color={colors.Primary} />
                                ) : (
                                    <>
                                        <AppleIcon style={styles.icon} />
                                        <Text style={styles.appleText}>Apple  Login</Text>
                                    </>
                                )}
                            </TouchableOpacity>

                        )}
                        <View style={styles.stackyStyle} />
                        <View>
                            <Stack w="100%" maxW="100%" mx="auto">
                                <Text style={styles.lable}>Email</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    py={Platform.OS === "ios" ? 3.5 : 2}
                                    focusOutlineColor={colors.Primary}
                                    value={email.value}
                                    style={styles.email}
                                    name="email"
                                    placeholderTextColor={colors.Primary}
                                    keyboardType="email-address"
                                    onFocus={() => handleFocus('email', true)}
                                    onBlur={() => handleFocus('email', false)}
                                    onChangeText={text =>
                                        handleChange('email', text, null, 'valid Email')
                                    }
                                />
                                {email.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{email.error}</Text>
                                    </View>
                                )}
                            </Stack>

                            {!email.error && email.value && (
                                <Stack w="100%" maxW="100%" mx="auto" style={styles.stackStyle}>
                                    <Text style={styles.lable}>Password</Text>
                                    <Input
                                        secureTextEntry={!isLoginPasswordVisible}
                                        borderRadius={8}
                                        backgroundColor={colors.White}
                                        borderColor={colors.Primary}
                                        style={styles.email}
                                        py={Platform.OS === "ios" ? 3.5 : 2}
                                        focusOutlineColor={colors.Primary}
                                        name="password"
                                        placeholderTextColor="greens"
                                        keyboardType="default"
                                        onFocus={() => handleFocus('password', true)}
                                        onBlur={() => handleFocus('password', false)}
                                        onChangeText={text =>
                                            handleChange('password', text, null, 'your password')
                                        }
                                    />
                                    {password.error && (
                                        <View style={styles.errorContaner}>
                                            <Text style={styles.errorText}>{password.error}</Text>
                                        </View>
                                    )}
                                </Stack>
                            )}

                            <TouchableOpacity activeOpacity={1} onPress={handleForgotPassword} style={styles.forgotePasswordCon}>
                                <Text style={styles.forgotText}>Reset password</Text>
                            </TouchableOpacity>

                            <CustomButton
                                ButtonText={'Log In'}
                                marginVertical={20}
                                backgroundColor={disable ? colors.LightGray : colors.Primary}
                                borderColor={disable ? colors.LightGray : colors.Primary}
                                onPress={handleSubmit}
                                disable={disable}
                            />
                            <TouchableOpacity activeOpacity={1} onPress={handleNavigateSignUp}>
                                <Text style={styles.signText}>Sign Up</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingScrollView>
            </SafeAreaView>
        </>
    );
};

export default LoginScreen;
