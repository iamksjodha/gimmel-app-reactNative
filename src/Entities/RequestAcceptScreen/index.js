import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import styles from './style';
import { Stack, Input, Box, TextArea } from 'native-base';
import { Platform } from 'react-native';

import colors from '../../CommonStyleSheet/Color';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';

const RequestAcceptScreen = ({ handleCreateRequest, handleNavigateBack, yourRequest, discription, avoided, details }) => {
    const [disabled, setDisabled] = useState(false);
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.White }} edges={["top", "bottom"]}>
            <KeyboardAvoidingScrollView contentContainerStyle={{ flex: 1, backgroundColor: colors.White, }} >
                <View style={[styles.safeArea, { zIndex: 9000 }]}>
                    <View style={[styles.container, { zIndex: 8000 }]}>
                        <View style={styles.header}>
                            <TouchableOpacity onPress={handleNavigateBack}>
                                <BackIcon style={styles.arrowIcon} />
                            </TouchableOpacity>
                            <View>
                                <Text style={styles.headerText}> Request overview</Text>

                            </View>
                        </View>
                        <View style={[styles.line, { zIndex: 7000 }]} />
                        <View style={{ justifyContent: 'space-between', height: Platform.OS === 'android' ? '94%' : '94%' }}>
                            <View>
                                <View style={styles.requestCon}>
                                    <Stack w="100%" maxW="100%" mx="auto">
                                        <Text style={styles.lable}>Title of your request</Text>
                                        <Input
                                            borderRadius={8}
                                            backgroundColor={colors.White}
                                            borderColor={colors.DeepGary}
                                            py={Platform.OS === "ios" ? 3 : 2}
                                            focusOutlineColor={colors.Primary}
                                            name="yourRequest"
                                            multiline
                                            value={yourRequest}
                                            style={styles.inputText}
                                            editable={false}
                                        />
                                    </Stack>
                                    <View style={styles.inputCon}>
                                        <View style={styles.modalFlex}>
                                            <Text style={styles.lable}>Material description</Text>
                                        </View>

                                        <Box alignItems="center" w="100%">
                                            <TextArea h={'container'} w="100%" maxW="400" maxH={'100'} py={Platform.OS === "ios" ? 3 : 2} borderRadius={10} borderColor={colors.DeepGary}
                                                value={discription}
                                                style={styles.inputText}
                                                isReadOnly={true}
                                            />
                                        </Box>
                                    </View>
                                    <View style={styles.inputCon}>
                                        <View style={styles.modalFlex}>
                                            <Text style={styles.lable}>What should be avoided?</Text>
                                        </View>

                                        <Box alignItems="center" w="100%">
                                            <TextArea h={'container'} w="100%" maxW="400" maxH={'100'} py={Platform.OS === "ios" ? 3 : 2} borderRadius={10} borderColor={colors.DeepGary}
                                                value={avoided}
                                                style={styles.inputText}
                                                isReadOnly={true}
                                            />
                                        </Box>
                                    </View>
                                    <View style={styles.inputCon}>
                                        <View style={styles.modalFlex}>
                                            <Text style={styles.lable}>Additional details</Text>
                                        </View>

                                        <Box alignItems="center" w="100%">
                                            <TextArea h={'container'} w="100%" maxW="400" maxH={'100'} py={Platform.OS === "ios" ? 3 : 2} borderRadius={10} borderColor={colors.DeepGary}
                                                value={details}
                                                style={styles.inputText}
                                                isReadOnly={true}
                                            />
                                        </Box>
                                    </View>
                                </View>
                            </View>

                        </View>
                    </View>
                </View>
            </KeyboardAvoidingScrollView>
            <View >
                <View style={[styles.lines, { zIndex: 7000 }]} />
                <View style={styles.button}>
                    <CustomButton
                        ButtonText={"Send Request"}
                        backgroundColor={colors.Orange}
                        borderColor={colors.Orange}
                        disabled={disabled}
                        marginBottom={Platform.OS === 'android' && '1%'}
                        onPress={() => { handleCreateRequest(), setDisabled(true) }}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}

export default RequestAcceptScreen