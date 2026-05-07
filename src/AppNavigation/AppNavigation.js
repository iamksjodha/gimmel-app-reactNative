import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Clarity from '@microsoft/react-native-clarity';



import { attachNavigationTracking } from '../utils/mixpanelHelper';

import Splash from '../UseCases/Splash';
import Login from '../UseCases/Login/Index';
import SignUp from '../UseCases/SignUp';
import Welcome from '../UseCases/Welcome';
import OnBoarding from '../UseCases/OnBoarding';
import OnBoardingSuccess from '../UseCases/OnBoardingSuccess';
import TabNavigation from './TabNavigation';
import Search from '../UseCases/Search';
import LoaderHelper from '../CustomComponent/Loader/LoaderHelper';
import Loader from '../CustomComponent/Loader';
import Watch from '../UseCases/Watch';
import SaveVideo from '../UseCases/SaveVideo';
import WatchHistory from '../UseCases/WatchHist';
import ForgotPassword from '../services/ForgotPassword';
import ResetPasswordLink from '../UseCases/ResetPasswordLink';
import ForgotEmail from '../UseCases/ForgotEmail';
import EducationSelect from '../UseCases/EducationSelect';
import LearningOnboarding from '../UseCases/LearningOnboarding';
import LogoutScreen from '../Entities/LogoutScreen';
import LibraryVideo from '../UseCases/LibraryVideo';
import CreateRequest from '../UseCases/CreateRequest';
import RequestSuccesScreen from '../Entities/RequestSuccesScreen';
import RequestMaterial from '../UseCases/RequestMaterial';
import RequestAnswer from '../UseCases/RequestAnswer';
import Categories from '../UseCases/Categories';
import SubFolderSaveVideoScreen from '../Entities/SubfolderSaveVIdeoScreen';
import SubFolderSaveVideo from '../UseCases/SubFolderSaveVideo';
import RequestAccept from '../UseCases/RequestAccept';
import RequestSucces from '../UseCases/RequestSucces';
import Logout from '../UseCases/Logout';
import SaveLibrary from '../UseCases/SaveLibrary';
import OtpComponent from '../UseCases/OtpComponent';
import DeleteAccount from '../UseCases/DeleteAccount/Index';
import CustomLoaderScreen from '../Entities/CustomLoaderScreen';
import SearchHistory from '../UseCases/SearchHistory';
import WebViewScreen from '../Entities/WebViewScreen';
import TourOverlay from '../CustomComponent/AppTour/TourOverlay';
import AppTourScreen from '../CustomComponent/AppTour';
import AccountDetails from '../UseCases/AccountDetails';
import EditProfile from '../UseCases/EditProfile';
// import AccountScreen from '../Entities/AccountScreen';

const Stack = createNativeStackNavigator();

const AppNavigation = () => {
  const routeNameRef = React.useRef();
  const navigationRef = React.useRef();
  const mpNav = attachNavigationTracking(navigationRef);

  // Clarity is already initialized in App.tsx - no need to initialize here
  useEffect(() => {
    // Check if Clarity is available and log session status
    try {
      console.log('🔍 [Clarity] Checking session status...');
      Clarity.isPaused().then((paused) => {
        if (paused) {
          console.log('⚠️ [Clarity] Session is paused, attempting to resume...');
          Clarity.resume();
          console.log('✅ [Clarity] Session resumed successfully');
        } else {
          console.log('✅ [Clarity] Session is active and recording');
        }
      }).catch(error => {
        console.error('❌ [Clarity] Error checking session status:', error);
      });
    } catch (error) {
      console.error('❌ [Clarity] Error in session status check:', error);
    }
  }, []);



  return (
    <>
      <NavigationContainer
        ref={navigationRef}
        onReady={() => {
          mpNav.onReady();
          const initialRouteName = navigationRef.current.getCurrentRoute().name;
          routeNameRef.current = initialRouteName;
          try {
            Clarity.setCurrentScreenName(initialRouteName);
            console.log('✅ [Clarity] Initial screen set:', initialRouteName);
          } catch (error) {
            console.error('❌ [Clarity] Failed to set initial screen:', error);
          }
        }}
        onStateChange={async () => {
          mpNav.onStateChange();
          const previousRouteName = routeNameRef.current;
          const currentRouteName = navigationRef.current.getCurrentRoute().name;

          if (previousRouteName !== currentRouteName) {
            // Only use Firebase Analytics on iOS


            try {
              Clarity.setCurrentScreenName(currentRouteName);
              console.log('✅ [Clarity] Screen changed to:', currentRouteName);
            } catch (error) {
              console.error('❌ [Clarity] Failed to set screen name:', error);
            }
          }

          routeNameRef.current = currentRouteName;
        }}

      >

        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false }} >
          <Stack.Screen name="TabNavigation" component={TabNavigation} />
          <Stack.Screen name="Splash" component={Splash} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Loader" component={CustomLoaderScreen} />
          <Stack.Screen name="DeleteAccount" component={DeleteAccount} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="OnBoarding" component={OnBoarding} />
          <Stack.Screen name="OnBoardingSuccess" component={OnBoardingSuccess} />
          <Stack.Screen name="Watch" component={Watch} />
          <Stack.Screen name="SaveVideo" component={SaveVideo} />
          <Stack.Screen name="SaveLibrary" component={SaveLibrary} />
          <Stack.Screen name="WatchHistory" component={WatchHistory} />
          <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
          <Stack.Screen name="ResetPasswordLink" component={ResetPasswordLink} />
          <Stack.Screen name="ForgotEmail" component={ForgotEmail} />
          <Stack.Screen name="EducationSelect" component={EducationSelect} />
          <Stack.Screen name="LearningOnboarding" component={LearningOnboarding} />
          <Stack.Screen name="Logout" component={Logout} />
          <Stack.Screen name="LibraryVideo" component={LibraryVideo} />
          <Stack.Screen name="CreateRequest" component={CreateRequest} />
          <Stack.Screen name="RequestSucces" component={RequestSucces} />
          <Stack.Screen name="RequestMaterial" component={RequestMaterial} />
          <Stack.Screen name="RequestAnswer" component={RequestAnswer} />
          <Stack.Screen name="Categories" component={Categories} />
          <Stack.Screen name="SubFolderSaveVideo" component={SubFolderSaveVideo} />
          <Stack.Screen name="RequestAccept" component={RequestAccept} />
          <Stack.Screen name="Otp" component={OtpComponent} />
          <Stack.Screen name="WebView" component={WebViewScreen} />
          <Stack.Screen name="AppTour" component={AppTourScreen} />
          <Stack.Screen name="AccountDetails" component={AccountDetails} />
          <Stack.Screen name="EditProfile" component={EditProfile} />
          <Stack.Screen name="Tour" component={TourOverlay} />
        </Stack.Navigator>
      </NavigationContainer>

      <Loader ref={ref => LoaderHelper.setLoader(ref)} />
      {/* <TourOverlay /> */}
    </>
  );
};

export default AppNavigation;
