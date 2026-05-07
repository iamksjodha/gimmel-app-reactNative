import React, { useEffect } from 'react';
import { NativeBaseProvider } from 'native-base';
import AppNavigation from './src/AppNavigation/AppNavigation';
import FlashMessage from 'react-native-flash-message';
import { AlertHelper } from './src/utils/AlertHelper';
import { SearchListProvider } from './src/Context/SearchListContext';
import { ProfileInfoProvider } from './src/Context/ProfileContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar, Platform, Text, View, TextInput } from 'react-native';
import * as Clarity from '@microsoft/react-native-clarity';
import { getBundleId } from 'react-native-device-info';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabBarVisibilityProvider } from './src/Context/TabbarVisiblityContext';
import { AppTourProvider } from './src/Context/AppTourContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { disableFontScaling } from './src/utils/fontScaling';
import { initialize as initializeAnalytics, trackScreenView } from './src/utils/analyticsHelper';
import { firebaseManager } from './src/config/firebaseConfig';
import { testGA4Events, enableDebugMode } from './src/utils/analyticsTest';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AppWithInsets />
    </SafeAreaProvider>
  );
}

function AppWithInsets() {
  // Use your actual project ID here
  const clarityProjectId = 'sbka5da4dn';
  const [clarityError, setClarityError] = React.useState<string | null>(null);
  const insets = useSafeAreaInsets();

  // Disable font scaling for the entire app
  useEffect(() => {
    disableFontScaling();
  }, []);

  useEffect(() => {
    // Initialize Firebase and GA4 Analytics
    const initializeFirebaseAndAnalytics = async () => {
      try {
        console.log('🔍 [App] Initializing Firebase + Analytics...');
        await firebaseManager.initialize();
        console.log('✅ [App] Firebase initialized successfully');

        // Then initialize analytics
        await initializeAnalytics();
        console.log('✅ [App] Analytics initialized successfully');

        // Test analytics tracking for production
        try {
          // Test Firebase connection
          const connectionTest = await firebaseManager.testConnection();
          if (connectionTest) {
            console.log('✅ [App] Firebase connection test successful');
          }

          // Enable debug mode first
          await enableDebugMode();

          // Run comprehensive GA4 tests
          const testResult = await testGA4Events();
          if (testResult) {
            console.log('✅ [App] All GA4 test events sent successfully');
          }

          // Send production analytics event
          await firebaseManager.getAnalytics().logEvent('app_launched', {
            platform: Platform.OS,
            timestamp: new Date().toISOString(),
            environment: __DEV__ ? 'development' : 'production',
            version: '1.0.0',
          });
          console.log('✅ [App] Production analytics event sent successfully');

          // Test screen view tracking
          await trackScreenView('App_Root');
          console.log('✅ [App] Production screen view tracking successful');
        } catch (testError) {
          console.warn('⚠️ [App] Production analytics test failed:', testError);
        }

      } catch (error) {
        console.error('❌ [App] Failed to initialize Firebase/Analytics:', error);
      }
    };

    initializeFirebaseAndAnalytics();

    (async () => {
      // Initialize tour flag only on first app installation
      try {
        const tourShown = await AsyncStorage.getItem('app_tour_shown');
        const isFirstInstall = await AsyncStorage.getItem('app_first_install');
        console.log(isFirstInstall, "isFirstInstall")
        if (isFirstInstall === null) {
          await AsyncStorage.setItem('app_tour_shown', 'true');
          console.log('🎯 App initialization - First app installation, tour flag set to true');
        } else {
          console.log('🎯 App initialization - Not first installation, tour flag:', tourShown);
        }
      } catch (error) {
        console.error('❌ Error initializing tour flag:', error);
      }

      let bundleId = 'unknown';
      try {
        bundleId = getBundleId();
      } catch (e) { }
      try {
        if (!Clarity || !Clarity.initialize) {
          setClarityError('Clarity SDK not available.');
          return;
        }
        console.log('🔍 [Clarity] Initializing with project ID:', clarityProjectId);
        Clarity.initialize(clarityProjectId, {
          logLevel: Clarity.LogLevel.Verbose,
        });
        console.log('✅ [Clarity] Initialization completed');
        console.log('🔗 [Clarity] Project URL: https://clarity.microsoft.com/projects/' + clarityProjectId);
      } catch (e) {
        setClarityError('Clarity initialization error: ' + e);
        return;
      }
      try {
        Clarity.setOnSessionStartedCallback((sessionId: any) => {
          console.log('🎉 [Clarity] Session started with ID:', sessionId);
          console.log('🌐 [Clarity] Dashboard URL: https://clarity.microsoft.com/projects/' + clarityProjectId);
          try {
            Clarity.setCustomUserId('user-1234');
            Clarity.setCustomSessionId(`manual-${Date.now()}`);
            Clarity.setCustomTag('env', 'dev');
            Clarity.setCurrentScreenName('Home');
            Clarity.sendCustomEvent('AppInitialized');
            console.log('✅ [Clarity] Session callback executed successfully');
            console.log('📱 [Clarity] Session is now recording - navigate through your app');
          } catch (e) {
            console.error('❌ [Clarity] Session callback error:', e);
            setClarityError('Clarity session callback error: ' + e);
          }
        });
      } catch (e) {
        setClarityError('Clarity setOnSessionStartedCallback error: ' + e);
      }
      try {
        Clarity.isPaused().then((paused: boolean) => {
          console.log('🔍 [Clarity] Session paused status:', paused);
          if (paused) {
            console.log('⚠️ [Clarity] Session was paused, resuming...');
            Clarity.resume();
            console.log('✅ [Clarity] Session resumed');
          } else {
            console.log('✅ [Clarity] Session is active');
          }
        }).catch(e => {
          console.error('❌ [Clarity] isPaused error:', e);
          setClarityError('Clarity isPaused error: ' + e);
        });
      } catch (e) {
        setClarityError('Clarity isPaused outer error: ' + e);
      }
    })();
  }, []);

  return (
    <>
      {clarityError && (
        <View style={{ backgroundColor: 'red', padding: 8 }}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Clarity Error: {clarityError}</Text>
        </View>
      )}
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <GestureHandlerRootView>
        <NativeBaseProvider>
          <ProfileInfoProvider>
            <SearchListProvider>
              <TabBarVisibilityProvider>
                <AppTourProvider>
                  <AppNavigation />
                </AppTourProvider>
              </TabBarVisibilityProvider>
            </SearchListProvider>
          </ProfileInfoProvider>
        </NativeBaseProvider>
      </GestureHandlerRootView>
      <FlashMessage statusBarHeight={insets.top} ref={ref => AlertHelper.setDropDown(ref)} duration={3000} position="top" />
    </>
  );
}

export default App;
