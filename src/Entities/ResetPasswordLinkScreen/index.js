import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import LinkImg from '../../Assets/Images/linkImg.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import colors from '../../CommonStyleSheet/Color';
import { StatusBar } from 'react-native';

const ResetPasswordLinkScreen = ({ handleNavigateFogotPassword }) => {
    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <View style={styles.mainCon}>

                <View style={styles.imgCon}>
                    <LinkImg />
                </View>
                <View>
                    <View style={styles.textCon}>
                        <Text style={styles.headerText}>We sent a otp to your email address!</Text>

                        <Text style={styles.secondText}>
                            Tap Okay to proceed
                            {/* Click on the link in the email we sent to your address to set up a new password to your account. */}
                        </Text>
                    </View>

                    <View style={styles.buttonCon}>
                        <CustomButton
                            ButtonText="Okay"
                            backgroundColor={colors.Orange}
                            borderColor={colors.Orange}
                            onPress={handleNavigateFogotPassword} />
                    </View>
                </View>
            </View></>
    );
};

export default ResetPasswordLinkScreen;
