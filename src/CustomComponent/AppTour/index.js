import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Dimensions,
    StyleSheet,
    Animated,
    ScrollView,
    StatusBar,
    Platform,
    InteractionManager,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import colors from '../../CommonStyleSheet/Color';

// Import analytics helpers for tracking
import { trackButtonClick, trackScreenView } from '../../utils/analyticsHelper';
import { trackEvent } from '../../utils/mixpanelHelper';

// Import SVG components
import HomeScreenOnboardSVG from '../../Assets/Images/AppTour/homeOnboard.svg';
import WelcomeIconSVG from '../../Assets/Images/AppTour/welcomeIcon.svg';
import HomeScreenSVG from '../../Assets/Images/AppTour/Home.svg';
import EngagementSVG from '../../Assets/Images/AppTour/Engagement.svg';
import SearchHistorySVG from '../../Assets/Images/AppTour/searchHistory.svg';
import FilterSVG from '../../Assets/Images/AppTour/Filter.svg';
import FilterUseSVG from '../../Assets/Images/AppTour/filterUse.svg';
import QuizSVG from '../../Assets/Images/AppTour/Quiz.svg';
import MyLibSVG from '../../Assets/Images/AppTour/MyLib.svg';
import RequestSVG from '../../Assets/Images/AppTour/Request.svg';
import Save from '../../Assets/Images/AppTour/saveAndShare.svg';
import Video from '../../Assets/Images/AppTour/videoSummary.svg';

const { width, height } = Dimensions.get('window');

// AsyncStorage key for tracking app tour completion
const APP_TOUR_COMPLETED_KEY = 'app_tour_completed';
const APP_TOUR_SHOWN_KEY = 'app_tour_shown';

// Utility functions for app tour management
export const AppTourUtils = {
    // Check if app tour has been completed
    isAppTourCompleted: async () => {
        try {
            const tourCompleted = await AsyncStorage.getItem(APP_TOUR_COMPLETED_KEY);
            return tourCompleted === 'true';
        } catch (error) {
            console.error('Error checking app tour completion:', error);
            return false;
        }
    },

    // Mark app tour as completed
    markAppTourCompleted: async () => {
        try {
            await AsyncStorage.setItem(APP_TOUR_COMPLETED_KEY, 'true');
            return true;
        } catch (error) {
            console.error('Error marking app tour as completed:', error);
            return false;
        }
    },

    // Reset app tour (useful for testing)
    resetAppTour: async () => {
        try {
            await AsyncStorage.removeItem(APP_TOUR_COMPLETED_KEY);
            return true;
        } catch (error) {
            console.error('Error resetting app tour:', error);
            return false;
        }
    },

    // Force show app tour (useful for testing)
    forceShowAppTour: async () => {
        try {
            await AsyncStorage.removeItem(APP_TOUR_COMPLETED_KEY);
            return true;
        } catch (error) {
            console.error('Error forcing app tour to show:', error);
            return false;
        }
    }
};

