import { Platform } from 'react-native';
import { firebaseManager } from '../config/firebaseConfig';

/**
 * Firebase Analytics Helper - Similar to Mixpanel
 * 
 * This provides easy-to-use functions for tracking GA4 events
 * with proper error handling and production-ready logging.
 */

// GA4 Event Names - following best practices (lowercase, underscore separated)
export const GA4_EVENTS = {
    // Screen tracking
    SCREEN_VIEW: 'screen_view',

    // Button interactions
    BUTTON_CLICK: 'button_click',

    // Filter interactions
    FILTER_APPLIED: 'filter_applied',
    FILTER_CLEARED: 'filter_cleared',

    // Profile interactions
    PROFILE_UPDATED: 'profile_updated',
    PROFILE_EDITED: 'profile_edited',

    // Navigation
    TAB_SWITCH: 'tab_switch',
    NAVIGATION: 'navigation',

    // Content interactions
    CONTENT_VIEWED: 'content_viewed',
    CONTENT_SAVED: 'content_saved',
    CONTENT_SHARED: 'content_shared',

    // Search interactions
    SEARCH_PERFORMED: 'search_performed',
    SEARCH_FILTER_APPLIED: 'search_filter_applied',

    // User engagement
    USER_ENGAGEMENT: 'user_engagement',
    FEATURE_USED: 'feature_used',
};

// GA4 Parameter Names - following best practices
export const GA4_PARAMS = {
    // Common parameters
    SCREEN_NAME: 'screen_name',
    BUTTON_NAME: 'button_name',
    EVENT_SOURCE: 'event_source',

    // Filter parameters
    FILTER_TYPE: 'filter_type',
    FILTER_VALUE: 'filter_value',
    FILTER_COUNT: 'filter_count',

    // Profile parameters
    FIELD_CHANGED: 'field_changed',
    PROFILE_SECTION: 'profile_section',

    // Navigation parameters
    TAB_NAME: 'tab_name',
    PREVIOUS_SCREEN: 'previous_screen',
    DESTINATION_SCREEN: 'destination_screen',

    // Content parameters
    CONTENT_TYPE: 'content_type',
    CONTENT_ID: 'content_id',
    CONTENT_CATEGORY: 'content_category',

    // Search parameters
    SEARCH_QUERY: 'search_query',
    SEARCH_RESULTS_COUNT: 'search_results_count',

    // User parameters
    USER_ID: 'user_id',
    USER_TYPE: 'user_type',
};

class AnalyticsHelper {
    constructor() {
        this.isInitialized = false;
        this.currentScreen = null;
    }

    /**
     * Initialize analytics helper
     */
    async initialize() {
        try {
            // Initialize Firebase first
            await firebaseManager.initialize();

            // Test connection
            const connectionTest = await firebaseManager.testConnection();
            if (connectionTest) {
                this.isInitialized = true;
                console.log('✅ [GA4] Analytics helper initialized successfully');
            } else {
                console.warn('⚠️ [GA4] Analytics connection test failed');
            }
        } catch (error) {
            console.error('❌ [GA4] Failed to initialize analytics helper:', error);
        }
    }

    /**
     * Track screen views (similar to Mixpanel)
     * @param screenName - Name of the screen being viewed
     * @param params - Additional parameters for the screen view
     */
    async trackScreenView(screenName, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping screen view tracking');
                return;
            }

            const screenParams = {
                [GA4_PARAMS.SCREEN_NAME]: screenName,
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            // Track screen view in GA4
            await firebaseManager.getAnalytics().logEvent(GA4_EVENTS.SCREEN_VIEW, screenParams);

            // Update current screen
            this.currentScreen = screenName;

            console.log(`📱 [GA4] Screen view tracked: ${screenName}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track screen view:', error);
        }
    }

    /**
     * Track button clicks (similar to Mixpanel)
     * @param buttonName - Name of the button clicked
     * @param screenName - Name of the screen where button was clicked
     * @param params - Additional parameters for the button click
     */
    async trackButtonClick(buttonName, screenName, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping button click tracking');
                return;
            }

            const buttonParams = {
                [GA4_PARAMS.BUTTON_NAME]: buttonName,
                [GA4_PARAMS.SCREEN_NAME]: screenName,
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            await firebaseManager.getAnalytics().logEvent(GA4_EVENTS.BUTTON_CLICK, buttonParams);
            console.log(`🖱️ [GA4] Button click tracked: ${buttonName} on ${screenName}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track button click:', error);
        }
    }

    /**
     * Track filter applications (similar to Mixpanel)
     * @param filterType - Type of filter applied
     * @param filterValue - Value of the filter
     * @param screenName - Screen where filter was applied
     * @param params - Additional parameters
     */
    async trackFilterApplied(filterType, filterValue, screenName, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping filter tracking');
                return;
            }

