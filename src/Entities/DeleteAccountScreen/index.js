import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './style';
import colors from '../../CommonStyleSheet/Color';
import { Checkbox } from 'native-base';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import AppLogo from '../../Assets/Images/Gimmel.svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
export default function DeleteAccountScreen({ handleDelete }) {
    const [confirm, setConfirm] = useState(false);
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <SafeAreaView style={styles.safeArea}>
                <View style={[styles.header, { paddingTop: Platform.OS === 'android' ? insets.top : 0 }]}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <BackIcon />
                    </TouchableOpacity>
                    <Text style={styles.headerText}>Delete Account</Text>
                </View>
                <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                    {/* Header */}

                    <View style={styles.cardLogo}>
                        <AppLogo />
                    </View>
                    {/* Description */}
                    <Text style={styles.description}>
                        Deleting your account will permanently remove your data, profile, and personal
                        information. This action cannot be undone.
                    </Text>

                    {/* Warning Box */}
                    <View style={styles.warningBox}>
                        <Text style={styles.warningTitle}>
                            Permanent Deletion
                        </Text>
                        <Text style={styles.warningText}>
                            All your personal data such as email, phone number, and profile details will be erased.
                            This process is irreversible.
                        </Text>

                    </View>

                    {/* Checkbox */}
                    <TouchableOpacity
                        style={styles.checkboxContainer}
                        onPress={() => setConfirm(!confirm)}
                    >
                        <View style={confirm ? styles.activeCheckbox : styles.checkbox}>
                            <Checkbox
                                boxType="square"
                                size="md"
                                //    colorScheme="blue"
                                borderColor={colors.Primary}
                                borderWidth={1}
                                borderRadius={2}
                                _checked={{
                                    bg: colors.Primary,
                                    borderColor: 'black', // Black border when checked
                                }}
                                onChange={() => setConfirm(!confirm)} />

                        </View>
                        <Text style={styles.confirmText}>
                            I understand this action is permanent and cannot be undone.
                        </Text>
                    </TouchableOpacity>

                    {/* Delete Button */}
                    <TouchableOpacity
                        disabled={!confirm}
                        onPress={handleDelete}
                        style={confirm ? styles.deleteBtn : styles.disabledBtn}
                    >
                        <Text style={styles.deleteBtnText}>Proceed to Delete Account</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView></>
    );
}