const tourSteps = [
    {
        id: 'category',
        title: 'Explore by category',
        description: `Browse content by age group or topic. A quick way to dive into what's most relevant for you.`,
        screen: 'Home',
        positions: [
            { x: 10, y: 100, width: width - 20, height: 160 },
            // { x: 20, y: 280, width: width - 40, height: 120 }
        ],
        highlights: ['Category', 'SubCategory'],
    },
    {
        id: 'engagement',
        title: 'See how engaging videos are',
        description: 'Check the engagement score on each video to pick the most effective and impactful ones.',
        screen: 'engagement',
        positions: [
            { x: 10, y: 50, width: width - 60, height: 0 },
            { x: 20, y: 480, width: width - 40, height: 10 }
        ],
        highlights: ['engagementRating', 'engagementDetails'],
    },
    {
        id: 'searchHistory',
        title: 'Quickly find relevant content',
        description: 'Use the search bar to explore specific topics or revisit recent videos. Smart suggestions speed up your search.',
        screen: 'searchHistory',
        positions: [
            // { x: 10, y: 100, width: width - 20, height: 100 },
            { x: 10, y: 10, width: width - 20, height: height - 250 }
        ],
        highlights: ['filterOptions', 'applyButton'],
    },
    {
        id: 'filter',
        title: 'Filter in the content',
        description: 'Find the multi-level filtering feature on the right of the search bar.',
        screen: 'filter',
        positions: [
            { x: 20, y: 20, width: width - 40, height: 100 },
            // { x: 20, y: 480, width: width - 40, height: 100 }
        ],
        highlights: ['filterOptions', 'applyButton'],
    },
    {
        id: 'filterUse',
        title: 'Refine your results',
        description: `Filter videos by topic, age, \nengagement, or difficulty to match \nyour exact needs.`,
        screen: 'filterUse',
        positions: [
            { x: 20, y: 10, width: width - 40, height: 600 },
            // { x: 20, y: 300, width: width - 40, height: 60 }
        ],
        highlights: ['filterUsage', 'filterResults'],
    },
    {
        id: 'videoSummary',
        title: 'Video Summary at a Glance',
        description: 'Quickly preview what a video is about including topic, subject, and relevance without needing to watch it.',
        screen: 'videoSummary',
        positions: [
            { x: 20, y: 200, width: width - 40, height: 150 },
        ],
        highlights: ['videoSummary', 'previewContent'],
    },
    {
        id: 'quiz',
        title: 'Get tailored learning materials',
        description: 'Generate quizzes and discussions based on each video to reinforce learning in a personalized way.',
        screen: 'Quiz',
        positions: [
            { x: 20, y: 50, width: width - 40, height: 100 },
            // { x: 20, y: 470, width: width - 40, height: 100 }
        ],
        highlights: ['quizContent', 'quizButton'],
    },
    {
        id: 'saveShare',
        title: 'Save & share anywhere',
        description: 'Download quizzes and additional materials as PDFs to print and share with others.',
        screen: 'saveShare',
        positions: [
            { x: 20, y: 300, width: width - 40, height: 120 },
        ],
        highlights: ['downloadPdf', 'shareMaterials'],
    },
    {
        id: 'myLib',
        title: 'Save your favorite content',
        description: 'Bookmark videos to your library so you can find and use them again anytime.',
        screen: 'MyLib',
        positions: [
            { x: 20, y: 10, width: width - 40, height: 300 },
            // { x: 20, y: 420, width: width - 40, height: 80 }
        ],
        highlights: ['videoList', 'saveButton'],
    },
    {
        id: 'request',
        title: 'Request custom materials',
        description: 'Can\'t find what you need? Submit a request and we\'ll create content tailored to your needs.',
        screen: 'Request',
        positions: [
            { x: 20, y: 10, width: width - 40, height: 250 },
            // { x: 20, y: 420, width: width - 40, height: 100 }
        ],
        highlights: ['requestForm', 'submitButton'],
    },
];

