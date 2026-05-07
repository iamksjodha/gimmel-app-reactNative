import React, { useEffect } from 'react';
import { View, Image } from 'react-native';
import styles from './style';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomLoaderScreen = () => {
    const navigation = useNavigation();

    useEffect(() => {
        const checkTourAndNavigate = async () => {
            try {
                // Check if app tour has been shown for this installation
                const tourShown = await AsyncStorage.getItem('app_tour_shown');
                const isFirstInstall = await AsyncStorage.getItem('app_first_install');

                console.log('🔍 CustomLoaderScreen - Tour check:', { tourShown, isFirstInstall });

                if (tourShown === 'true' && isFirstInstall !== 'true') {
                    // First time installation and tour should be shown
                    console.log('🎯 CustomLoaderScreen - First installation, tour should be shown');

                    await AsyncStorage.setItem('app_first_install', 'true');
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'AppTour' }],
                    });
                } else {
                    // Tour should not be shown - navigate to TabNavigation Home
                    console.log('✅ CustomLoaderScreen - Tour should not be shown, navigating to TabNavigation Home');
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
                    });
                }
            } catch (error) {
                console.error('❌ Error checking tour status in CustomLoaderScreen:', error);
                // Fallback to TabNavigation Home on error
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
                });
            }
        };

        const timer = setTimeout(() => {
            checkTourAndNavigate();
        }, 4000);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <View style={styles.container}>
            <FastImage
                source={require('../../Assets/Images/Load.gif')}
                style={styles.loader}
                resizeMode={FastImage.resizeMode.contain}
            />
        </View>
    );
};

export default CustomLoaderScreen; 