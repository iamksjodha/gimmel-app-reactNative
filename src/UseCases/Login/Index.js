import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Platform } from 'react-native';

import LoginScreen from '../../Entities/LoginScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
// import auth from '@react-native-firebase/auth';
import appleAuth, {
    AppleButton,
} from '@invertase/react-native-apple-authentication';
import { trackLogin, trackSignup } from '../../utils/mixpanelHelper';

const Login = () => {
    const navigation = useNavigation();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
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

        // Test Apple Sign-In availability on component mount
        const testAppleSignIn = async () => {
            try {
                console.log('🍎 === Apple Sign-In Diagnostic ===');

                // Check basic availability
                const isAvailable = await appleAuth.isSupported;
                console.log('🍎 1. Apple Sign-In supported:', isAvailable);

                if (isAvailable) {
                    // Check button support
                    const isSignUpSupported = await appleAuth.isSignUpButtonSupported;
                    console.log('🍎 2. Apple Sign-Up button supported:', isSignUpSupported);

                    // Check if user is already signed in
                    try {
                        const currentUser = await appleAuth.getCredentialStateForUser(null);
                        console.log('🍎 3. Current user credential state:', currentUser);
                    } catch (userError) {
                        console.log('🍎 3. No current user (expected):', userError.message);
                    }

                    // Check platform info
                    console.log('🍎 4. Platform:', Platform.OS);
                    console.log('🍎 5. Bundle ID (from error): com.gimmel');

                } else {
                    console.log('🍎 ❌ Apple Sign-In not supported on this device');
                }

                console.log('🍎 === End Diagnostic ===');
            } catch (error) {
                console.error('🍎 Error in Apple Sign-In diagnostic:', error);
            }
        };

        testAppleSignIn();
    }, []);
    const handleNavigateSignUp = () => {
        navigation.navigate('SignUp');
    };



    const handleResetPassword = async (email) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.ResetEmail(email);

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                navigation.navigate('ResetPasswordLink', { email: email });
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }

    };



    async function onGoogleButtonPress() {
        try {
            // Check if your device supports Google Play
            await GoogleSignin.hasPlayServices({
                showPlayServicesUpdateDialog: true,
            });


            const userInfo = await GoogleSignin.signIn();
            const { type, accessToken, data } = userInfo;
            // const { type, data, accessToken } = await GoogleSignin.signIn();



            const tokens = await GoogleSignin.getTokens();
            console.log('Access Token:', tokens.accessToken);
            handleGoogleLogin(tokens.accessToken)

            // if (type === 'success') {
            //     const { id, name, email, photo, familyName, givenName } = data.user;

            //     // Create a Google credential with the token
            //     const googleCredential = auth.GoogleAuthProvider.credential(data.idToken);


            //     return auth().signInWithCredential(googleCredential);
            // } else if (type === 'cancelled') {
            //     // When the user cancels the flow for any operation that requires user interaction.
            //     return; // do nothing
            // }
        } catch (error) {
            console.error('ERROR: ', error);
            return error;
        }
    }

    const onAppleButtonPress = async () => {
        try {
            console.log('🍎 Starting Apple Sign-In...');

            // Check if Apple Sign-In is available
            const isAvailable = await appleAuth.isSupported;
            console.log('🍎 Apple Sign-In supported:', isAvailable);

            if (!isAvailable) {
                AlertHelper.show('danger', 'Gimmel', 'Apple Sign-In is not supported on this device.');
                return;
            }

            // Get Apple Sign-In credentials
            const appleAuthRequestResponse = await appleAuth.performRequest({
                requestedOperation: appleAuth.Operation.LOGIN,
                requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
            });

            console.log('🍎 Apple Sign-In response received:', {
                hasIdentityToken: !!appleAuthRequestResponse.identityToken,
                hasAuthorizationCode: !!appleAuthRequestResponse.authorizationCode,
                hasFullName: !!appleAuthRequestResponse.fullName,
                hasEmail: !!appleAuthRequestResponse.email,
            });
            console.log('🍎 Apple Sign-In response received:', appleAuthRequestResponse);

            // Ensure Apple returned a user identityToken
            if (!appleAuthRequestResponse.identityToken) {
                throw new Error('Apple Sign-In failed - no identity token returned');
            }

            // Get Apple tokens
            let { identityToken, authorizationCode, fullName, email } = appleAuthRequestResponse;

            console.log('🍎 Calling backend with Apple tokens...', identityToken, 'authcode', authorizationCode);
            console.log('🍎 User info from Apple:', { fullName, email });

            // Save email in AsyncStorage if received
            if (email) {
                await AsyncStorage.setItem('signinEmail', email);
            } else {
                // If no email returned, get it from storage
                const storedEmail = await AsyncStorage.getItem('signinEmail');
                if (storedEmail) {
                    email = storedEmail;
                    console.log('📦 Using stored email from AsyncStorage:', storedEmail);
                } else {
                    console.warn('⚠️ No email available from Apple or storage');
                }
            }

            // Extract firstName and lastName from fullName
            let firstName = '';
            let lastName = '';

            if (fullName) {
                if (fullName.givenName) {
                    firstName = fullName.givenName;
                }
                if (fullName.familyName) {
                    lastName = fullName.familyName;
                }
            }

            console.log('🍎 Extracted user details:', { firstName, lastName, email });

            // Call your backend with Apple tokens and user info
            handleAppleLogin(identityToken, authorizationCode, firstName, lastName, email);

        } catch (error) {
            console.error('🍎 Apple Sign-In Error Details:', {
                code: error.code,
                message: error.message,
                name: error.name,
                stack: error.stack
            });

            switch (error.code) {
                case appleAuth.Error.CANCELED:
                    console.log('🍎 User canceled Apple Sign-In');
                    break;
                case appleAuth.Error.INVALID_RESPONSE:
                    AlertHelper.show('danger', 'Gimmel', 'Invalid response from Apple. Please try again.');
                    break;
                case appleAuth.Error.NOT_INTERACTIVE:
                    AlertHelper.show('danger', 'Gimmel', 'Apple Sign-In requires user interaction. Please try again.');
                    break;
                case appleAuth.Error.UNKNOWN:
                    AlertHelper.show('danger', 'Gimmel', 'Apple Sign-In failed. Please check your Apple ID settings and try again.');
                    break;
                case appleAuth.Error.FAILED:
                    AlertHelper.show('danger', 'Gimmel', 'Apple Sign-In failed. Please try again.');
                    break;
                default:
                    console.error('🍎 Apple Sign-In Error:', error);
                    AlertHelper.show('danger', 'Gimmel', `Apple Sign-In failed: ${error.message || 'Unknown error'}`);
                    break;
            }
        }
    };


    const handleAppleLogin = async (identityToken, authorizationCode, firstName, lastName, email) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.AppleLogin(identityToken, authorizationCode, firstName, lastName, email);

            if (result?.success) {
                LoaderHelper.loaderStatus(false);

                if (!result?.data?.isRegister) {
                    AlertHelper.show('success', 'Gimmel', result?.message);
                    AsyncStorage.setItem('token', result?.data?.token);
                    AsyncStorage.setItem('id', result?.data?._id)
                    const isInterestValue = result?.data?.isInterest === true ? '1' : '0';

                    AsyncStorage.setItem('interest', isInterestValue);
                    try { await trackLogin(result?.data?._id, { source: 'apple', email: result?.data?.email }); } catch { }

                    // Check tour status and navigate accordingly
                    try {
                        const tourShown = await AsyncStorage.getItem('app_tour_shown');
                        const isFirstInstall = await AsyncStorage.getItem('app_first_install');

                        console.log('🔍 Apple Login - Tour check:', { tourShown, isFirstInstall });

                        if (tourShown === 'true' && isFirstInstall !== 'true') {
                            // First time installation and tour should be shown
                            console.log('🎯 Apple Login - First installation, tour should be shown');

                            await AsyncStorage.setItem('app_first_install', 'true');
                            navigation.reset({
                                index: 0,
                                routes: [{ name: 'AppTour' }],
                            });
                        } else {
                            // Tour should not be shown - navigate to TabNavigation Home
                            console.log('✅ Apple Login - Tour should not be shown, navigating to TabNavigation Home');
                            navigation.reset({
                                index: 0,
                                routes: [
                                    {
                                        name: 'TabNavigation',
                                        state: { routes: [{ name: 'Home' }] }
                                    },
                                ],
                            });
                        }
                    } catch (tourError) {
                        console.error('❌ Error checking tour status in Apple Login:', tourError);
                        // Fallback to TabNavigation Home on error
                        navigation.reset({
                            index: 0,
                            routes: [
                                {
                                    name: 'TabNavigation',
                                    state: { routes: [{ name: 'Home' }] }
                                },
                            ],
                        });
                    }
                } else {
                    AlertHelper.show('success', 'Gimmel', result?.message);
                    AsyncStorage.setItem('token', result?.data?.token);
                    AsyncStorage.setItem('id', result?.data?._id)
                    const isInterestValue = result?.data?.isInterest ? '1' : '0';
                    AsyncStorage.setItem('interest', isInterestValue);
                    try { await trackSignup(result?.data?._id, { source: 'google' }); } catch { }
                    navigation.navigate('Welcome');
                }
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleLogIn = async data => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.LogIn(data?.signId, data?.password);
            console.log("result", result)
            if (result?.success) {

                AlertHelper.show('success', 'Gimmel', result?.message);
                AsyncStorage.setItem('token', result?.data?.token);
                AsyncStorage.setItem('id', result?.data?.id)
                const isInterestValue = result?.data?.isInterest === true ? '1' : '0';
                AsyncStorage.setItem('interest', isInterestValue);
                try { await trackLogin(result?.data?.id ?? result?.data?._id, { source: 'email', email: result?.data?.email }); } catch { }

                // Check tour status and navigate accordingly
                try {
                    const tourShown = await AsyncStorage.getItem('app_tour_shown');
                    const isFirstInstall = await AsyncStorage.getItem('app_first_install');

                    console.log('🔍 Login - Tour check:', { tourShown, isFirstInstall });

                    if (tourShown === 'true' && isFirstInstall !== 'true') {
                        // First time installation and tour should be shown
                        console.log('🎯 Login - First installation, tour should be shown');
                        await AsyncStorage.setItem('app_first_install', 'true');
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'AppTour' }],
                        });
                    } else {
                        // Tour should not be shown - navigate to TabNavigation Home
                        console.log('✅ Login - Tour should not be shown, navigating to TabNavigation Home');
                        navigation.reset({
                            index: 0,
                            routes: [
                                {
                                    name: 'TabNavigation',
                                    state: { routes: [{ name: 'Home' }] }
                                },
                            ],
                        });
                    }
                    LoaderHelper.loaderStatus(false);
                } catch (tourError) {
                    console.error('❌ Error checking tour status in Login:', tourError);
                    // Fallback to TabNavigation Home on error
                    navigation.reset({
                        index: 0,
                        routes: [
                            {
                                name: 'TabNavigation',
                                state: { routes: [{ name: 'Home' }] }
                            },
                        ],
                    });
                }
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleGoogleLogin = async (accessToken) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.GoogleLogin(accessToken);

            if (result?.success) {
                console.log(result?.data, "result of login")
                if (!result?.data?.isRegister) {

                    try { await trackLogin(result?.data?.id ?? result?.data?._id, { source: 'google', email: result?.data?.email }); } catch { }
                    AlertHelper.show('success', 'Gimmel', result?.message);
                    AsyncStorage.setItem('token', result?.data?.token);
                    AsyncStorage.setItem('id', result?.data?._id)
                    const isInterestValue = result?.data?.isInterest === true ? '1' : '0';
                    AsyncStorage.setItem('register', '1');
                    AsyncStorage.setItem('interest', isInterestValue);
                    AsyncStorage.setItem('login', 'google')
                    // Check tour status and navigate accordingly
                    try {
                        const tourShown = await AsyncStorage.getItem('app_tour_shown');
                        const isFirstInstall = await AsyncStorage.getItem('app_first_install');

                        console.log('🔍 Google Login - Tour check:', { tourShown, isFirstInstall });

                        if (tourShown === 'true' && isFirstInstall !== 'true') {
                            // First time installation and tour should be shown
                            console.log('🎯 Google Login - First installation, tour should be shown');

                            await AsyncStorage.setItem('app_first_install', 'true');
                            navigation.reset({
                                index: 0,
                                routes: [{ name: 'AppTour' }],
                            });
                        } else {
                            // Tour should not be shown - navigate to TabNavigation Home
                            console.log('✅ Google Login - Tour should not be shown, navigating to TabNavigation Home');
                            navigation.reset({
                                index: 0,
                                routes: [
                                    {
                                        name: 'TabNavigation',
                                        state: { routes: [{ name: 'Home' }] }
                                    },
                                ],
                            });
                        }
                    } catch (tourError) {
                        console.error('❌ Error checking tour status in Google Login:', tourError);
                        // Fallback to TabNavigation Home on error
                        navigation.reset({
                            index: 0,
                            routes: [
                                {
                                    name: 'TabNavigation',
                                    state: { routes: [{ name: 'Home' }] }
                                },
                            ],
                        });
                    }
                } else {
                    await GoogleSignin.signOut()
                    // await auth().signOut();
                    // setUser(null);
                    setLoading(false);
                    // AlertHelper.show('warning', 'Gimmel', 'Please sign up');
                    AlertHelper.show('success', 'Gimmel', result?.message);
                    AsyncStorage.setItem('token', result?.data?.token);
                    AsyncStorage.setItem('id', result?.data?._id)
                    AsyncStorage.setItem('login', 'google')
                    const isInterestValue = result?.data?.isInterest ? '1' : '0';
                    AsyncStorage.setItem('interest', isInterestValue);
                    try { await trackSignup(result?.data?._id, { source: 'google' }); } catch { }
                    navigation.navigate('Welcome');
                }
                LoaderHelper.loaderStatus(false);
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };



    return <LoginScreen
        handleNavigateSignUp={handleNavigateSignUp}
        handleLogIn={handleLogIn}
        handleResetPassword={handleResetPassword}
        handleGoogleLogin={handleGoogleLogin}
        onGoogleButtonPress={onGoogleButtonPress}
        onAppleButtonPress={onAppleButtonPress}
        loading={loading}
    />;
};

export default Login;
