import React, { useEffect } from 'react';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { Platform } from 'react-native';

import SignUpScreen from '../../Entities/SignUpScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import appleAuth, {
  AppleButton,
} from '@invertase/react-native-apple-authentication';
// import auth from '@react-native-firebase/auth';
import { trackSignup, trackLogin } from '../../utils/mixpanelHelper';

const SignUp = () => {
  const navigation = useNavigation();

  const handleNavigateWelcome = () => {
    navigation.navigate('Welcome');
  };

  const handleNavigateGoBack = () => {
    navigation.goBack();
  };

  const handleSignUp = async data => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SignUp(data);
      console.log(result, "result")
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AsyncStorage.setItem('token', result?.data?.token);
        AsyncStorage.setItem('id', result?.data?.id)
        const isInterestValue = result?.data?.isInterest === true ? '1' : '0';
        AsyncStorage.setItem('interest', isInterestValue);
        try { await trackSignup(result?.data?.id ?? result?.data?._id, { source: 'email' }); } catch { }
        navigation.navigate('Welcome');
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const onAppleButtonPress = async () => {
    try {
      console.log('🍎 Starting Apple Sign-In (SignUp)...');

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

      // Ensure Apple returned a user identityToken
      if (!appleAuthRequestResponse.identityToken) {
        throw new Error('Apple Sign-In failed - no identify token returned');
      }

      // Get Apple tokens
      const { identityToken, authorizationCode, fullName, email } = appleAuthRequestResponse;

      console.log('🍎 Calling backend with Apple tokens...');
      console.log('🍎 User info from Apple:', { fullName, email });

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

      // Handle specific Apple Sign-In error codes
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
        if (result?.data?.isRegister) {
          AsyncStorage.setItem('token', result?.data?.token);
          const isInterestValue = result?.data?.isInterest ? '1' : '0';

          AsyncStorage.setItem('id', result?.data?._id)
          AsyncStorage.setItem('interest', isInterestValue);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'Welcome' }],
            })
          );
        } else {
          AsyncStorage.setItem('token', result?.data?.token);

          AsyncStorage.setItem('id', result?.data?._id)
          const isInterestValue = result?.data?.isInterest ? '1' : '0';
          AsyncStorage.setItem('interest', isInterestValue);

          // Check tour status and navigate accordingly
          try {
            const tourShown = await AsyncStorage.getItem('app_tour_shown');
            const isFirstInstall = await AsyncStorage.getItem('app_first_install');

            console.log('🔍 SignUp Apple Login - Tour check:', { tourShown, isFirstInstall });

            if (tourShown === 'true' && isFirstInstall !== 'true') {
              // First time installation and tour should be shown
              console.log('🎯 SignUp Apple Login - First installation, tour should be shown');

              await AsyncStorage.setItem('app_first_install', 'true');
              navigation.reset({
                index: 0,
                routes: [{ name: 'AppTour' }],
              });

            } else {
              // Tour should not be shown - navigate to TabNavigation Home
              console.log('✅ SignUp Apple Login - Tour should not be shown, navigating to TabNavigation Home');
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
            console.error('❌ Error checking tour status in SignUp Apple Login:', tourError);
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
      console.log(result, "result")
      if (result?.success) {

        if (result?.data?.isRegister) {
          AsyncStorage.setItem('token', result?.data?.token);
          const isInterestValue = result?.data?.isInterest ? '1' : '0';
          AsyncStorage.setItem('register', '1');
          AsyncStorage.setItem('login', 'google')
          AsyncStorage.setItem('id', result?.data?._id)
          AsyncStorage.setItem('interest', isInterestValue);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Welcome' }],
          });
        } else {
          AsyncStorage.setItem('token', result?.data?.token);

          AsyncStorage.setItem('id', result?.data?._id)
          AsyncStorage.setItem('login', 'google')
          const isInterestValue = result?.data?.isInterest ? '1' : '0';
          AsyncStorage.setItem('interest', isInterestValue);

          // Check tour status and navigate accordingly
          try {
            const tourShown = await AsyncStorage.getItem('app_tour_shown');
            const isFirstInstall = await AsyncStorage.getItem('app_first_install');

            console.log('🔍 SignUp Google Login - Tour check:', { tourShown, isFirstInstall });

            if (tourShown === 'true' && isFirstInstall !== 'true') {
              // First time installation and tour should be shown
              console.log('🎯 SignUp Google Login - First installation, tour should be shown');

              await AsyncStorage.setItem('app_first_install', 'true');
              navigation.reset({
                index: 0,
                routes: [{ name: 'AppTour' }],
              });

            } else {
              // Tour should not be shown - navigate to TabNavigation Home
              console.log('✅ SignUp Google Login - Tour should not be shown, navigating to TabNavigation Home');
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
            console.error('❌ Error checking tour status in SignUp Google Login:', tourError);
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
          // AlertHelper.show('warning', 'Gimmel', 'Already registered, please logIn');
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
  return <SignUpScreen
    handleNavigateWelcome={handleNavigateWelcome}
    handleSignUp={handleSignUp}
    handleNavigateGoBack={handleNavigateGoBack}
    handleGoogleLogin={handleGoogleLogin}
    onAppleButtonPress={onAppleButtonPress}
  />;
};

export default SignUp;
