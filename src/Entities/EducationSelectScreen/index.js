import { View, Text } from 'react-native';
import React, { useState } from 'react';
import styles from './style';
import { TouchableOpacity } from 'react-native';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';

const EducationSelectScreen = ({ handleNavigateTeaching, handleNavigateLearning, handleNavigateHomeScreen, handleSkipData, isOnboarding }) => {
    const [selectedOption, setSelectedOption] = useState(null);
    const handleSelectEduction = (role) => {
        if (selectedOption === role) {
            setSelectedOption(null);
        } else {
            setSelectedOption(role);

            // if (role === 'Teaching') {
            //     handleNavigateTeaching();
            // } else if (role === 'Learning') {
            //     handleNavigateLearning();
            // }
        }
    };
    console.log(isOnboarding, "isonboard")

    const handleNavigate = () => {
        if (selectedOption === 'Teaching') {
            handleNavigateTeaching(selectedOption);
        } else if (selectedOption === 'Learning') {
            handleNavigateLearning(selectedOption);
        }
    }

    return (
        <View style={styles.safeContainer}>
            <View style={[styles.slide, { paddingHorizontal: 15 }]}>
                <View style={styles.imageCon}></View>
                <View style={styles.cardConTime}>
                    <Text style={styles.label}>I'm here to have an easier time ___</Text>
                    <TouchableOpacity
                        style={[
                            styles.secondButton,
                            {
                                backgroundColor: selectedOption === 'Teaching' ? colors.Orange : colors.White,
                                borderColor: selectedOption === 'Teaching' ? colors.Orange : colors.Secondary,
                            },
                        ]}
                        onPress={() => handleSelectEduction('Teaching')}
                    >
                        <Text
                            style={[
                                styles.buttonText,
                                {
                                    color: selectedOption === 'Teaching' ? colors.White : colors.Secondary,
                                },
                            ]}
                        >
                            Teaching
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.secondButton,
                            {
                                backgroundColor: selectedOption === 'Learning' ? colors.Orange : colors.White,
                                borderColor: selectedOption === 'Learning' ? colors.Orange : colors.Secondary,
                            },
                        ]}
                        onPress={() => handleSelectEduction('Learning')}
                    >
                        <Text
                            style={[
                                styles.buttonText,
                                {
                                    color: selectedOption === 'Learning' ? colors.White : colors.Secondary,
                                },
                            ]}
                        >
                            Learning
                        </Text>
                    </TouchableOpacity>
                </View>

            </View>
            <View style={{ paddingBottom: 30 }}>
                <TouchableOpacity style={{ paddingHorizontal: 15 }}>
                    <CustomButton
                        ButtonText={'Next'}
                        backgroundColor={selectedOption ? colors.Primary : colors.DeepGary}
                        borderColor={selectedOption ? colors.Primary : colors.DeepGary}
                        onPress={handleNavigate}
                        disabled={!selectedOption}
                    />
                </TouchableOpacity>
                {/* Only show Skip if isOnboarding is not true */}
                {!isOnboarding && (
                    <TouchableOpacity style={styles.skipCon} onPress={handleSkipData}>
                        <Text style={styles.skip}>Skip</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

export default EducationSelectScreen;
