import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { Input, Stack, Text, View } from 'native-base';
import { TouchableOpacity, SafeAreaView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { OtpInput } from "react-native-otp-entry";
import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const OtpScreen = ({ otp, setOtp, handleVerify, handleNaviagteBack, resendOtp }) => {
    const [error, setError] = useState('');

    const [timeLeft, setTimeLeft] = useState(120);
    const [disable, setBtnDisable] = useState(true);
    useEffect(() => {
        if (timeLeft === 0) {
            return;
        }
        const intervalId = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);
        return () => {
            clearInterval(intervalId);
        };
    }, [timeLeft]);
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const handleOtp = otp => {
        const pattern = /^\d{6}$/;
        if (!pattern.test(otp)) {
            setError('Please enter a valid 6-digit OTP code!');
            setBtnDisable(true);
        } else {

            setBtnDisable(false);
            setError('');
            setOtp(otp);
        }
    };
    const handleResendOtp = () => {
        resendOtp();
        setTimeLeft(120);
    };
    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleNaviagteBack}>
                    <BackIcon />
                </TouchableOpacity>
                <Text style={styles.headerText}>Verify Otp</Text>
            </View>
            <SafeAreaView style={[styles.keyboardAVoiding,]}>

                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} accessible={false}>
                    <>
                        <View style={{ flex: 1 / 2 }}>
                            <View style={styles.otpInputContainer}>
                                <OtpInput
                                    numberOfDigits={6}
                                    focusColor={colors.Orange}
                                    onTextChange={(otp) => handleOtp(otp)}
                                    inputStyles={styles.otpInput}
                                    aria-valuemin={0}
                                    clearTextOnFocuss
                                    onFilled={() => Keyboard.dismiss()}
                                    type="numeric"
                                    theme={{
                                        pinCodeContainerStyle: styles.otpInput,
                                        pinCodeTextStyle: { fontSize: 20, color: colors.Primary },
                                        placeholderTextStyle: { color: "#C2C2C2", fontSize: 20 }
                                    }}
                                    selectTextOnFocus={false}
                                    placeholder="0"

                                />

                            </View>
                            {error ? (
                                <View
                                    style={{
                                        justifyContent: 'center',
                                        width: '100%',
                                        alignItems: 'center',
                                        marginTop: '3%',
                                    }}>
                                    <Text
                                        style={{
                                            color: colors.Red,
                                            fontFamily: 'Manrope-Regular',
                                            fontSize: 12,
                                        }}>
                                        {error}
                                    </Text>
                                </View>
                            ) : (
                                <View
                                    style={{
                                        // marginLeft: widthPercentageToDP(12),
                                        marginVertical: '-10%',
                                        marginBottom: '12%',
                                        alignItems: 'center',
                                    }}>
                                    <Text style={{ color: colors.Red, fontFamily: 'Manrope-Regular' }}>
                                        {' '}
                                    </Text>
                                </View>
                            )}
                        </View>
                        <View style={styles.marginleft}>
                            {timeLeft === 0 ? (
                                <View style={styles.textContainer}>
                                    <TouchableOpacity onPress={() => handleResendOtp()} style={{ alignItems: 'center' }}>
                                        <Text style={{ color: colors.Primary, fontSize: 16, fontFamily: "Manrope-Medium", fontWeight: "500" }}> Resend Code</Text>
                                        <Text style={{ color: colors.Orange, fontSize: 12, fontFamily: "Manrope-Medium", fontWeight: "500" }}>
                                            {`(If not received within 2 minutes)`}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <View style={styles.textContainer}>
                                    <Text style={{ color: colors.Primary, fontSize: 16, fontFamily: "Manrope-Medium", fontWeight: "500" }}>
                                        Time Left:
                                        <Text style={styles.bold2}>
                                            {' '}
                                            0{minutes} : {('0' + seconds).slice(-2)}
                                        </Text>
                                    </Text>
                                </View>
                            )}
                        </View>
                    </>
                </TouchableWithoutFeedback>
                <View style={styles.buttonContainer}>
                    <CustomButton
                        ButtonText="New Password"
                        backgroundColor={disable ? colors.LightGray : colors.Orange}
                        borderColor={disable ? colors.LightGray : colors.Orange}
                        onPress={handleVerify}
                        disabled={disable}
                    />
                </View>



            </SafeAreaView>
        </>
    )
}

export default OtpScreen