import React from 'react'
import { ScrollView, Text, View } from 'native-base';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

import styles from './style'
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import SuccesImg from "../../Assets/Images/RequestSucces.svg"
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
function OnBordingSuccessScreen({ handleNavigateTabNavigation }) {
    return (
        <>
            <StatusBar
                barStyle='light-content'
                backgroundColor={colors.Primary}
                translucent={false}
            />
            <SafeAreaView style={styles.safeArea}>
                <SuccesImg />
                <View style={styles.scrollView}>

                    <View style={styles.textCon}>
                        <Text style={styles.welcomeText}>Find Personalized Learning Materials!</Text>
                        <Text style={styles.successText}>
                            We've tailored the content just for you,
                            based on your preferences and goals. Get
                            ready to explore and learn at your own pace!
                        </Text>
                    </View>
                    <CustomButton
                        ButtonText={'Begin Your Learning Journey!'}
                        onPress={() => handleNavigateTabNavigation()}
                        backgroundColor={colors.Orange}
                        borderColor={colors.Orange}
                        marginBottom='10%'
                    />
                </View>
            </SafeAreaView>
        </>
    )
}

export default OnBordingSuccessScreen