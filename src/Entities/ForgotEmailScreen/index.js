import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { Input, Stack, Text, View } from 'native-base';
import { TouchableOpacity, ActivityIndicator, SafeAreaView, Platform, StatusBar } from 'react-native';
import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import { useForm } from '../../hooks/useForm';
import { forgotEmail } from '../../Constants/dummyData';
import { ForgotEmail } from '../../helper/Validation';
import CustomToast from '../../utils/CustomToast';

const ForgotEmailScreen = ({ handleNavigateBack, handleNavigateEmailLink }) => {

    const handleSend = data => {
        const loginData = {
            signId: data?.email?.value.toLowerCase(),
            password: data?.password.value,
        };
        if (!data?.email?.value) {
            return;
        }

        loginData;
    };

    const { state, disable, handleChange, handleSubmit, handleFocus } = useForm(
        forgotEmail,
        ForgotEmail,
        handleSend,
    );

    const { email } = state;
    return (
        <>
            <StatusBar backgroundColor={'transparent'} barStyle="dark-content" translucent={true} />
            <SafeAreaView style={styles.keyboardAVoiding}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleNavigateBack}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={styles.headerText}>Email</Text>
                </View>
                <KeyboardAvoidingScrollView >
                    <View style={styles.container}>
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
                                    name="email"
                                    onFocus={() => handleFocus('email', true)}
                                    onBlur={() => handleFocus('email', false)}
                                    onChangeText={text =>
                                        handleChange('email', text, null, 'email')
                                    }
                                />
                                {email.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{email.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            <View style={styles.buttonContainer}>
                                <CustomButton
                                    ButtonText="Process"
                                    backgroundColor={disable ? colors.LightGray : colors.Orange}
                                    borderColor={disable ? colors.LightGray : colors.Orange}
                                    onPress={handleNavigateEmailLink}
                                    disabled={disable}
                                />
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingScrollView>
            </SafeAreaView>
        </>
    )
}


export default ForgotEmailScreen