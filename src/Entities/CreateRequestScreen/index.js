import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import styles from './style';
import { Stack, Input, Box, TextArea } from 'native-base';
import { Platform } from 'react-native';

import colors from '../../CommonStyleSheet/Color';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const CreateRequestScreen = ({ handleNavigateBack, data, handleNavigateSucces, handleCreateRequest, handleNavigateSearchResult }) => {
    const [yourRequest, setYourRequest] = useState('')
    const [discription, setDiscription] = useState('')
    const [avoided, setavoided] = useState('')
    const [details, setDetails] = useState('')
    const maxWords = 60;
    const insets = useSafeAreaInsets();
    const handleTextChange = (value) => {
        // Split text into words and check the length
        const words = value.trim().split(/\s+/);
        if (words.length <= maxWords) {
            setDiscription(value);
        }
    };

    const handleTextAvoid = (value) => {
        // Split text into words and check the length
        const words = value.trim().split(/\s+/);
        if (words.length <= maxWords) {
            setavoided(value);
        }
    };

    const handleTextDetails = (value) => {
        // Split text into words and check the length
        const words = value.trim().split(/\s+/);
        if (words.length <= maxWords) {
            setDetails(value);
        }
    };

    const wordCount = discription.trim() === '' ? 0 : discription.trim().split(/\s+/).length;
    const wordCountAvoid = avoided.trim() === '' ? 0 : avoided.trim().split(/\s+/).length;
    const wordCountDetails = details.trim() === '' ? 0 : details.trim().split(/\s+/).length;
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.White }} edges={["top", "bottom"]}>
            <KeyboardAwareScrollView
                enableOnAndroid={true}
                extraScrollHeight={100}
                contentContainerStyle={{
                    flexGrow: 1,
                    justifyContent: 'space-between',
                    backgroundColor: colors.White,
                }}>
                <View style={[styles.safeArea, { zIndex: 9000, flexGrow: 1, }]}>
                    <View style={[styles.container, { zIndex: 8000, }]}>
                        <View style={styles.header}>
                            <TouchableOpacity onPress={handleNavigateBack}>
                                <BackIcon style={styles.arrowIcon} />
                            </TouchableOpacity>
                            <View>
                                <Text style={styles.headerText}>{data?.id ? "Request overview" : "What do you need"}</Text>

                            </View>
                        </View>
                        <View style={{ flexGrow: 1, justifyContent: 'space-between' }}>

                            <View >
                                <View style={[styles.line, { zIndex: 7000 }]} />
                                <View style={styles.requestCon}>
                                    <Stack w="100%" maxW="100%" mb={5}>
                                        <Text style={styles.lable}>
                                            Title of your request <Text style={{ color: 'red' }}>*</Text>
                                        </Text>
                                        <Input
                                            borderRadius={8}
                                            backgroundColor={colors.White}
                                            borderColor={colors.Primary}
                                            py={Platform.OS === "ios" ? 3.5 : 2}
                                            focusOutlineColor={colors.Primary}
                                            name="yourRequest"
                                            value={yourRequest || data?.title}
                                            style={styles.inputText}
                                            onChangeText={(value) => setYourRequest(value)}
                                        />
                                    </Stack>
                                    <View style={styles.inputCon}>
                                        <View style={styles.modalFlex}>
                                            <Text style={styles.lable}>
                                                Material description <Text style={{ color: 'red' }}>*</Text>
                                            </Text>
                                        </View>

                                        <Box alignItems="center" w="100%">
                                            <TextArea h={20} w="100%" maxW="400" borderRadius={10} borderColor={colors.Primary}
                                                value={discription || data?.text}
                                                onChangeText={handleTextChange}
                                                style={styles.inputText}
                                            />
                                        </Box>
                                        <Text style={styles.wordslimt}>{wordCount}/{maxWords} Words</Text>

                                    </View>
                                    <View style={styles.inputCon}>
                                        <View style={styles.modalFlex}>
                                            <Text style={styles.lable}>What should be avoided?</Text>
                                        </View>

                                        <Box alignItems="center" w="100%">
                                            <TextArea h={20} w="100%" maxW="400" borderRadius={10} borderColor={colors.Primary}
                                                value={avoided || data?.avoidid}
                                                onChangeText={handleTextAvoid}
                                                style={styles.inputText}
                                            />
                                        </Box>
                                        <Text style={styles.wordslimt}>{wordCountAvoid}/{maxWords} Words</Text>
                                    </View>
                                    <View style={styles.inputCon}>
                                        <View style={styles.modalFlex}>
                                            <Text style={styles.lable}>Additional details</Text>
                                        </View>

                                        <Box alignItems="center" w="100%">
                                            <TextArea h={20} w="100%" maxW="400" borderRadius={10} borderColor={colors.Primary}
                                                value={details || data?.details}
                                                onChangeText={handleTextDetails}
                                                style={styles.inputText}
                                            />
                                        </Box>
                                        <Text style={styles.wordslimt}>{wordCountDetails}/{maxWords} Words</Text>
                                    </View>
                                </View>
                            </View>

                        </View>
                    </View>
                </View>
                <View >
                    <View style={[styles.lines, { zIndex: 7000 }]} />
                    <View style={styles.button}>

                        <CustomButton
                            ButtonText={"Review Request"}
                            backgroundColor={
                                !yourRequest || !discription
                                    ? colors.DeepGary
                                    : colors.Orange
                            }
                            borderColor={
                                !yourRequest || !discription
                                    ? colors.DeepGary
                                    : colors.Orange
                            }
                            marginBottom={Platform.OS === 'android' && '1%'}
                            onPress={() => handleNavigateSearchResult(yourRequest, discription, avoided, details)}
                            disabled={!yourRequest || !discription}
                        />
                    </View>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default CreateRequestScreen