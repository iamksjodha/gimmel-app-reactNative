import React from 'react';
import { Text, View } from 'native-base';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity, StatusBar } from 'react-native';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import Logo from '../../Assets/Images/splash-logo.svg'
import SplashLogo from '../../Assets/Images/SplashApp.svg'
const SplashScreen = ({ handleNavigateLogin }) => {
    return (
        <>
            <StatusBar
                barStyle='light-content'
                backgroundColor={colors.Primary}
                translucent={true}
            />
            <SafeAreaView style={styles.container}>
                <Logo />
                <View style={styles.splashCon}>
                    <SplashLogo />
                </View>
                <Text style={styles.title}>Feed Curiosity</Text>
                {/* <TouchableOpacity style={styles.tabCon} onPress={() => handleNavigateLogin()}> */}
                {/* <Text style={styles.tabText}>Tap to continue</Text> */}
                {/* </TouchableOpacity> */}
            </SafeAreaView>
        </>
    );
};

export default SplashScreen;