const AppTourScreen = () => {
    const navigation = useNavigation();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [isReady, setIsReady] = useState(false);
    const [showWelcomeModal, setShowWelcomeModal] = useState(true); // Show welcome modal first
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const positionAnim = useRef(new Animated.Value(1)).current; // Start at 1 for immediate visibility
    const welcomeModalAnim = useRef(new Animated.Value(0)).current;

    // Defer heavy rendering until after interactions on Android to avoid black frame
    useEffect(() => {
        if (Platform.OS === 'android') {
            // Shorter delay for Android to ensure proper rendering
            const timer = setTimeout(() => {
                setIsReady(true);
            }, 50);

            return () => clearTimeout(timer);
        } else {
            setIsReady(true);
        }
    }, []);

    useEffect(() => {
        // Start welcome modal animation when screen mounts
        if (Platform.OS === 'android') {
            // Ensure modal is visible immediately on Android
            welcomeModalAnim.setValue(1);
            // Then animate with a subtle effect
            Animated.timing(welcomeModalAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: false, // Use JS driver for Android
            }).start();
        } else {
            // iOS - use native driver for better performance
            Animated.spring(welcomeModalAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }).start();
        }

        // Track welcome modal screen view in both platforms
        const trackWelcomeModal = async () => {
            try {
                // Firebase GA4
                await trackScreenView('Welcome_Modal');
            } catch { }

            try {
                // Mixpanel
                await trackEvent('App_Tour_Welcome_Shown', {
                    screen_name: 'Welcome_Modal',
                    action: 'welcome_modal_displayed'
                });
            } catch { }
        };

        trackWelcomeModal();
    }, []);

    useEffect(() => {
        // Start tour animations when welcome modal is dismissed
        if (!showWelcomeModal) {
            if (Platform.OS === 'android') {
                // Simpler animations for Android to avoid black screen issues
                Animated.parallel([
                    Animated.timing(fadeAnim, {
                        toValue: 1,
                        duration: 100, // Longer duration for Android
                        useNativeDriver: false, // Use JS driver for Android
                    }),
                    Animated.timing(scaleAnim, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: false,
                    }),
                ]).start();
            } else {
                // iOS - use native driver for better performance
                Animated.parallel([
                    Animated.timing(fadeAnim, {
                        toValue: 1,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                    Animated.spring(scaleAnim, {
                        toValue: 1,
                        tension: 50,
                        friction: 7,
                        useNativeDriver: true,
                    }),
                ]).start();
            }
        }
    }, [showWelcomeModal]);

    // Add position transition when step changes
    useEffect(() => {
        if (!showWelcomeModal) {
            // Reset position animation to 0, then animate to 1
            positionAnim.setValue(0);
            Animated.timing(positionAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }).start();
        }

        // No automatic cleanup - tour should only be closed by user action
        return () => {
            console.log('🧹 AppTour step change - no automatic cleanup');
        };
    }, [currentStepIndex, showWelcomeModal]);

    const handleStartTour = async () => {
        // Track start tour button click in both platforms
        try {
            // Firebase GA4
            await trackButtonClick('Start_Tour', 'Welcome_Modal');
        } catch { }

        try {
            // Mixpanel
            await trackEvent('App_Tour_Started', {
                screen_name: 'Welcome_Modal',
                button_name: 'Start_Tour',
                action: 'tour_initiated'
            });
        } catch { }

        setShowWelcomeModal(false);
        // Reset animations for tour start
        fadeAnim.setValue(0);
        scaleAnim.setValue(0.8);
    };

    const handleNext = () => {
        if (currentStepIndex < tourSteps.length - 1) {
            const nextStep = currentStepIndex + 1;
            setCurrentStepIndex(nextStep);
        } else {
            handleComplete();
        }
    };

    const handlePrevious = () => {
        if (currentStepIndex > 0) {
            const prevStep = currentStepIndex - 1;
            setCurrentStepIndex(prevStep);
        }
    };

    const handleSkip = async () => {
        // Track skip button click in both platforms
        try {
            // Firebase GA4
            await trackButtonClick('Skip_Tour', 'Welcome_Modal');
        } catch { }

        try {
            // Mixpanel
            await trackEvent('App_Tour_Skipped', {
                screen_name: 'Welcome_Modal',
                button_name: 'Skip_Tour',
                action: 'tour_skipped',
                tour_step: 'welcome'
            });
        } catch { }

        try {
            // Set the tour shown flag to 'false' and remove first install flag
            await AsyncStorage.setItem(APP_TOUR_SHOWN_KEY, 'false');
            console.log('⏭️ Tour skipped - flags updated, tour will not show again');
            // Reset navigation to TabNavigation Home screen
            navigation.reset({
                index: 0,
                routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
            });
        } catch (error) {
            console.error('Error setting tour flag:', error);
            // Fallback navigation
            navigation.reset({
                index: 0,
                routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
            });
        }
    };

    const handleComplete = async () => {
        try {
            // Set the tour shown flag to 'false' and remove first install flag
            await AsyncStorage.setItem(APP_TOUR_SHOWN_KEY, 'false');
            console.log('✅ Tour completed - flags updated, tour will not show again');
            // Reset navigation to TabNavigation Home screen
            navigation.reset({
                index: 0,
                routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
            });
        } catch (error) {
            console.error('Error setting tour flag:', error);
            // Fallback navigation
            navigation.reset({
                index: 0,
                routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
            });
        }
    };

    // Function to get popup position based on step index with smart positioning
    const getPopupPosition = (stepIndex, combinedArea) => {
        // Get position data from tourSteps array
        const currentStepData = tourSteps[stepIndex];
        const positions = currentStepData?.positions || [];

        if (positions.length === 0) {
            // Fallback positioning if no positions available
            return { top: height / 2 - 100, left: 20, right: 20, maxWidth: width - 40 };
        }

        // Use the first position from the positions array
        const firstPosition = positions[0];
        const highlightTop = firstPosition.y;
        const highlightBottom = firstPosition.y + firstPosition.height;
        const highlightHeight = firstPosition.height;

        // Calculate available space above and below the highlight
        const spaceAbove = highlightTop;
        const spaceBelow = height - highlightBottom;

        // Determine optimal positioning based on available space and content
        let popupPosition = {};

        if (stepIndex === 6) { // saveShare - position at 1/3 of screen
            popupPosition = {
                top: height / 4,
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 8) { // MyLib - position at bottom to avoid overlapping content
            popupPosition = {
                bottom: 30,
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 9) { // Request - position at bottom for form visibility
            popupPosition = {
                bottom: 50,
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 7) { // Quiz - position above content to show quiz elements
            popupPosition = {
                bottom: 300,
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 3) { // searchHistory - position at top to show search functionality
            popupPosition = {
                top: 120,
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 5) { // filterUse - position above content to show filter options
            popupPosition = {
                bottom: 120,
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 0) { // category - position below category area
            popupPosition = {
                top: Math.max(120, highlightBottom + 50),
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 1) { // engagement - position below engagement area
            popupPosition = {
                top: Math.max(110, highlightBottom + 20),
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 2) { // filter - position below filter area
            popupPosition = {
                top: Math.max(120, highlightBottom + 20),
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else if (stepIndex === 4) { // videoSummary - position below video area
            popupPosition = {
                top: Math.max(120, highlightBottom + 0),
                left: 20,
                right: 20,
                maxWidth: width - 40,
            };
        } else {
            // Default positioning - above highlight if space below is limited
            if (spaceBelow < 200) {
                popupPosition = {
                    bottom: Math.max(120, height - highlightTop + 20),
                    left: 20,
                    right: 20,
                    maxWidth: width - 40,
                };
            } else {
                popupPosition = {
                    top: Math.max(120, highlightBottom + 20),
                    left: 20,
                    right: 20,
                    maxWidth: width - 40,
                };
            }
        }

        console.log(`Step ${stepIndex} positioning:`, popupPosition, 'highlight:', { top: highlightTop, bottom: highlightBottom, height: highlightHeight });
        return popupPosition;
    };

    const currentStepData = tourSteps[currentStepIndex];

    // Calculate combined area for multiple highlights
    const getCombinedArea = (positions) => {
        if (!positions || positions.length === 0) return { x: 0, y: 0, width: 0, height: 0 };

        const minX = Math.min(...positions.map(p => p.x));
        const minY = Math.min(...positions.map(p => p.y));
        const maxX = Math.max(...positions.map(p => p.x + p.width));
        const maxY = Math.max(...positions.map(p => p.y + p.height));

        return {
            x: minX,
            y: minY,
            width: maxX - minX,
            height: maxY - minY
        };
    };

    const combinedArea = getCombinedArea(currentStepData.positions);

    // Show a loading state until ready on Android to avoid black flash
    if (!isReady) {
        return (
            <View style={styles.loadingContainer}>
                <View style={styles.loadingContent}>
                    <Text style={styles.loadingText}>Loading...</Text>
                </View>
            </View>
        );
    }

    // Function to get background SVG based on screen
    const getBackgroundSVG = (screen) => {
        const commonProps = { width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid slice' };
        switch (screen) {
            case 'Home':
                return <HomeScreenSVG {...commonProps} />;
            case 'engagement':
                return <EngagementSVG {...commonProps} />;
            case 'searchHistory':
                return <SearchHistorySVG {...commonProps} />;
            case 'filter':
                return <FilterSVG {...commonProps} />;
            case 'filterUse':
                return <FilterUseSVG {...commonProps} />;
            case 'videoSummary':
                return <Video {...commonProps} />; // Using HomeScreenSVG for videoSummary
            case 'Quiz':
                return <QuizSVG {...commonProps} />;
            case 'saveShare':
                return <Save {...commonProps} />; // Using HomeScreenSVG for saveShare
            case 'MyLib':
                return <MyLibSVG {...commonProps} />;
            case 'Request':
                return <RequestSVG {...commonProps} />;
            default:
                return null;
        }
    };

    // Show welcome modal if it's the first time
    if (showWelcomeModal) {
        return (
            <View style={styles.screenContainer}>
                <StatusBar
                    backgroundColor={Platform.OS === 'android' ? '#ffffff' : 'transparent'}
                    barStyle={Platform.OS === 'android' ? 'dark-content' : 'light-content'}
                    translucent={Platform.OS !== 'android'}
                />

                {/* Background SVG - HomeScreenOnboard for welcome */}
                <View style={styles.backgroundImage} pointerEvents="none">
                    <HomeScreenOnboardSVG width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
                </View>

                {/* Welcome Modal */}
                {Platform.OS === 'android' ? (
                    <View style={styles.welcomeModal}>
                        {/* Cross button for skip */}
                        <TouchableOpacity style={styles.crossButton} onPress={handleSkip}>
                            <Text style={styles.crossButtonText}>✕</Text>
                        </TouchableOpacity>

                        {/* Welcome content */}
                        <View style={styles.welcomeContent}>
                            {/* Icon */}
                            <WelcomeIconSVG />
                            <View style={styles.welcomeContentContainer}>
                                {/* Title */}
                                <Text style={styles.welcomeTitle}>Welcome to Gimmel!</Text>

                                {/* Description */}
                                <Text style={styles.welcomeDescription}>
                                    Take a quick tour and see how Gimmel works!
                                </Text>
                            </View>
                            {/* Start Tour button */}
                            <TouchableOpacity style={styles.startTourButton} onPress={handleStartTour}>
                                <Text style={styles.startTourButtonText}>Start Tour</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <Animated.View
                        style={[
                            styles.welcomeModal,
                            {
                                opacity: welcomeModalAnim,
                                transform: [
                                    {
                                        scale: welcomeModalAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [0.8, 1]
                                        })
                                    }
                                ]
                            }
                        ]}
                    >
                        {/* Cross button for skip */}
                        <TouchableOpacity style={styles.crossButton} onPress={handleSkip}>
                            <Text style={styles.crossButtonText}>✕</Text>
                        </TouchableOpacity>

                        {/* Welcome content */}
                        <View style={styles.welcomeContent}>
                            {/* Icon */}
                            <WelcomeIconSVG />
                            <View style={styles.welcomeContentContainer}>
                                {/* Title */}
                                <Text style={styles.welcomeTitle}>Welcome to Gimmel!</Text>

                                {/* Description */}
                                <Text style={styles.welcomeDescription}>
                                    Take a quick tour and see how Gimmel works!
                                </Text>
                            </View>
                            {/* Start Tour button */}
                            <TouchableOpacity style={styles.startTourButton} onPress={handleStartTour}>
                                <Text style={styles.startTourButtonText}>Start Tour</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                )}
            </View>
        );
    }

    if (!currentStepData) return null;

    return (
        <View style={styles.screenContainer}>
            <StatusBar
                backgroundColor={Platform.OS === 'android' ? '#ffffff' : 'transparent'}
                barStyle={Platform.OS === 'android' ? 'dark-content' : 'light-content'}
                translucent={Platform.OS !== 'android'}
            />

            {/* Background SVG - changes with steps */}
            {getBackgroundSVG(currentStepData.screen) && (
                <View style={styles.backgroundImage} pointerEvents="none">
                    {getBackgroundSVG(currentStepData.screen)}
                </View>
            )}

            <View style={styles.container} pointerEvents="box-none">
                {/* Blur overlay and highlight cutout commented out - not in use */}

                {/* Tour popup - dynamic positioning with smooth transitions */}
                {Platform.OS === 'android' ? (
                    <View
                        style={[
                            styles.popup,
                            getPopupPosition(currentStepIndex, combinedArea),
                        ]}
                        onLayout={() => {
                            console.log('Android Tour popup layout - step:', currentStepIndex);
                        }}
                    >
                        <View style={styles.popupContent}>
                            <Text style={styles.popupTitle}>{currentStepData.title}</Text>
                            <Text style={styles.popupDescription}>{currentStepData.description}</Text>

                            {/* Step indicator */}
                            <View style={styles.stepIndicator}>
                                {tourSteps.map((_, index) => (
                                    <View
                                        key={index}
                                        style={[
                                            styles.stepDot,
                                            index === currentStepIndex && styles.stepDotActive,
                                        ]}
                                    />
                                ))}
                            </View>

                            {/* Action buttons */}
                            <View style={styles.buttonContainer}>
                                <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                                    <Text style={styles.skipButtonText}>Skip</Text>
                                </TouchableOpacity>

                                <View style={styles.navigationButtons}>
                                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                                        <Text style={styles.nextButtonText}>
                                            {currentStepIndex === tourSteps.length - 1 ? 'Finish' : 'Next'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>
                ) : (
                    <Animated.View
                        style={[
                            styles.popup,
                            {
                                opacity: fadeAnim,
                                ...getPopupPosition(currentStepIndex, combinedArea),
                                // Add smooth position transition
                                transform: [
                                    { scale: scaleAnim },
                                    {
                                        translateY: positionAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: currentStepIndex % 2 === 0 ? [-20, 0] : [20, 0], // Slide down for top, slide up for bottom
                                        })
                                    }
                                ],
                            },
                        ]}
                        onLayout={() => {
                            console.log('iOS Tour popup layout - step:', currentStepIndex, 'opacity:', fadeAnim, 'scale:', scaleAnim);
                        }}
                    >
                        <View style={styles.popupContent}>
                            <Text style={styles.popupTitle}>{currentStepData.title}</Text>
                            <Text style={styles.popupDescription}>{currentStepData.description}</Text>

                            {/* Step indicator */}
                            <View style={styles.stepIndicator}>
                                {tourSteps.map((_, index) => (
                                    <View
                                        key={index}
                                        style={[
                                            styles.stepDot,
                                            index === currentStepIndex && styles.stepDotActive,
                                        ]}
                                    />
                                ))}
                            </View>

                            {/* Action buttons */}
                            <View style={styles.buttonContainer}>
                                <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                                    <Text style={styles.skipButtonText}>Skip</Text>
                                </TouchableOpacity>

                                <View style={styles.navigationButtons}>
                                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                                        <Text style={styles.nextButtonText}>
                                            {currentStepIndex === tourSteps.length - 1 ? 'Finish' : 'Next'}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Animated.View>
                )}
            </View >
        </View >
    );
};

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingContent: {
        padding: 20,
        borderRadius: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
    },
    loadingText: {
        fontSize: 16,
        color: colors.Primary,
        fontFamily: 'Manrope-Medium',
    },
    backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
    },
    container: {
        flex: 1,
        position: 'relative',
    },

    // Welcome Modal Styles
    welcomeModal: {
        position: 'absolute',
        bottom: Platform.OS === 'android' ? 0 : 0,
        left: Platform.OS === 'android' ? 0 : 0,
        right: Platform.OS === 'android' ? 0 : 0,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: Platform.OS === 'android' ? 20 : 8,
        zIndex: 9999,
    },
    crossButton: {
        position: 'absolute',
        top: 15,
        right: 15,
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    crossButtonText: {
        fontSize: 18,
        color: colors.Primary,
        fontWeight: 'bold',
    },
    welcomeContentContainer: {
        alignItems: 'flex-start',
        marginTop: 20
    },
    welcomeContent: {
        alignItems: 'center',
        paddingVertical: 50,
    },
    welcomeIcon: {
        marginBottom: 20,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: colors.Primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconText: {
        fontSize: 30,
    },
    welcomeTitle: {
        fontSize: 24,
        fontWeight: '800',
        fontFamily: 'Manrope-Bold',
        color: colors.Primary,
        marginVertical: 12,

    },
    welcomeDescription: {
        fontSize: 18,
        color: colors.Primary,
        fontFamily: 'Manrope-Regular',
        marginBottom: 30,
        lineHeight: 22,
    },
    startTourButton: {
        backgroundColor: colors.Orange,
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    startTourButtonText: {
        color: colors.White,
        fontSize: 18,
        fontWeight: '600',
        fontFamily: 'Manrope-Semibold',
    },

    highlight: {
        position: 'absolute',
        backgroundColor: 'transparent',
        // borderWidth: 1,
        borderColor: colors.Primary,
        borderRadius: 15, // Rectangular border to match rectangular cutout
        shadowColor: colors.Primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 10,
    },
    popup: {
        position: 'absolute',
        // bottom: 100,
        left: 20,
        right: 20,
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: Platform.OS === 'android' ? 20 : 8,
        zIndex: 9999,
    },
    popupContent: {

        // alignItems: 'center',
    },
    popupTitle: {
        fontSize: 20,
        fontWeight: '500',
        fontFamily: 'Manrope-Medium',
        color: colors.Primary,
        marginBottom: 8,
    },
    popupDescription: {
        fontSize: 16,
        color: colors.Primary,
        fontFamily: 'Manrope-Regular',
        lineHeight: 20,
        // marginBottom: 10,

    },
    stepIndicator: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    stepDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.border,
        marginHorizontal: 4,
    },
    stepDotActive: {
        backgroundColor: colors.primary,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    skipButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        width: '49%',
        alignItems: 'center',
        justifyContent: 'center',
    },

    skipButtonText: {
        color: colors.Primary,
        fontSize: 16,
        fontFamily: 'Manrope-Semibold',
    },
    nextButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        backgroundColor: colors.Primary,
        backgroundColor: colors.Orange,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',

    },
    nextButtonText: {
        color: colors.White,
        fontSize: 16,
        fontWeight: '600',

    },
    navigationButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '49%',
    },
});

// Legacy wrapper component - no longer needed since we're using a screen approach
export const AppTourWrapper = ({
    onClose,
    onComplete,
    currentStep = 0,
    onStepChange,
    children
}) => {
    return <>{children}</>;
};

export default AppTourScreen; 