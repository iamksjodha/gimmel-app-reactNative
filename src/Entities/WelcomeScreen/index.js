import React from 'react'
import { ScrollView, Text, View } from 'native-base';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

import styles from './style'
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import WelcomeImg from "../../Assets/Images/WelcomeImg.svg"
import { Platform } from 'react-native';
const WelcomeScreen = ({ handleNavigateOnBording }) => {
    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={{
                    paddingBottom: 30, justifyContent: "space-between", flex: 1
                }}>
                    <View style={styles.imageCon}>
                        <WelcomeImg />
                    </View>
                    <View style={styles.textCon}>
                        <Text style={styles.welcomeText}>Welcome to Gimmel!</Text>
                        <Text style={styles.successText}>You 've successfully Signed up for Gimmel!</Text>
                        <Text style={styles.successText}>We’re thrilled to have you on board. 🎉</Text>
                    </View>
                    <View style={styles.buttonCon}>
                        <CustomButton
                            ButtonText={'Okay'}
                            backgroundColor={colors.Orange}
                            borderColor={colors.Orange}
                            marginBottom={Platform.OS === "android" && "1%"}
                            onPress={() => handleNavigateOnBording()}
                        />
                    </View>
                </ScrollView>
            </SafeAreaView>
        </>
    )
}

export default WelcomeScreen