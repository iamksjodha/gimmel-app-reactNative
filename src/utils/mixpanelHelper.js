import React from 'react';
import { Platform, Pressable, TouchableOpacity, TouchableHighlight, TouchableWithoutFeedback, TouchableNativeFeedback, NativeModules } from 'react-native';
import { Mixpanel } from 'mixpanel-react-native';
let DeviceInfo;
try {
    // optional; if not installed we guard usage
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    DeviceInfo = require('react-native-device-info');
} catch (_) {
    DeviceInfo = null;
}

let mixpanel = null;
let currentRouteName = null;

// Check if React Native bridge is ready
const isReactNativeReady = () => {
    try {
        // Check if native modules are available
        return NativeModules && Object.keys(NativeModules).length > 0;
    } catch (error) {
        return false;
    }
};

// Wait for React Native to be ready - reduced timeout for faster initialization
const waitForReactNative = async (maxWaitTime = 3000) => {
    const startTime = Date.now();

    while (!isReactNativeReady() && (Date.now() - startTime) < maxWaitTime) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    return isReactNativeReady();
};

// Check if app is ready for analytics initialization
const isAppReadyForAnalytics = () => {
    try {
        // Check if we're in a proper React Native context
        return global.__fbBatchedBridge &&
            global.__fbBatchedBridge.isBatchActive &&
            typeof global.__fbBatchedBridge.isBatchActive === 'function';
    } catch (error) {
        return false;
    }
};

const getCommonProps = async () => {
    const common = {
        platform: String(Platform.OS),
        platformVersion: String(Platform.Version),
    };

    try {
        if (DeviceInfo) {
            const deviceProps = {};

            // Handle async DeviceInfo methods safely
            try {
                const deviceId = await DeviceInfo.getUniqueId?.();
                if (deviceId) deviceProps.deviceId = String(deviceId);
            } catch { }

            try {
                const deviceModel = await DeviceInfo.getModel?.();
                if (deviceModel) deviceProps.deviceModel = String(deviceModel);
            } catch { }

            try {
                const brand = await DeviceInfo.getBrand?.();
                if (brand) deviceProps.brand = String(brand);
            } catch { }

            try {
                const systemName = await DeviceInfo.getSystemName?.();
                if (systemName) deviceProps.systemName = String(systemName);
            } catch { }

            try {
                const systemVersion = await DeviceInfo.getSystemVersion?.();
                if (systemVersion) deviceProps.systemVersion = String(systemVersion);
            } catch { }

            try {
                const appVersion = await DeviceInfo.getVersion?.();
                if (appVersion) deviceProps.appVersion = String(appVersion);
            } catch { }

            try {
                const appBuild = await DeviceInfo.getBuildNumber?.();
                if (appBuild) deviceProps.appBuild = String(appBuild);
            } catch { }

            return { ...common, ...deviceProps };
        }
    } catch (error) {
        console.warn('❌ [Mixpanel] Error getting device info:', error);
    }

    return common;
};

// Ensure all values are primitive types to prevent Android casting errors
const sanitizeForAndroid = (obj) => {
    if (obj === null || obj === undefined) return {};
    if (typeof obj !== 'object') return obj;

    const sanitized = {};
    for (const [key, value] of Object.entries(obj)) {
        if (value === null || value === undefined) continue;

        if (typeof value === 'boolean') {
            sanitized[key] = Boolean(value);
        } else if (typeof value === 'number') {
            sanitized[key] = Number(value);
        } else if (typeof value === 'string') {
            sanitized[key] = String(value);
        } else if (Array.isArray(value)) {
            sanitized[key] = value.map(item => sanitizeForAndroid(item));
        } else if (typeof value === 'object') {
            sanitized[key] = sanitizeForAndroid(value);
        } else {
            sanitized[key] = String(value);
        }
    }
    return sanitized;
};

// Special sanitization for Mixpanel constructor options
const sanitizeMixpanelOptions = (options = {}) => {
    const safeDefaults = {
        trackAutomaticEvents: false,
        flushInterval: 30000,
        shouldManageNetworkActivity: false,
        debug: false,
    };

    if (!options || typeof options !== 'object') {
        return safeDefaults;
    }

    const sanitized = { ...safeDefaults };

    // Only allow primitive types and override defaults safely
    Object.entries(options).forEach(([key, value]) => {
        if (value === null || value === undefined) return;

        if (typeof value === 'boolean') {
            sanitized[key] = Boolean(value);
        } else if (typeof value === 'number' && !isNaN(value)) {
            sanitized[key] = Number(value);
        } else if (typeof value === 'string') {
            sanitized[key] = String(value);
        }
        // Skip all other types (objects, arrays, functions, etc.)
    });

    return sanitized;
};

