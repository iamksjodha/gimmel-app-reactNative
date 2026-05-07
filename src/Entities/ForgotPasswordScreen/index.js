import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { Input, Stack, Text, View } from 'native-base';
import { TouchableOpacity, ActivityIndicator, SafeAreaView, Platform, StatusBar } from 'react-native';
import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import AppLogo from '../../Assets/Images/Gimmel.svg';
import GoggleIcon from '../../Assets/Images/google.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import { useForm } from '../../hooks/useForm';
import { forgotPasswordData } from '../../Constants/dummyData';
import { resetPassword } from '../../helper/Validation';
import CustomToast from '../../utils/CustomToast';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const ForgotPasswordScreen = ({ handleNavigateBack, handleReset }) => {

    const handleSend = data => {
        const forgotPasswordData = {
            newPassword: data?.newPassword?.value,
            RepeatNewPassword: data?.RepeatNewPassword.value,
        };
        if (
            data.newPassword.value !== data?.RepeatNewPassword?.value
        ) {
            CustomToast.show('New Password And Repeat New Password should be same');
            return;
        } else if (data.newPassword.value !== data?.RepeatNewPassword?.value) {
            CustomToast.show('New Password And Repeat New Password should be same');
            return;
        }
        handleReset(forgotPasswordData);
    };

    const { state, disable, handleChange, handleSubmit, handleFocus } = useForm(
        forgotPasswordData,
        resetPassword,
        handleSend
    );

    const { newPassword, RepeatNewPassword } = state;
    const insets = useSafeAreaInsets()
    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <SafeAreaView style={[styles.keyboardAVoiding, { paddingTop: insets.top }]} >
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleNavigateBack}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={styles.headerText}>Reset Password</Text>
                </View>
                <KeyboardAvoidingScrollView containerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}  >
                    <View style={{ flex: 1, justifyContent: 'space-between' }}>
                        <View style={styles.container}>
                            <Stack w="100%" maxW="100%" mx="auto">
                                <Text style={styles.lable}>New Password</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    py={Platform.OS === "ios" ? 3.5 : 2}
                                    focusOutlineColor={colors.Primary}
                                    value={newPassword.value}
                                    name="newPassword"
                                    style={styles.input}
                                    onFocus={() => handleFocus('newPassword', true)}
                                    onBlur={() => handleFocus('newPassword', false)}
                                    onChangeText={text =>
                                        handleChange('newPassword', text, null, 'New Password')
                                    }
                                />
                                {newPassword.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{newPassword.error}</Text>
                                    </View>
                                )}
                            </Stack>

                            <Stack w="100%" maxW="100%" mx="auto" style={styles.stackStyle}>
                                <Text style={styles.lable}>Repeat New Password</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.Primary}
                                    py={Platform.OS === "ios" ? 3.5 : 2}
                                    focusOutlineColor={colors.Primary}
                                    style={styles.input}
                                    name="RepeatNewPassword"
                                    keyboardType="default"
                                    onFocus={() => handleFocus('RepeatNewPassword', true)}
                                    onBlur={() => handleFocus('RepeatNewPassword', false)}
                                    onChangeText={text =>
                                        handleChange('RepeatNewPassword', text, null, 'Repeat New Password')
                                    }
                                />
                                {RepeatNewPassword.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{RepeatNewPassword.error}</Text>
                                    </View>
                                )}
                            </Stack>

                        </View>

                    </View>
                </KeyboardAvoidingScrollView>
                <View style={styles.buttonContainer}>
                    <CustomButton
                        ButtonText="New Password"
                        backgroundColor={disable ? colors.LightGray : colors.Orange}
                        borderColor={disable ? colors.LightGray : colors.Orange}
                        onPress={handleSubmit}
                        disabled={disable}
                    />
                </View>



            </SafeAreaView>
        </>
    )
}

export default ForgotPasswordScreen