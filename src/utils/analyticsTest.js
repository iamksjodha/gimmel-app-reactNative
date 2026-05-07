import analytics from '@react-native-firebase/analytics';
import { Platform } from 'react-native';

/**
 * Minimal GA4 Test Component
 * Use this to verify your Firebase Analytics setup is working
 */

export const testGA4Events = async () => {
    try {
        console.log('🧪 [GA4 Test] Starting GA4 event tests...');

        // Test 1: Basic event
        await analytics().logEvent('test_event', {
            platform: Platform.OS,
            timestamp: new Date().toISOString(),
            test_type: 'basic'
        });
        console.log('✅ [GA4 Test] Basic event sent successfully');

        // Test 2: Screen view
        await analytics().logScreenView({
            screen_name: 'TestScreen',
            screen_class: 'TestScreen'
        });
        console.log('✅ [GA4 Test] Screen view sent successfully');

        // Test 3: Login success event (as requested)
        await analytics().logEvent('login_success', {
            method: 'email',
            platform: Platform.OS,
            timestamp: new Date().toISOString()
        });
        console.log('✅ [GA4 Test] Login success event sent successfully');

        // Test 4: Button click
        await analytics().logEvent('button_click', {
            button_name: 'test_button',
            screen_name: 'TestScreen',
            platform: Platform.OS
        });
        console.log('✅ [GA4 Test] Button click event sent successfully');

        console.log('🎉 [GA4 Test] All GA4 events sent successfully!');
        return true;

    } catch (error) {
        console.error('❌ [GA4 Test] Failed to send GA4 events:', error);
        return false;
    }
};

export const enableDebugMode = async () => {
    try {
        // Enable analytics collection
        await analytics().setAnalyticsCollectionEnabled(true);

        // Enable debug mode
        await analytics().setAnalyticsCollectionEnabled(true);

        console.log('✅ [GA4 Test] Debug mode enabled');
        return true;
    } catch (error) {
        console.error('❌ [GA4 Test] Failed to enable debug mode:', error);
        return false;
    }
};