const safeTrack = async (event, props) => {
    // Skip tracking on Android for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - event tracking skipped:', event);
        return;
    }

    if (!mixpanel) {
        console.log('❌ [Mixpanel] Not initialized for event:', event);
        return;
    }
    try {
        console.log('🚨 Track props before sanitize:', JSON.stringify(props));
        const sanitizedProps = sanitizeForAndroid(props);
        console.log('🚨 After sanitize:', JSON.stringify(sanitizedProps));
        await mixpanel.track(event, sanitizedProps);
        console.log('✅ [Mixpanel] Event tracked successfully:', event);
    } catch (error) {
        console.error('❌ [Mixpanel] Failed to track event:', event, error);
    }
};

const installGlobalErrorHandlers = () => {
    const prev = global.ErrorUtils?.getGlobalHandler?.();
    global.ErrorUtils?.setGlobalHandler?.((error, isFatal) => {
        trackError(error, { isFatal: !!isFatal });
        if (prev) prev(error, isFatal);
    });
    if (!globalThis.onunhandledrejection) {
        globalThis.onunhandledrejection = (e) => {
            const r = e?.reason ?? e;
            trackError(r, { isUnhandledRejection: true });
        };
    }
};

export const initMixpanel = async (token = '8ea3af65839f5bc0ae0ec73df1053246', options = {}) => {
    // Skip Mixpanel initialization on Android for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - Mixpanel initialization skipped');
        return null;
    }

    if (mixpanel) {
        console.log('🔄 [Mixpanel] Already initialized, returning existing instance');
        return mixpanel;
    }

    console.log('🚀 [Mixpanel] Initializing with token:', token);

    // Quick bridge check without verbose logging
    try {
        const bridgeReady = await waitForReactNative();
        if (bridgeReady) {
            console.log('✅ [Mixpanel] React Native bridge ready');
        }
    } catch (error) {
        // Silent fallback - no warnings
    }

    // Quick Android context check without verbose logging
    if (Platform.OS === 'android') {
        let attempts = 0;
        const maxAttempts = 10; // Reduced to 1 second max

        while (!isAppReadyForAnalytics() && attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, 100));
            attempts++;
        }

        // Only log if context is ready, no warnings for timeouts
        if (isAppReadyForAnalytics()) {
            console.log('✅ [Mixpanel] React context ready');
        }
    }

    try {
        // Use the specialized sanitization function for Mixpanel options
        const sanitizedOptions = sanitizeMixpanelOptions(options);
        console.log('🔧 [Mixpanel] Using sanitized options:', sanitizedOptions);

        const instance = new Mixpanel(token, sanitizedOptions);

        // Wrap init() in try-catch to catch Android-specific errors
        try {
            // Add additional delay for Android to ensure React context is fully created
            if (Platform.OS === 'android') {
                await new Promise(resolve => setTimeout(resolve, 500)); // Reduced to 500ms
            }

            await instance.init();
            mixpanel = instance;
        } catch (initError) {
            console.error('❌ [Mixpanel] Init failed:', initError);

            // On Android, try fallback initialization
            if (Platform.OS === 'android') {
                try {
                    return await initMixpanelAndroidFallback(token, options);
                } catch (fallbackError) {
                    console.error('❌ [Mixpanel] Both main and fallback init failed:', fallbackError);
                    throw fallbackError;
                }
            } else {
                throw initError;
            }
        }
    } catch (error) {
        console.error('❌ [Mixpanel] Instance creation failed:', error);
        throw error;
    }

    console.log('✅ [Mixpanel] Instance created and initialized');

    const commonProps = await getCommonProps();
    try {
        const sanitizedCommonProps = sanitizeForAndroid(commonProps);
        console.log('📋 [Mixpanel] Setting super properties:', sanitizedCommonProps);
        await mixpanel.registerSuperProperties(sanitizedCommonProps);
        console.log('✅ [Mixpanel] Super properties registered');
    } catch (error) {
        console.error('❌ [Mixpanel] Failed to register super properties:', error);
    }

    await safeTrack('App Launched', { ...commonProps, ts: Date.now() });
    installGlobalErrorHandlers();

    console.log('🎉 [Mixpanel] Initialization complete');
    return mixpanel;
};

