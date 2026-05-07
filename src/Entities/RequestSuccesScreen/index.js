import { View, Text } from 'react-native'
import React from 'react'
import styles from './style'
import SuccesImg from "../../Assets/Images/RequestSucces.svg"
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import { Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'react-native';
const RequestSuccesScreen = () => {

    const navigation = useNavigation();

    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <View style={styles.container}>
                <View>
                    <View style={styles.succesimg}>
                        <SuccesImg />
                    </View>
                    <Text style={styles.requestText}>Request sent sucesfully!</Text>
                </View>
                <View style={styles.button}>
                    <CustomButton
                        ButtonText={"Okay"}
                        backgroundColor={colors.Orange}
                        borderColor={colors.Orange}
                        marginBottom={Platform.OS === 'android' && '1%'}
                        onPress={() => {
                            navigation.navigate('TabNavigation', {
                                screen: 'Request',
                            });
                        }} />
                </View>
            </View></>
    )
}

export default RequestSuccesScreen