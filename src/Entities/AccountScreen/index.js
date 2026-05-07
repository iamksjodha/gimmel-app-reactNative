import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Platform, FlatList } from 'react-native';

import Stack from '../../CustomComponent/Stack';
import CustomButton from '../../CustomComponent/CustomButton';
import colors from '../../CommonStyleSheet/Color';
import styles from '../ProfileScreen/style'; // Reuse ProfileScreen styles
// Import icons
import IndicatorIcon from '../../Assets/Images/IndicatorIcon'; // Placeholder
import DwonIcon from '../../Assets/Images/DwonIcon'; // Placeholder
import SelectIcon from '../../Assets/Images/SelectIcon'; // Placeholder
import UnSelectIcon from '../../Assets/Images/UnSelectIcon'; // Placeholder
import { Input } from 'native-base';

const AccountScreen = ({ navigation }) => {
    // State hooks (placeholders, adjust as needed)
    const [phoneNumber, setPhoneNumber] = useState({ value: '', focus: false, error: '' });
    const [schoolName, setSchoolName] = useState({ value: '', focus: false, error: '' });
    const [age, setAge] = useState({ value: '', focus: false, error: '' });
    const [healthSection, sethealthSection] = useState(false);
    const [content, setContent] = useState(false);
    const [objective, setObjective] = useState(false);
    const [selectedHealth, setSelectedHealth] = useState([]);
    const [selectContent, setSelectContent] = useState([]);
    const [selectObjective, setSelectObjective] = useState([]);
    const [hasChanges, setHasChanges] = useState(false);
    // Placeholder data
    const profileInfo = { email: 'user@example.com' };
    const teachingTopic = [];
    const contentMaturity = [];
    const eduction = [];
    const minAge = '';
    const maxAge = '';
    const selectstate = '';
    // Placeholder handlers
    const handleMobileInputChange = (text) => setPhoneNumber({ ...phoneNumber, value: text });
    const handleSchoolNameChange = (text) => setSchoolName({ ...schoolName, value: text });
    const handleAgeChange = (text) => setAge({ ...age, value: text });
    const handleSelectHealth = (name) => { };
    const handleSelectContent = (name) => { };
    const handleSelectObjective = (name) => { };
    const isHealthSelected = (name) => false;
    const isContentSelect = (name) => false;
    const isObjectiveSelect = (name) => false;
    const handleLoadMoreTopics = () => { };
    const handleLoadMoreRestrictions = () => { };
    const normalizeArrayValue = (arr) => Array.isArray(arr) ? arr : [];
    const handleEditProfile = () => { };

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <ScrollView
                style={{ flexGrow: 1 }}
                contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 16 }}
                keyboardShouldPersistTaps="handled"
                nestedScrollEnabled={true}
            >
                <View style={{ paddingVertical: 12 }}>
                    <TouchableOpacity style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <View style={styles.line} />
                    <View style={styles.input}>
                        <View>
                            <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                                <Text style={styles.lable}>Email Address</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.DeepGary}
                                    py={Platform.OS === "ios" ? 3 : 2}
                                    focusOutlineColor={colors.Primary}
                                    name="email"
                                    keyboardType="email-address"
                                    value={profileInfo?.email}
                                    editable={false}
                                    style={styles?.inputText}
                                />
                            </Stack>
                            <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                                <Text style={{ ...styles.lable, color: phoneNumber.focus ? colors.Primary : colors.DeepGary }}>Phone number</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.DeepGary}
                                    focusOutlineColor={colors.Primary}
                                    py={Platform.OS === "ios" ? 3 : 2}
                                    name="phoneNumber"
                                    keyboardType="number-pad"
                                    value={phoneNumber?.value}
                                    onFocus={() => setPhoneNumber({ ...phoneNumber, focus: true })}
                                    onBlur={() => setPhoneNumber({ ...phoneNumber, focus: false })}
                                    placeholder="Phone Number"
                                    onChangeText={handleMobileInputChange}
                                    style={styles?.inputText}
                                />
                                {phoneNumber.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{phoneNumber.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                                <Text style={{ ...styles.lable, color: schoolName.focus ? colors.Primary : colors.DeepGary }}>School Name</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.DeepGary}
                                    focusOutlineColor={colors.Primary}
                                    py={Platform.OS === "ios" ? 3 : 2}
                                    name="schoolName"
                                    value={schoolName.value}
                                    onFocus={() => setSchoolName({ ...schoolName, focus: true })}
                                    onBlur={() => setSchoolName({ ...schoolName, focus: false })}
                                    placeholder="School Name"
                                    onChangeText={handleSchoolNameChange}
                                    style={styles?.inputText}
                                />
                                {schoolName.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{schoolName.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            <Stack w="100%" maxW="100%" mx="auto" mb={1}>
                                <Text style={{ ...styles.lable, color: age.focus ? colors.Primary : colors.DeepGary }}>Age range of your students</Text>
                                <Input
                                    borderRadius={8}
                                    backgroundColor={colors.White}
                                    borderColor={colors.DeepGary}
                                    focusOutlineColor={colors.Primary}
                                    keyboardType="default"
                                    name="age"
                                    py={Platform.OS === "ios" ? 3 : 2}
                                    placeholder="Enter age range (e.g., 20-25)"
                                    value={age.value}
                                    style={styles?.inputText}
                                    onFocus={() => setAge({ ...age, focus: true })}
                                    onBlur={() => setAge({ ...age, focus: false })}
                                    onChangeText={handleAgeChange}
                                />
                                {age.error && (
                                    <View style={styles.errorContaner}>
                                        <Text style={styles.errorText}>{age.error}</Text>
                                    </View>
                                )}
                            </Stack>
                            {/* Teaching interests, Content Maturity, Educational Objectives sections (same as modal) */}
                            {/* ...copy the rest of the modal content here... */}
                        </View>
                    </View>
                </View>
            </ScrollView>
            {/* Fixed Save Changes Button */}
            <View style={styles.footerButton}>
                <CustomButton
                    ButtonText="Save Changes"
                    backgroundColor={hasChanges || age?.error || phoneNumber?.error || schoolName?.error ? colors.Disable : colors.Orange}
                    borderColor={hasChanges || age?.error || phoneNumber?.error || schoolName?.error ? colors.Disable : colors.Orange}
                    disabled={hasChanges || !!age?.error || !!phoneNumber?.error || !!schoolName?.error}
                    onPress={() => {
                        // Save logic here
                        handleEditProfile(
                            selectedHealth,
                            selectContent,
                            selectObjective,
                            selectstate,
                            phoneNumber,
                            schoolName,
                            minAge,
                            maxAge
                        );
                        setHasChanges(false);
                        navigation.goBack();
                    }}
                />
            </View>
        </View>
    );
};

export default AccountScreen; 