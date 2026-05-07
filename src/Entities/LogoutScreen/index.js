import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'native-base';
import { SafeAreaView } from 'react-native-safe-area-context';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import LogoutImg from '../../Assets/Images/LogoutImg.svg';
import { Platform, TouchableOpacity, StatusBar } from 'react-native';
import { matrixTransform } from 'react-native-svg/lib/typescript/elements/Shape';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { SearchListContext } from '../../Context/SearchListContext';
import { trackLogout } from '../../utils/mixpanelHelper';

const LogoutScreen = ({ handlelogout, handleNavigateProfile, register, data }) => {
  const navigation = useNavigation();
  const [loginMethod, setLoginMethod] = useState("");
  useEffect(() => {
    getRegisterFromStorage();
  }, []);
  const getRegisterFromStorage = async () => {
    const loginMethod = await AsyncStorage.getItem('login');
    setLoginMethod(loginMethod);
  };

  const [searchListState, updateSearchListState] = useContext(SearchListContext)
  return (
    <>
      {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={{
          paddingBottom: 30, justifyContent: 'space-between', flex: 1,
        }}>
          <View style={styles.imageCon}>
            <LogoutImg />
          </View>
          <TouchableOpacity onPress={handleNavigateProfile}>
            <View style={styles.textCon}>
              <Text style={styles.welcomeText}>Are you sure you want to log out?</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.buttonCon}>
            <CustomButton
              ButtonText={'Yes, I want to log out'}
              backgroundColor={colors.Orange}
              borderColor={colors.Orange}
              color={colors.White}
              marginBottom={"3%"}
              onPress={async () => {
                try {
                  // Track logout (will be skipped on Android)
                  await trackLogout();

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

                  if (loginMethod === "google") {
                    try {
                      await GoogleSignin.signOut();
                      await clearAndRedirect();
                    } catch (err) {
                      console.error("Google Signout error:", err);
                      await clearAndRedirect(); // still clear data if signout fails
                    }
                  } else {
                    await clearAndRedirect();
                  }
                } catch (error) {
                  console.error("Logout error:", error);
                  // Even if tracking fails, still try to logout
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
                    console.error("Fallback logout error:", err);
                  }
                }
              }}
            />
            <CustomButton
              ButtonText={'No, I want to stay logged in'}
              backgroundColor={colors.LightOrange}
              borderColor={colors.Orange}
              color={colors.Orange}
              marginBottom={Platform.OS === 'android' && '1%'}
              onPress={() => { navigation.navigate('TabNavigation'); }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default LogoutScreen;
