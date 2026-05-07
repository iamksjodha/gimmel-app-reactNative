// firebaseHelper.js

// import analytics from '@react-native-firebase/analytics';
// import crashlytics from '@react-native-firebase/crashlytics';

const FirebaseHelper = {
  /** --------------------
   * 🔹 ANALYTICS METHODS
   --------------------- */

  // Log screen view
  logScreenView: async (screenName) => {
    // Firebase disabled for iOS
    console.log('Firebase Analytics disabled - Screen view:', screenName);
  },

  // Log custom event
  logEvent: async (eventName, params = {}) => {
    // Firebase disabled for iOS
    console.log('Firebase Analytics disabled - Event:', eventName, params);
  },

  // Set user ID for analytics
  setUserId: async (userId) => {
    // Firebase disabled for iOS
    console.log('Firebase Analytics disabled - Set user ID:', userId);
  },

  // Set user properties for analytics
  setUserProperties: async (properties = {}) => {
    // Firebase disabled for iOS
    console.log('Firebase Analytics disabled - Set user properties:', properties);
  },

  /** ------------------------
   * 🔹 CRASHLYTICS METHODS
   -------------------------- */

  // Manually log a non-fatal error
  logError: async (error) => {
    // Firebase disabled for iOS
    console.log('Firebase Crashlytics disabled - Log error:', error);
  },

  // Log a custom message
  logMessage: (message) => {
    // Firebase disabled for iOS
    console.log('Firebase Crashlytics disabled - Log message:', message);
  },

  // Set user ID for crashlytics
  setCrashUserId: async (userId) => {
    // Firebase disabled for iOS
    console.log('Firebase Crashlytics disabled - Set user ID:', userId);
  },

  // Set global error handler (should be called in App.js or index.js)
  setGlobalErrorHandler: () => {
    // Firebase disabled for iOS
    console.log('Firebase Crashlytics disabled - Global error handler not set');
  },
};

export default FirebaseHelper;