// Fallback initialization for Android if main init fails - DISABLED FOR ANDROID
const initMixpanelAndroidFallback = async (token, options) => {
    // Skip Android fallback initialization for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - fallback initialization skipped');
        return null;
    }

    console.log('🔄 [Mixpanel] Trying Android fallback initialization...');

    try {
        // Use the specialized sanitization function for fallback
        const fallbackOptions = { ...options, flushInterval: 60000 }; // Override flush interval for fallback
        const sanitizedOptions = sanitizeMixpanelOptions(fallbackOptions);
        console.log('🔧 [Mixpanel] Using fallback sanitized options:', sanitizedOptions);

        const instance = new Mixpanel(token, sanitizedOptions);

        await instance.init();
        mixpanel = instance;
        console.log('✅ [Mixpanel] Android fallback initialization successful');
        return mixpanel;
    } catch (error) {
        console.error('❌ [Mixpanel] Android fallback also failed:', error);
        throw error;
    }
};

export const trackEvent = async (event, props = {}) => safeTrack(event, props);

export const trackScreen = async (name, props = {}) => {
    if (!name) return;
    await safeTrack('Screen Viewed', { name, ...props });
};

export const trackError = async (err, extra = {}) => {
    const e = err instanceof Error ? err : new Error(String(err));
    await safeTrack('JS Error', { message: e.message, stack: e.stack, ...extra });
};

export const setUser = async (distinctId, props = {}) => {
    // Skip user operations on Android for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - user operations skipped');
        return;
    }

    if (!mixpanel || !distinctId) {
        console.log('❌ [Mixpanel] Cannot set user - mixpanel:', !!mixpanel, 'distinctId:', !!distinctId);
        return;
    }
    try {
        console.log('👤 [Mixpanel] Setting user:', distinctId, props);
        await mixpanel.identify(distinctId);
        await mixpanel.getPeople().set({
            $email: props?.email,

        });
        if (props && Object.keys(props).length > 0) {
            const sanitizedProps = sanitizeForAndroid(props);
            await mixpanel.getPeople().set(sanitizedProps || 'user');
            console.log('✅ [Mixpanel] User properties set');
        }
        await mixpanel.registerSuperProperties(sanitizeForAndroid({ userId: distinctId, ...props }));
        console.log('✅ [Mixpanel] User identified and super properties updated');
    } catch (error) {
        console.error('❌ [Mixpanel] Failed to set user:', error);
    }
};

export const resetUser = async () => {
    // Skip user operations on Android for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - user reset skipped');
        return;
    }

    if (!mixpanel) {
        console.log('❌ [Mixpanel] Cannot reset user - not initialized');
        return;
    }
    try {
        console.log('🔄 [Mixpanel] Resetting user');
        await mixpanel.reset();
        console.log('✅ [Mixpanel] User reset successful');
    } catch (error) {
        console.error('❌ [Mixpanel] Failed to reset user:', error);
    }
};

export const trackButtonPress = async (name, props = {}) => {
    console.log('🔘 [Mixpanel] Button pressed:', name, props);
    await safeTrack('Button Pressed', { name, ...props });
};

export const attachNavigationTracking = (navigationRef) => {
    console.log('🧭 [Mixpanel] Setting up navigation tracking');

    const onReady = () => {
        try {
            currentRouteName = navigationRef?.current?.getCurrentRoute?.()?.name;
            if (currentRouteName) {
                console.log('📍 [Mixpanel] Initial screen:', currentRouteName);
                trackScreen(currentRouteName);
            }
        } catch (error) {
            console.error('❌ [Mixpanel] Navigation ready error:', error);
        }
    };

    const onStateChange = () => {
        try {
            const nextName = navigationRef?.current?.getCurrentRoute?.()?.name;
            if (nextName && nextName !== currentRouteName) {
                console.log('🔄 [Mixpanel] Screen changed from', currentRouteName, 'to', nextName);
                currentRouteName = nextName;
                trackScreen(nextName);
            }
        } catch (error) {
            console.error('❌ [Mixpanel] Navigation state change error:', error);
        }
    };

    console.log('✅ [Mixpanel] Navigation tracking setup complete');
    return { onReady, onStateChange };
};

export const trackSignup = async (userId, userProps = {}) => {
    console.log('🎉 [Mixpanel] User signup:', userId, userProps);
    await safeTrack('User Signup', userProps);
    if (userId) await setUser(userId, userProps);
};

export const trackLogin = async (userId, userProps = {}) => {
    console.log('🔑 [Mixpanel] User login:', userId, userProps);
    await safeTrack('User Login', userProps);
    if (userId) await setUser(userId, userProps);
};

export const trackLogout = async () => {
    console.log('🚪 [Mixpanel] User logout');
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - safe initialization skipped');
        return null;
    }
    await safeTrack('User Logout');
    await resetUser();
};

