import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import colors from '../../CommonStyleSheet/Color';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ApiConfig } from '../../apiCall/apiConfig';
const WebViewScreen = ({ navigation, route }) => {
    const { url = `https://gimmel.one/PrivacypolicyMobile/`, title = 'Privacy Policy' } = route.params || {};
    const insets = useSafeAreaInsets()
    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <BackIcon />
                </TouchableOpacity>
                <Text style={styles.title}>{title}</Text>
            </View>
            {/* WebView */}
            <WebView source={{ uri: url }} style={{ flex: 1 }} />
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    backButton: {
        marginRight: 12,
        padding: 4,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.Primary,
    },
});

export default WebViewScreen; 