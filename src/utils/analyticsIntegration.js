/**
 * Production-Ready Analytics Integration Examples
 * 
 * This file shows how to integrate Firebase Analytics GA4 in your screens
 * Similar to how you were using Mixpanel, but with Firebase Analytics
 */

import {
    trackScreenView,
    trackButtonClick,
    trackFilterApplied,
    trackFilterCleared,
    trackProfileUpdated,
    trackTabSwitch,
    trackCustomEvent,
    setUserProperties
} from './analyticsHelper';

/**
 * Example: Home Screen Analytics Integration
 */
export const HomeScreenAnalytics = {
    // Track screen view when component mounts
    onScreenView: () => {
        trackScreenView('HomeScreen', {
            timestamp: new Date().toISOString(),
            user_type: 'registered'
        });
    },

    // Track expand button clicks
    onExpandButtonClick: (sectionName) => {
        trackButtonClick('ExpandButton', 'HomeScreen', {
            section_name: sectionName,
            timestamp: new Date().toISOString()
        });
    },

    // Track filter applications
    onFilterApplied: (filterType, filterValue) => {
        trackFilterApplied(filterType, filterValue, 'HomeScreen', {
            filter_count: 1,
            timestamp: new Date().toISOString()
        });
    },

    // Track filter clearing
    onFilterCleared: (filterType) => {
        trackFilterCleared(filterType, 'HomeScreen', {
            timestamp: new Date().toISOString()
        });
    },

    // Track video views
    onVideoViewed: (videoId, videoTitle, category) => {
        trackCustomEvent('video_viewed', {
            video_id: videoId,
            video_title: videoTitle,
            category: category,
            screen_name: 'HomeScreen',
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Example: Profile Screen Analytics Integration
 */
export const ProfileScreenAnalytics = {
    // Track screen view
    onScreenView: () => {
        trackScreenView('ProfileScreen', {
            timestamp: new Date().toISOString()
        });
    },

    // Track profile edit button clicks
    onEditButtonClick: (sectionName) => {
        trackButtonClick('EditButton', 'ProfileScreen', {
            section_name: sectionName,
            timestamp: new Date().toISOString()
        });
    },

    // Track profile updates
    onProfileUpdated: (fieldChanged, oldValue, newValue) => {
        trackProfileUpdated(fieldChanged, 'personal_info', {
            old_value: oldValue,
            new_value: newValue,
            timestamp: new Date().toISOString()
        });
    },

    // Track profile save
    onProfileSaved: (fieldsChanged) => {
        trackCustomEvent('profile_saved', {
            fields_changed: fieldsChanged.join(', '),
            screen_name: 'ProfileScreen',
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Example: Tab Navigation Analytics Integration
 */
export const TabNavigationAnalytics = {
    // Track tab switches
    onTabSwitch: (previousTab, newTab) => {
        trackTabSwitch(newTab, previousTab, {
            timestamp: new Date().toISOString(),
            navigation_type: 'tab_switch'
        });
    },

    // Track screen views for each tab
    onTabScreenView: (tabName) => {
        trackScreenView(`${tabName}Tab`, {
            tab_name: tabName,
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Example: Search Screen Analytics Integration
 */
export const SearchScreenAnalytics = {
    // Track screen view
    onScreenView: () => {
        trackScreenView('SearchScreen', {
            timestamp: new Date().toISOString()
        });
    },

    // Track search queries
    onSearchPerformed: (searchQuery, resultsCount) => {
        trackCustomEvent('search_performed', {
            search_query: searchQuery,
            search_results_count: resultsCount,
            screen_name: 'SearchScreen',
            timestamp: new Date().toISOString()
        });
    },

    // Track search filters
    onSearchFilterApplied: (filterType, filterValue) => {
        trackFilterApplied(filterType, filterValue, 'SearchScreen', {
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Example: Video Player Analytics Integration
 */
export const VideoPlayerAnalytics = {
    // Track video play
    onVideoPlay: (videoId, videoTitle, duration) => {
        trackCustomEvent('video_play', {
            video_id: videoId,
            video_title: videoTitle,
            video_duration: duration,
            timestamp: new Date().toISOString()
        });
    },

    // Track video pause
    onVideoPause: (videoId, currentTime) => {
        trackCustomEvent('video_pause', {
            video_id: videoId,
            current_time: currentTime,
            timestamp: new Date().toISOString()
        });
    },

    // Track video completion
    onVideoComplete: (videoId, totalWatchedTime) => {
        trackCustomEvent('video_complete', {
            video_id: videoId,
            total_watched_time: totalWatchedTime,
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Example: User Properties Setup
 */
export const UserAnalytics = {
    // Set user properties when user logs in
    onUserLogin: (userId, userType, userProperties = {}) => {
        setUserProperties(userId, {
            user_type: userType,
            login_method: 'email',
            app_version: '1.0.0',
            platform: 'ios', // or 'android'
            ...userProperties
        });
    },

    // Update user properties
    onUserPropertyUpdate: (userId, properties) => {
        setUserProperties(userId, properties);
    }
};

/**
 * Example: Error Tracking
 */
export const ErrorAnalytics = {
    // Track app errors
    onAppError: (errorType, errorMessage, screenName) => {
        trackCustomEvent('app_error', {
            error_type: errorType,
            error_message: errorMessage,
            screen_name: screenName,
            timestamp: new Date().toISOString()
        });
    },

    // Track API errors
    onAPIError: (endpoint, statusCode, errorMessage) => {
        trackCustomEvent('api_error', {
            endpoint: endpoint,
            status_code: statusCode,
            error_message: errorMessage,
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Usage Examples:
 * 
 * // In your HomeScreen component:
 * import { HomeScreenAnalytics } from '../utils/analyticsIntegration';
 * 
 * useEffect(() => {
 *     HomeScreenAnalytics.onScreenView();
 * }, []);
 * 
 * const handleExpandClick = (sectionName) => {
 *     HomeScreenAnalytics.onExpandButtonClick(sectionName);
 *     // Your existing logic
 * };
 * 
 * const handleFilterApply = (filterType, filterValue) => {
 *     HomeScreenAnalytics.onFilterApplied(filterType, filterValue);
 *     // Your existing logic
 * };
 */