            const filterParams = {
                [GA4_PARAMS.FILTER_TYPE]: filterType,
                [GA4_PARAMS.FILTER_VALUE]: filterValue,
                [GA4_PARAMS.SCREEN_NAME]: screenName,
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            await firebaseManager.getAnalytics().logEvent(GA4_EVENTS.FILTER_APPLIED, filterParams);
            console.log(`🔍 [GA4] Filter applied tracked: ${filterType} = ${filterValue} on ${screenName}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track filter applied:', error);
        }
    }

    /**
     * Track filter clearing (similar to Mixpanel)
     * @param filterType - Type of filter cleared
     * @param screenName - Screen where filter was cleared
     * @param params - Additional parameters
     */
    async trackFilterCleared(filterType, screenName, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping filter clear tracking');
                return;
            }

            const filterParams = {
                [GA4_PARAMS.FILTER_TYPE]: filterType,
                [GA4_PARAMS.SCREEN_NAME]: screenName,
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            await firebaseManager.getAnalytics().logEvent(GA4_EVENTS.FILTER_CLEARED, filterParams);
            console.log(`🧹 [GA4] Filter cleared tracked: ${filterType} on ${screenName}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track filter cleared:', error);
        }
    }

    /**
     * Track profile updates (similar to Mixpanel)
     * @param fieldChanged - Field that was changed
     * @param profileSection - Section of profile updated
     * @param params - Additional parameters
     */
    async trackProfileUpdated(fieldChanged, profileSection, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping profile update tracking');
                return;
            }

            const profileParams = {
                [GA4_PARAMS.FIELD_CHANGED]: fieldChanged,
                [GA4_PARAMS.PROFILE_SECTION]: profileSection,
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            await firebaseManager.getAnalytics().logEvent(GA4_EVENTS.PROFILE_UPDATED, profileParams);
            console.log(`👤 [GA4] Profile update tracked: ${fieldChanged} in ${profileSection}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track profile update:', error);
        }
    }

    /**
     * Track tab switches (similar to Mixpanel)
     * @param tabName - Name of the tab switched to
     * @param previousScreen - Previous screen/tab
     * @param params - Additional parameters
     */
    async trackTabSwitch(tabName, previousScreen, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping tab switch tracking');
                return;
            }

            const tabParams = {
                [GA4_PARAMS.TAB_NAME]: tabName,
                [GA4_PARAMS.PREVIOUS_SCREEN]: previousScreen,
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            await firebaseManager.getAnalytics().logEvent(GA4_EVENTS.TAB_SWITCH, tabParams);
            console.log(`🔄 [GA4] Tab switch tracked: ${previousScreen || 'unknown'} → ${tabName}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track tab switch:', error);
        }
    }

    /**
     * Track custom events (similar to Mixpanel)
     * @param eventName - Name of the custom event
     * @param params - Parameters for the custom event
     */
    async trackCustomEvent(eventName, params = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping custom event tracking');
                return;
            }

            const eventParams = {
                [GA4_PARAMS.EVENT_SOURCE]: 'react_native',
                ...params,
            };

            await firebaseManager.getAnalytics().logEvent(eventName, eventParams);
            console.log(`📊 [GA4] Custom event tracked: ${eventName}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to track custom event:', error);
        }
    }

    /**
     * Set user properties for analytics (similar to Mixpanel)
     * @param userId - Unique identifier for the user
     * @param properties - Additional user properties
     */
    async setUserProperties(userId, properties = {}) {
        try {
            if (!this.isInitialized) {
                console.warn('⚠️ [GA4] Analytics not initialized, skipping user properties');
                return;
            }

            // Set user ID
            await firebaseManager.getAnalytics().setUserId(userId);

            // Set user properties
            if (properties) {
                // Convert all property values to strings (or null)
                const stringProperties = {};
                for (const [key, value] of Object.entries(properties)) {
                    if (value === null || value === undefined) {
                        stringProperties[key] = null;
                    } else {
                        stringProperties[key] = String(value);
                    }
                }
                await firebaseManager.getAnalytics().setUserProperties(stringProperties);
            }

            console.log(`👤 [GA4] User properties set for: ${userId}`);
        } catch (error) {
            console.error('❌ [GA4] Failed to set user properties:', error);
        }
    }

    /**
     * Get current screen name
     */
    getCurrentScreen() {
        return this.currentScreen;
    }

    /**
     * Check if analytics is initialized
     */
    isReady() {
        return this.isInitialized;
    }
}

// Export singleton instance
export const analyticsHelper = new AnalyticsHelper();

// Export individual functions for convenience
export const {
    initialize,
    trackScreenView,
    trackButtonClick,
    trackFilterApplied,
    trackFilterCleared,
    trackProfileUpdated,
    trackTabSwitch,
    trackCustomEvent,
    setUserProperties,
    getCurrentScreen,
    isReady,
} = analyticsHelper;

export default analyticsHelper;