// Safe initialization function that can be called after React context is ready
export const safeInitMixpanel = async (token, options) => {
    // Skip Mixpanel initialization on Android for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - safe initialization skipped');
        return null;
    }

    try {
        // Check if we're in a proper React context - reduced timeout
        if (Platform.OS === 'android' && !isAppReadyForAnalytics()) {
            await new Promise(resolve => setTimeout(resolve, 1000)); // Reduced to 1000ms
        }

        return await initMixpanel(token, options);
    } catch (error) {
        console.error('❌ [Mixpanel] Safe initialization failed:', error);
        throw error;
    }
};

// Quick initialization that skips most checks for faster startup
export const quickInitMixpanel = async (token, options = {}) => {
    // Skip Mixpanel initialization on Android for now
    if (Platform.OS === 'android') {
        console.log('📱 [Mixpanel] Android detected - quick initialization skipped');
        return null;
    }

    if (mixpanel) {
        console.log('🔄 [Mixpanel] Already initialized, returning existing instance');
        return mixpanel;
    }

    console.log('⚡ [Mixpanel] Quick initialization with token:', token);

    try {
        // Use the specialized sanitization function for quick init
        const quickOptions = { ...options, flushInterval: 60000 }; // Override flush interval for quick init
        const sanitizedOptions = sanitizeMixpanelOptions(quickOptions);
        console.log('🔧 [Mixpanel] Using quick init sanitized options:', sanitizedOptions);

        const instance = new Mixpanel(token, sanitizedOptions);

        await instance.init();
        mixpanel = instance;
        console.log('✅ [Mixpanel] Quick initialization successful');
        return mixpanel;
    } catch (error) {
        console.error('❌ [Mixpanel] Quick initialization failed:', error);
        throw error;
    }
};

export default {
    initMixpanel,
    safeInitMixpanel,
    quickInitMixpanel,
    trackEvent,
    trackScreen,
    trackError,
    setUser,
    resetUser,
    trackButtonPress,
    attachNavigationTracking,
    trackSignup,
    trackLogin,
    trackLogout,
};

// ---- AUTO BUTTON TRACKING ----
// Wrap pressable components to auto-fire trackButtonPress with buttonName, screen and extra details
const withAutoTrack = (Component, displayName) => {
    const AutoTracked = React.forwardRef((props, ref) => {
        const originalOnPress = props?.onPress;
        const buttonName = props?.analyticsName || props?.accessibilityLabel || props?.testID || displayName || 'UnknownButton';
        const screen = currentRouteName || props?.screen || 'UnknownScreen';
        const extra = props?.analyticsProps || {};
        const meta = {
            screen,
            testID: props?.testID,
            accessibilityLabel: props?.accessibilityLabel,
            disabled: !!props?.disabled,
            ...extra,
        };
        const onPress = (...args) => {
            try { trackButtonPress(buttonName, meta); } catch { }
            if (typeof originalOnPress === 'function') {
                return originalOnPress(...args);
            }
        };
        return <Component {...props} ref={ref} onPress={onPress} />;
    });
    AutoTracked.displayName = `AutoTracked(${displayName || Component.displayName || Component.name || 'Component'})`;
    return AutoTracked;
};

export const AutoPressable = withAutoTrack(Pressable, 'Pressable');
export const AutoTouchableOpacity = withAutoTrack(TouchableOpacity, 'TouchableOpacity');
export const AutoTouchableHighlight = withAutoTrack(TouchableHighlight, 'TouchableHighlight');
export const AutoTouchableWithoutFeedback = withAutoTrack(TouchableWithoutFeedback, 'TouchableWithoutFeedback');
export const AutoTouchableNativeFeedback = withAutoTrack(TouchableNativeFeedback, 'TouchableNativeFeedback');

// Add test functions for debugging
export const testMixpanel = async () => {
    console.log('🧪 [Mixpanel] Running test suite...');

    try {
        // Test basic tracking
        await trackEvent('Test Event', { test: true, timestamp: Date.now() });

        // Test user identification
        await setUser('test-user-123', { testUser: true });

        // Test button tracking
        await trackButtonPress('Test Button', { location: 'test' });

        console.log('✅ [Mixpanel] Test suite completed successfully');
    } catch (error) {
        console.error('❌ [Mixpanel] Test suite failed:', error);
    }
};

export const checkMixpanelStatus = () => {
    const status = {
        initialized: !!mixpanel,
        token: mixpanel?.token,
        hasUser: !!mixpanel?.getDistinctId?.(),
        distinctId: mixpanel?.getDistinctId?.(),
    };

    console.log('📊 [Mixpanel] Status check:', status);
    return status;
};
