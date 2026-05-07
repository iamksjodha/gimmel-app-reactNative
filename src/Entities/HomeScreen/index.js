import React, { useCallback, useEffect, useState, useRef } from 'react';
import { Box, FlatList, Input, Modal, ScrollView, Stack, Text, TextArea, View, VStack } from 'native-base';
import { SafeAreaView, TouchableOpacity, RefreshControl, ImageBackground, KeyboardAvoidingView, Modal as MobileModal, StatusBar, ActivityIndicator, Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import FastImage from 'react-native-fast-image';
import { Animated } from 'react-native';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import VideoCard from '../../CustomComponent/VideoCard';
import CustomHeader from '../../CustomComponent/CustomHeader';
import CustomButton from '../../CustomComponent/CustomButton';
import GimmelIcon from '../../Assets/Images/Gimmel-Icon.svg';
import SearchIcon from '../../Assets/Images/Search-Icon.svg';
import DwonIcon from '../../Assets/Images/Dropdwon-Icon.svg';
import DUpIcon from '../../Assets/Images/DropUp-Icon.svg';
import MenuCardIcon from '../../Assets/Images/MenuCard-Icon.svg';
import RemoveIcon from '../../Assets/Images/Remove-Icon.svg';
import SummaryIcon from '../../Assets/Images/Summary-Icon.svg';
import SaveIcon from '../../Assets/Images/Save-Icon.svg';
import SavedIcon from '../../Assets/Images/savedVideo.svg';
import NotIcon from '../../Assets/Images/Not-Icon.svg';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import SelectIcon from '../../Assets/Images/Select-Icon.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';
import { HomeSkelton } from '../../CustomComponent/Skelton/HomeSkelton';
import ToggleSwitch from 'toggle-switch-react-native';
import SwitchSelector from 'react-native-switch-selector';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { Radio } from 'native-base';
import Xicon from '../../Assets/Images/XiconWhite.svg';
import MoreLike from "../../Assets/Images/MoreLikeIcon.svg"
import NotIntIcon from "../../Assets/Images/NotInterestedIcon.svg"
import YearsFirest from "../../Assets/Images/13Years.svg"
import YearsSeccond from "../../Assets/Images/18Years.svg"
import Ongo from "../../Assets/Images/ongo.svg";

import Alcohole from "../../Assets/Images/Alcohol.svg"
import { formatTime } from '../../helper/calculateMonthAgo';
import { ProfileInfoContext } from '../../Context/ProfileContext';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CategorySkelton } from '../../CustomComponent/Skelton/CategorySkelton';
import { SinglelineSkelton } from '../../CustomComponent/Skelton/SingleLineSkelton';
import useHideOnScroll from '../../hooks/useHideOnScroll';
import { trackEvent } from '../../utils/mixpanelHelper';


const menuItem = [
    { id: 1, text: '13+ years', img: <YearsFirest /> },
    { id: 2, text: '15+ years', img: <YearsSeccond /> },
    { id: 3, text: 'Alcohol issues', img: <Alcohole /> },
];

const HEADER_HEIGHT = 50; // adjust to your header height
const TABBAR_HEIGHT = 70; // adjust to your tab bar height

const HomeScreen = ({ onScrollYChange, skeltonShow, onTabBarAnimChange, onTabBarTranslateYChange, getPost, loadingCategory, categoryVideo, setPage, firstLoad, pullToRefresh, handleGetPost, setPullToRefresh, handleNotIntrested, substance, behaviouralConcepts, mentalHealth, neuroScience, socialIssues, handleInterestFilter, handleLoadMore, sliderData, handleSearchCont, handleNavigateSearch, handleNavigateVideo, loading, noData, handleNavigateSave, handleNotInterestedTopic, handleSaveIntrest, topicPost, handleMoreLike, handleCateories, handleGetCategories, value1, value2, value3, setValue1, setValue2, setValue3, handleRemoveSuggation, interest }) => {
    const [selectedItem, setSelectedItem] = useState(null);
    const [threeDotItem, setThreeDotItem] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [fullSummaryModel, setFullSummaryModel] = useState(false)
    const [sliderModel, setSliderModel] = useState(false)
    const [selectedSubstance, setSelectedSubstance] = useState([]);
    const [selectedHealth, setSelectedHealth] = useState([]);
    const [selectedneuroscience, setSelectedneuroscience] = useState([]);
    const [selectSocialIssue, setSelectSocialIssue] = useState([]);
    const [selectBehavirolConcenpt, setSelectBehavirolConcenpt] = useState([]);
    const [expandedSection, setExpandedSection] = useState(true);
    const [healthSection, sethealthSection] = useState(false);
    const [neuroscienceSection, setNeuroscienceSection] = useState(false);
    const [socialIssue, setSocialIssue] = useState(false);
    const [behavirolConceptDropdown, setBehavirolConceptDropdown] = useState(false);
    const [interestsDescription, setInterestsDescription] = useState("")
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [value, setValue] = useState(null);
    const [isOn, setIsOn] = useState(false);
    const [sliderValue, setSliderValue] = useState(10);
    const [selectedValue, setSelectedValue] = useState('');
    const [chips, setChips] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [selectedAgeRequirement, setSelectedAgeRequirement] = useState(null);
    const [engagementRate, setEngagementRate] = useState(null)
    const [open, setOpen] = useState(false);
    const [datePublished, setDatePublished] = useState(null)
    const [primaryAudience, setPrimaryAudience] = useState(null)
    const [filterModel, setFilterModel] = useState(false)
    const [showSummary, setShowSummary] = useState("")
    const [refreshing, setRefreshing] = useState(false);
    const [showContent, setShowContent] = useState(true);
    const [hasChanges, setHasChanges] = useState(false);
    const [wordCount, setWordCount] = useState(0);
    const maxWords = 60;
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);
    const [showOnboardingReminder, setShowOnboardingReminder] = useState(false);

    const [ProfileInfoState] = React.useContext(ProfileInfoContext);
    const navigation = useNavigation();

    // Determine if onboarding is complete
    const isOnboardingComplete = !!(ProfileInfoState && ProfileInfoState[0]?.isOnboarding);

    const { headerAnim, tabBarAnim, handleScroll } = useHideOnScroll({ headerHeight: 50, tabBarHeight: 60 });

    useFocusEffect(
        React.useCallback(() => {
            if (onTabBarAnimChange && tabBarAnim) {
                onTabBarAnimChange(tabBarAnim);
            }
        }, [onTabBarAnimChange, tabBarAnim])
    );

    useEffect(() => {
        if (onScrollYChange) {
            onScrollYChange(headerAnim);
        }
    }, [onScrollYChange, headerAnim]);

    useEffect(() => {
        if (onTabBarTranslateYChange) {
            onTabBarTranslateYChange(tabBarAnim);
        }
    }, [onTabBarTranslateYChange, tabBarAnim]);

    useEffect(() => {
        setIsButtonDisabled(
            selectedSubstance.length === 0 &&
            selectedHealth.length === 0 &&
            selectedneuroscience.length === 0 &&
            selectSocialIssue.length === 0 &&
            selectBehavirolConcenpt.length === 0 &&
            (!interestsDescription || interestsDescription.trim().length === 0)
        );
    }, [selectedSubstance, selectedHealth, selectedneuroscience, selectSocialIssue, selectBehavirolConcenpt, interestsDescription]);

    useEffect(() => {
        // Check if onboarding reminder has been shown this session
        const checkOnboardingReminder = async () => {
            const shown = await AsyncStorage.getItem('onboardingReminderShown');
            if (!shown) {
                setShowOnboardingReminder(true);
                await AsyncStorage.setItem('onboardingReminderShown', 'true');
            } else {
                setShowOnboardingReminder(false);
            }
        };
        if (!isOnboardingComplete) {
            checkOnboardingReminder();
        }
    }, [isOnboardingComplete]);


    const handleItemId = (item) => {
        setSelectedItem(item?._id);
        setThreeDotItem(item);
        setShowSummary(item?.description)
        // setVideoSave(item)
    };
    const toggleDropdown = (id) => {
        setSelectedItem(selectedItem === id ? null : id);
    };

    const handleItemSlider = (item) => {
        handleGetCategories(item?.category)
    };

    const loadMoreData = async () => {

        handleLoadMore();

    };
    const filtered = categoryVideo?.filter(item => item.posts.length > 0).slice(0, 5);
    const clear = () => {
        setSelectedSubstance("")
        setSelectedHealth("")
        setSelectedneuroscience("")
        setSelectSocialIssue("")
        setInterestsDescription('')
    }

    const handleSelectSubstance = (topic) => {
        if (selectedSubstance.includes(topic)) {
            setSelectedSubstance(selectedSubstance.filter(item => item !== topic));
        } else {
            setSelectedSubstance([...selectedSubstance, topic]);
        }
    };

    const handleSelectHealth = (health) => {
        if (selectedHealth.includes(health)) {
            setSelectedHealth(selectedHealth.filter(item => item !== health));
        } else {
            setSelectedHealth([...selectedHealth, health]);
        }
    };

    const handleSelectNeuroscience = (neuro) => {
        if (selectedneuroscience.includes(neuro)) {
            setSelectedneuroscience(selectedneuroscience.filter(item => item !== neuro));
        } else {
            setSelectedneuroscience([...selectedneuroscience, neuro]);
        }
    };

    const handleSelectSocialIssue = (social) => {
        if (selectSocialIssue.includes(social)) {
            setSelectSocialIssue(selectSocialIssue.filter(item => item !== social));
        } else {
            setSelectSocialIssue([...selectSocialIssue, social]);
        }
    };
    const handleSelectBehavirolIssue = (behave) => {
        if (selectBehavirolConcenpt.includes(behave)) {
            setSelectBehavirolConcenpt(selectBehavirolConcenpt.filter(item => item !== social));
        } else {
            setSelectBehavirolConcenpt([...selectBehavirolConcenpt, social]);
        }
    };

    const isTopicSelected = (topic) => selectedSubstance.includes(topic);
    const isHealthSelected = (health) => selectedHealth.includes(health);
    const isNeuro = (neuro) => selectedneuroscience.includes(neuro);
    const isSocialIssue = (social) => selectSocialIssue.includes(social);
    const isBehavirolIssue = (behave) => selectBehavirolConcenpt.includes(behave);


    const renderFooter = () => {
        return (
            <View style={{ marginVertical: '2%', paddingHorizontal: 5 }}>
                {[1, 2, 3, 4, 5, 6].map(item => (
                    <HomeSkelton
                        key={item}
                        style={{ width: '100%', margin: '1.5%', height: 200, }}
                    />
                ))}
            </View>
        );
    };

    const options = [
        { label: '6-8', value: '6-8', testID: 'switch-one', accessibilityLabel: 'switch-one' },
        { label: '8-10', value: '8-10', testID: 'switch-one-thirty', accessibilityLabel: 'switch-one-thirty' },
        { label: '10-13', value: '10-13', testID: 'switch-two', accessibilityLabel: 'switch-two' },
        { label: '13+', value: '13+', testID: 'switch-two-thirty', accessibilityLabel: 'switch-two-thirty' },
        { label: '16+', value: '16+', testID: 'switch-three', accessibilityLabel: 'switch-three' },
        { label: '18+', value: '18+', testID: 'switch-two-three', accessibilityLabel: 'switch-two-three' },
    ];

    const Engagement = [
        { label: '10', value: '10', testID: '10', accessibilityLabel: '10' },
        { label: '9', value: '9', testID: '9', accessibilityLabel: '9' },
        { label: '8', value: '8', testID: '8', accessibilityLabel: '8' },
        { label: '7', value: '7', testID: '7', accessibilityLabel: '7' },
    ];

    const Day = [
        { label: 'Today', value: 'Today', testID: 'Today', accessibilityLabel: 'Today' },
        { label: 'This Week', value: 'ThisWeek', testID: 'ThisWeek', accessibilityLabel: 'ThisWeek' },
        { label: 'This Month', value: 'ThisMonth', testID: 'ThisMonth', accessibilityLabel: 'ThisMonth' },
        { label: 'This Year', value: 'ThisYear', testID: 'ThisYear', accessibilityLabel: 'ThisYear' },
    ];

    const teachingOptions = ['10-20 minutes', '20-40 minutes', 'More than 40 minutes',
    ];

    const Audience = [
        { label: 'Student', value: 'Student', testID: 'Student', accessibilityLabel: 'Student' },
        { label: 'Parents', value: 'Parents', testID: 'Parents', accessibilityLabel: 'Parents' },
        { label: 'School staff', value: 'Schoolstaff', testID: 'Schoolstaff', accessibilityLabel: 'Schoolstaff' },
    ];

    const addChip = () => {
        if (inputValue.trim() !== '') {
            setChips([...chips, inputValue]);
            try { trackEvent('Home_Filter_Clicked', { screen_name: 'Home', button_name: 'Filter', filter_value: inputValue }); } catch { }
            setInputValue('');
        }
    };

    const removeChip = (index) => {
        const newChips = chips.filter((_, i) => i !== index);
        try { trackEvent('Home_Filter_Clicked', { screen_name: 'Home', button_name: 'Filter', filter_value: chips[index] }); } catch { }
        setChips(newChips);
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setPage(1);
        setPullToRefresh(!pullToRefresh);
        handleGetPost(1)
        setRefreshing(false);
    }, []);


    const handleTextChange = (value) => {
        const words = value.trim().split(/\s+/).filter(Boolean); // Filter out empty strings
        const currentWordCount = words.length;
        if (currentWordCount <= maxWords) {
            setInterestsDescription(value);
            setWordCount(currentWordCount)
        }
    };

    const handleTeacherInterest = (intrest) => {
        console.log(intrest, "intrest")
        navigation.navigate('TabNavigation', {
            screen: 'Search',
            params: {
                screen: 'Search',
                params: { searchValue: intrest, refresh: true, flg: 'category' }
            }
        });
    }

    return (
        <>
            <SafeAreaView style={{ flex: 1, backgroundColor: colors.White }}>
                {/* Animated Header */}
                <Animated.View
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        transform: [{ translateY: headerAnim }],
                        zIndex: 1000, // Increased z-index to ensure it's above refresh control
                        height: HEADER_HEIGHT,
                        elevation: Platform.OS === 'android' ? 5 : 0, // Android elevation
                    }}
                >
                    <CustomHeader
                        GimmelIcon={GimmelIcon}
                        SideLogo={SearchIcon}
                        paddingVertical={15}
                        handleNavigateSearch={handleNavigateSearch}
                    />
                </Animated.View>
                <Animated.ScrollView
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            progressViewOffset={Platform.OS === 'android' ? HEADER_HEIGHT : HEADER_HEIGHT}
                            style={{ zIndex: 1 }}
                        />
                    }
                    style={[styles.safeArea, { zIndex: 1 }]}
                    contentContainerStyle={{
                        paddingTop: HEADER_HEIGHT,
                        minHeight: '100%'
                    }}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                >
                    {/* Onboarding Reminder UI */}
                    {!isOnboardingComplete && showOnboardingReminder && !loading && (
                        <View style={{ borderWidth: 1, borderColor: '#104E5B80', borderRadius: 10, backgroundColor: '#104E5B0D', padding: 20, margin: 16, marginBottom: 10 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 }}>
                                <View style={{ marginRight: 12, marginTop: 2 }}>
                                    {/* Rocket icon substitute, use emoji or SVG if available */}
                                    <Ongo />
                                    {/* <Text style={{ fontSize: 24 }}>🚀</Text> */}
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#155263', marginBottom: 4 }}>Don’t forget to complete the Onboarding!</Text>
                                    <Text style={{ color: '#155263', fontSize: 15 }}>Let us get to know you! Finish onboarding for smarter, more personalized recommendations.</Text>
                                </View>
                            </View>
                            <TouchableOpacity
                                style={{ backgroundColor: 'linear-gradient(90deg, #F58529 0%, #F76B1C 100%)', backgroundColor: '#F58529', borderRadius: 10, paddingVertical: 16, alignItems: 'center', marginTop: 8 }}
                                onPress={() => navigation.navigate('EducationSelect')}
                            >
                                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 17 }}>Continue onboarding</Text>
                            </TouchableOpacity>
                        </View>
                    )}



                    {loading ? (
                        <CategorySkelton style={{ width: '100%', margin: '1.5%', height: 100, }} />
                    ) : (
                        categoryVideo.length > 0 && (
                            <View style={{ ...styles.cateCon, marginTop: 0, paddingTop: 0 }}>
                                <Text style={styles.categoriesText}>Categories</Text>
                                <TouchableOpacity onPress={handleCateories}>
                                    <Text style={styles.seeFullCat}>See more</Text>
                                </TouchableOpacity>
                            </View>
                        )
                    )}
                    {!loading && <ScrollView
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        style={styles.scroll}
                    >
                        {filtered && filtered.map((item) =>
                        (
                            <TouchableOpacity
                                key={item.id || item?.category}
                                style={styles.cardCon}
                                onPress={() => handleItemSlider(item)}
                            >
                                <View style={{ width: "90%", height: "90%", borderRadius: 10, overflow: "hidden" }}>
                                    <ImageBackground source={{ uri: item?.posts[0]?.thumbnail }} style={styles.bgImage}>
                                        <View style={styles.innerCon}>

                                            <Text style={styles.categoryText}> {item?.category}</Text>


                                        </View></ImageBackground>
                                </View>
                            </TouchableOpacity>
                        )
                        )}
                    </ScrollView>}
                    {loading ? (
                        <SinglelineSkelton />
                    ) : (
                        getPost.length > 0 && (
                            <View style={styles.Recommended}>
                                <Text style={styles.RecommendedText}>Recommended for you</Text>
                            </View>
                        )
                    )}
                    <View style={styles.container}>
                        {loading || firstLoad ? (
                            renderFooter()
                        ) : noData ?
                            (
                                <View style={{ marginTop: "50%", marginLeft: "8%" }} >
                                    <Text style={[styles.textDecoration, { textAlign: "center" }]}>Hmm, we couldn’t {"\n"}find anything that matches your search. {"\n"}Want to try something else?</Text>
                                </View>
                            ) : (
                                <FlatList
                                    data={getPost}
                                    keyExtractor={(item, index) => (item?.id ? item.id.toString() : index.toString())}
                                    showsVerticalScrollIndicator={false}
                                    nestedScrollEnabled={true}

                                    contentContainerStyle={{ paddingBottom: 30 }}
                                    renderItem={({ item, index }) =>
                                    (
                                        <>
                                            <VideoCard
                                                item={item}
                                                index={index}
                                                toggleDropdown={toggleDropdown}
                                                selectedItem={selectedItem}
                                                seeMore
                                                setFullSummaryModel={setFullSummaryModel}
                                                MenuOnPress={() => setModalVisible(true)}
                                                onPress={() => handleItemId(item)}
                                                handleNavigateVideo={() => handleNavigateVideo(item)}
                                            />
                                            {index === 4 && topicPost?.data && topicPost?.data?.length > 0 ? (
                                                <View style={styles.decoCon}>
                                                    <View style={styles.textDecoCon}>
                                                        <View style={{ flexDirection: 'row', width: '90%' }}>
                                                            <Text style={styles.textDecoration}>
                                                                Teachers like you share this with their class about{' '}
                                                                <TouchableOpacity onPress={() => handleTeacherInterest(topicPost?.message)}>
                                                                    <Text style={styles.privacyText}>{topicPost?.message}:</Text>
                                                                </TouchableOpacity>
                                                            </Text>
                                                        </View>
                                                        <TouchableOpacity onPress={() => setSliderModel(true)}>
                                                            <MenuCardIcon />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <FlatList
                                                        data={topicPost?.data}
                                                        keyExtractor={(item) => item?.id}
                                                        horizontal
                                                        showsHorizontalScrollIndicator={false}
                                                        renderItem={({ item }) => (

                                                            <View>
                                                                <View style={styles.cardMainCon}>
                                                                    <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateVideo(item)}>
                                                                        <FastImage source={{ uri: item?.thumbnail }} style={styles.image} />
                                                                        <View style={styles.timeOverlay}>
                                                                            <Text style={styles.timeTexts}>{formatTime(item?.duration)}</Text>
                                                                        </View>
                                                                    </TouchableOpacity>

                                                                </View>
                                                                <View style={{ width: 240, marginLeft: 15 }}>
                                                                    <Text style={styles.choicesText}>{item?.title}</Text>
                                                                </View>
                                                            </View>
                                                        )}
                                                    />
                                                </View>
                                            ) : null}
                                            {index === 3 && interest === '0' && showContent ? (
                                                <View style={[styles.paddingCon,]}>
                                                    <View style={styles.aboutMainCon}>
                                                        <View style={styles.aboutCon}>
                                                            <Text style={styles.aboutText}>
                                                                What are you interested about so we can suggest you better content
                                                            </Text>
                                                            <TouchableOpacity onPress={() => setShowContent(false)}>
                                                                <RemoveIcon style={styles.removeIcon} />
                                                            </TouchableOpacity>
                                                        </View>
                                                        <CustomButton
                                                            ButtonText={'My interests'}
                                                            backgroundColor={colors.Orange}
                                                            borderColor={colors.Orange}
                                                            paddingVertical={10}
                                                            onPress={() => setIsModalVisible(true)}
                                                        />
                                                    </View>
                                                </View>
                                            ) : null}
                                        </>
                                    )}
                                    onEndReached={loadMoreData}
                                    onEndReachedThreshold={0.3}
                                    ListFooterComponent={() =>
                                        skeltonShow ? <ActivityIndicator size="large" color={colors.Primary} /> : null
                                    }
                                />
                            )}
                    </View>
                    <Animated.View
                        style={{
                            height: tabBarAnim ? tabBarAnim.interpolate({
                                inputRange: [0, 60],
                                outputRange: [60, 0],
                                extrapolate: 'clamp',
                            }) : 60,
                        }}
                    />
                </Animated.ScrollView>
            </SafeAreaView>
            <Modal
                isOpen={modalVisible}
                size="full"
                animationPreset="slide"

                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setModalVisible(false)}
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent}>
                    <ScrollView
                        onScrollEndDrag={(e) => {
                            const offsetY = e.nativeEvent.contentOffset.y;
                            if (offsetY < -50) {
                                // Swiped down
                                setModalVisible(false);
                            }
                        }}
                        scrollEventThrottle={16}
                        contentContainerStyle={{ flexGrow: 1 }}
                    >
                        <TouchableOpacity style={styles.wrapperCon}>
                            <IndicatorIcon />
                        </TouchableOpacity>
                        <Modal.Body>
                            <TouchableOpacity style={styles.modalCon} onPress={() => { setFullSummaryModel(true); setModalVisible(false) }}>
                                <SummaryIcon width={30} height={30} />
                                <Text style={styles.modalText}>See full summary</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalCon} disabled={threeDotItem?.isSaved} onPress={() => { handleNavigateSave(selectedItem), setModalVisible(false) }}>
                                {threeDotItem?.isSaved ? <SavedIcon width={30} height={30} /> : <SaveIcon width={30} height={30} />}
                                <Text
                                    style={[
                                        styles.modalText,
                                        // selectedItem === getPost?._id && 
                                        threeDotItem?.isActive || threeDotItem?.isSaved && styles.savedText,
                                    ]}
                                >
                                    {
                                        // selectedItem === getPost?._id? 
                                        threeDotItem?.isSaved
                                            ? 'Saved to your library'
                                            : 'Save'
                                        // : 'Save'
                                    }
                                </Text>
                            </TouchableOpacity>
                            <View style={styles.modalLine} />
                            <TouchableOpacity style={styles.modalCon} onPress={() => { handleNotIntrested(selectedItem); setModalVisible(false) }}>
                                <NotIcon width={30} height={30} />
                                <Text style={styles.modalText}>Not interested in this channel</Text>
                            </TouchableOpacity>
                        </Modal.Body>
                    </ScrollView>
                </Modal.Content>
            </Modal>

            <MobileModal
                visible={isModalVisible}
                animationType="slide"
                // size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setIsModalVisible(false)}
                closeOnOverlayClick={true}
            >
                <SafeAreaView style={{
                    flex: 1,
                    backgroundColor: '#000000cc',
                    justifyContent: 'flex-end',
                }}>
                    <View style={{
                        backgroundColor: '#fff',
                        height: "90%",
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                    }}>
                        <ScrollView
                            onScrollEndDrag={(e) => {
                                const offsetY = e.nativeEvent.contentOffset.y;
                                if (offsetY < -50) {
                                    // Swiped down
                                    setIsModalVisible(false);
                                }
                            }}
                            scrollEventThrottle={16}

                        // contentContainerStyle={{ flexGrow: 1,}}
                        >
                            <TouchableOpacity style={[styles.wrapperCon, { marginTop: 20, marginBottom: 20 }]}>
                                <IndicatorIcon />
                            </TouchableOpacity>
                            <View style={styles.secondModalLine} />
                            <Modal.Body>
                                <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : null}
                                    style={{ flexGrow: 1, }}
                                >
                                    <Text style={styles.selectMoadl}>Select some categories</Text>

                                    <TouchableOpacity
                                        onPress={() => { setExpandedSection(!expandedSection); try { trackEvent('Home_Expand_Clicked', { screen_name: 'Home', button_name: 'Expand' }); } catch { } }}
                                        style={styles.modalFlex}>
                                        <Text style={styles.useMoadlText}>Substance Use</Text>
                                        <View style={{ flexDirection: "row" }}>
                                            <View
                                                style={[
                                                    styles.numberCon,
                                                    selectedSubstance?.length === 0 && { backgroundColor: 'transparent', width: 0, height: 0 },
                                                ]}
                                            >
                                                {selectedSubstance?.length !== 0 && (
                                                    <Text style={styles.numberText}>{selectedSubstance.length}</Text>
                                                )}
                                            </View>
                                            {!expandedSection ?
                                                <DwonIcon style={styles.dropdownIcon} /> : <DUpIcon width={20} height={20} style={styles.dropdownIcon} />
                                            }
                                        </View>
                                    </TouchableOpacity>
                                    {expandedSection && (
                                        <View style={styles.modalContainer}>
                                            {substance && substance.length > 0 ? (
                                                substance.map((item) => (
                                                    <TouchableOpacity
                                                        key={item.id || item?.name}
                                                        style={styles.addFlex}
                                                        onPress={() => { handleSelectSubstance(item.name) }}
                                                    >
                                                        {!isTopicSelected(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                        <Text style={styles.addText}>{item.name}</Text>
                                                    </TouchableOpacity>
                                                ))
                                            ) : (
                                                <Text>No items available</Text>
                                            )}
                                        </View>
                                    )}

                                    <TouchableOpacity style={styles.modalFlex} onPress={() => sethealthSection(!healthSection)} >
                                        <Text style={styles.useMoadlText}>Mental Health</Text>
                                        <View style={{ flexDirection: "row" }}>
                                            <View
                                                style={[
                                                    styles.numberCon,
                                                    selectedHealth?.length === 0 && { backgroundColor: 'transparent', width: 0, height: 0 },
                                                ]}
                                            >
                                                {selectedHealth?.length !== 0 && (
                                                    <Text style={styles.numberText}>{selectedHealth.length}</Text>
                                                )}
                                            </View>
                                            {!healthSection ?
                                                <DwonIcon style={styles.dropdownIcon} /> : <DUpIcon width={20} height={20} style={styles.dropdownIcon} />
                                            }
                                        </View>
                                    </TouchableOpacity>
                                    {healthSection && (
                                        <View style={styles.modalContainer}>
                                            {mentalHealth && mentalHealth.length > 0 ? (
                                                mentalHealth.map((item) => (
                                                    <TouchableOpacity
                                                        key={item.id || item?.name}
                                                        style={styles.addFlex}
                                                        onPress={() => { handleSelectHealth(item.name) }}
                                                    >
                                                        {!isHealthSelected(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                        <Text style={styles.addText}>{item.name}</Text>
                                                    </TouchableOpacity>
                                                ))
                                            ) : (
                                                <Text>No items available</Text>
                                            )}
                                        </View>
                                    )}
                                    <TouchableOpacity style={styles.modalFlex} onPress={() => setNeuroscienceSection(!neuroscienceSection)}  >
                                        <Text style={styles.useMoadlText}>Neuroscience</Text>
                                        <View style={{ flexDirection: "row" }}>
                                            <View
                                                style={[
                                                    styles.numberCon,
                                                    selectedneuroscience?.length === 0 && { backgroundColor: 'transparent', width: 0, height: 0 },
                                                ]}
                                            >
                                                {selectedneuroscience?.length !== 0 && (
                                                    <Text style={styles.numberText}>{selectedneuroscience.length}</Text>
                                                )}
                                            </View>
                                            {!neuroscienceSection ?
                                                <DwonIcon style={styles.dropdownIcon} /> : <DUpIcon width={20} height={20} style={styles.dropdownIcon} />
                                            }
                                        </View>
                                    </TouchableOpacity>

                                    {neuroscienceSection && (
                                        <View style={styles.modalContainer}>
                                            {neuroScience && neuroScience.length > 0 ? (
                                                neuroScience.map((item) => (
                                                    <TouchableOpacity
                                                        key={item.id || item?.name}
                                                        style={styles.addFlex}
                                                        onPress={() => { handleSelectNeuroscience(item.name) }}
                                                    >
                                                        {!isNeuro(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                        <Text style={styles.addText}>{item.name}</Text>
                                                    </TouchableOpacity>
                                                ))
                                            ) : (
                                                <Text>No items available</Text>
                                            )}
                                        </View>
                                    )}

                                    <TouchableOpacity style={styles.modalFlex} onPress={() => setSocialIssue(!socialIssue)}  >
                                        <Text style={styles.useMoadlText}>Social Issues</Text>
                                        <View style={{ flexDirection: "row" }}>
                                            <View
                                                style={[
                                                    styles.numberCon,
                                                    selectSocialIssue?.length === 0 && { backgroundColor: 'transparent', width: 0, height: 0 },
                                                ]}
                                            >
                                                {selectSocialIssue?.length !== 0 && (
                                                    <Text style={styles.numberText}>{selectSocialIssue.length}</Text>
                                                )}
                                            </View>
                                            {!socialIssue ?
                                                <DwonIcon style={styles.dropdownIcon} /> : <DUpIcon width={20} height={20} style={styles.dropdownIcon} />
                                            }
                                        </View>
                                    </TouchableOpacity>

                                    {socialIssue && (
                                        <View style={styles.modalContainer}>
                                            {socialIssues && socialIssues.length > 0 ? (
                                                socialIssues.map((item) => (
                                                    <TouchableOpacity
                                                        key={item.id}
                                                        style={styles.addFlex}
                                                        onPress={() => { handleSelectSocialIssue(item.name) }}
                                                    >
                                                        {!isSocialIssue(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                        <Text style={styles.addText}>{item.name}</Text>
                                                    </TouchableOpacity>
                                                ))
                                            ) : (
                                                <Text>No items available</Text>
                                            )}
                                        </View>
                                    )}
                                    {/* <TouchableOpacity style={styles.modalFlex} onPress={() => setBehavirolConceptDropdown(!behavirolConceptDropdown)}  >
                                <Text style={styles.useMoadlText}>Behavioral Concepts</Text>
                                <View style={{ flexDirection: "row" }}>
                                    <View
                                        style={[
                                            styles.numberCon,
                                            selectSocialIssue?.length === 0 && { backgroundColor: 'transparent', width: 0, height: 0 },
                                        ]}
                                    >
                                        {selectSocialIssue?.length !== 0 && (
                                            <Text style={styles.numberText}>{selectSocialIssue.length}</Text>
                                        )}
                                    </View>
                                    {!behavirolConceptDropdown?
                                        <DwonIcon style={styles.modalIcon} />:<DUpIcon width={20} height={20} style={styles.modalIcon} />
                                    }
                                </View>
                            </TouchableOpacity> */}

                                    {behavirolConceptDropdown && (
                                        <View style={styles.modalContainer}>
                                            {behaviouralConcepts && behaviouralConcepts.length > 0 ? (
                                                behaviouralConcepts.map((item) => (
                                                    <TouchableOpacity
                                                        key={item.id || item?.name}
                                                        style={styles.addFlex}
                                                        onPress={() => { handleSelectBehavirolIssue(item.name) }}
                                                    >
                                                        {!isBehavirolIssue(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                        <Text style={styles.addText}>{item.name}</Text>
                                                    </TouchableOpacity>
                                                ))
                                            ) : (
                                                <Text>No items available</Text>
                                            )}
                                        </View>
                                    )}
                                    <TouchableOpacity style={styles.modalFlex}>
                                        <Text style={styles.textarea}>Give us a description of your interests</Text>
                                    </TouchableOpacity>

                                    <Box alignItems="center" w="100%" >
                                        <Input
                                            h={20}
                                            multiline
                                            onChangeText={handleTextChange}
                                            value={interestsDescription}
                                            borderRadius={10}
                                            borderColor={colors.Primary}
                                            style={[styles.cardText, { fontWeight: "600", textAlign: 'left', fontSize: 14 }]}
                                            onFocus={() => {
                                                setExpandedSection(false);
                                                setSocialIssue(false);
                                                setNeuroscienceSection(false);
                                                sethealthSection(false);
                                            }}
                                        />

                                    </Box>

                                    <Text style={styles.wordslimt}>{wordCount}/{maxWords} Words</Text>
                                </KeyboardAvoidingView>
                            </Modal.Body>


                        </ScrollView>
                        <View style={styles.secondModalLine} />
                        <View style={{ width: "90%" }}>
                            <CustomButton
                                ButtonText={'Send'}
                                marginHorizontal={15}
                                marginBottom={10}
                                backgroundColor={!isButtonDisabled ? colors.Orange : colors.Disable}
                                borderColor={!isButtonDisabled ? colors.Orange : colors.Disable}
                                onPress={() => {
                                    handleInterestFilter(
                                        selectedSubstance,
                                        selectedHealth,
                                        selectedneuroscience,
                                        selectSocialIssue,
                                        interestsDescription,
                                        selectBehavirolConcenpt
                                    );
                                    setIsModalVisible(false);
                                    clear();
                                }}
                                disabled={isButtonDisabled}

                            />
                        </View>
                    </View>
                </SafeAreaView>
            </MobileModal>

            <Modal
                isOpen={filterModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <Modal.Body>
                        <View style={styles.modalCons}>
                            <Text style={styles.modalText}>Filter</Text>
                            <TouchableOpacity onPress={() => setFilterModel(false)} >
                                <RemoveIcon style={styles.remove} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.line} />
                        <View style={styles.chipCon}>
                            <Text style={styles.switchTexts}>Topic of the Content</Text>

                            <View style={styles.chipsContainer}>
                                {chips.map((chip, index) => (
                                    <View key={index} style={styles.chip}>
                                        <Text style={styles.chipText}>{chip}</Text>
                                        <TouchableOpacity onPress={() => removeChip(index)}>
                                            <Xicon name="close" size={16} color="white" style={styles.removeIcons} />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>

                            <View style={styles.switch}>
                                <VStack
                                    w={'100%'}
                                    maxW="100%"
                                    mx="auto"
                                    style={{ paddingHorizontal: 0, marginTop: 3 }}
                                >
                                    <Input
                                        borderRadius={8}
                                        borderColor="gray"
                                        style={styles.input}
                                        value={inputValue}
                                        onChangeText={setInputValue}
                                        onSubmitEditing={addChip}
                                        _focus={{
                                            backgroundColor: colors.White,
                                            borderColor: colors.Primary,
                                        }}
                                        InputRightElement={
                                            <SearchIcon style={styles.removeIcon} />
                                        }
                                        placeholderTextColor={colors.Primary}
                                    />
                                </VStack>
                            </View>
                        </View>
                        <View style={styles.modalCons}>
                            <Text style={styles.switchText}>Show only Verified channels</Text>
                            <View style={styles.toggleContainer}>
                                <ToggleSwitch
                                    isOn={isOn}
                                    onColor={colors.Primary}
                                    offColor={'white'}
                                    circleActiveColor={colors.White}
                                    circleColor={isOn ? colors.White : colors.Primary}
                                    labelStyle={{ color: 'black', fontWeight: '900' }}
                                    size="small"
                                    onToggle={newState => {
                                        setIsOn(newState);
                                    }}
                                />
                            </View>
                        </View>
                        <View style={styles.line} />
                        <View style={styles.age}>
                            <Text style={styles.switchTexts}>Intended Audience Age</Text>
                            <View style={styles.switch}>
                                <SwitchSelector
                                    initial={selectedAgeRequirement !== null ? selectedAgeRequirement : -1}
                                    textColor={colors.DarkGray}
                                    selectedColor={colors.White}
                                    buttonColor={colors.Orange}
                                    backgroundColor={colors.LightGray}
                                    textStyle={styles.textStyle}
                                    borderColor={colors.LightGray}
                                    hasPadding
                                    options={options}
                                    testID="gender-switch-selector"
                                    accessibilityLabel="gender-switch-selector"
                                    onPress={(value) => setSelectedAgeRequirement(value)}
                                />

                            </View>
                        </View>
                        <View style={styles.line} />
                        <View style={styles.age}>
                            <Text style={styles.switchTexts}>Minimum Engagement Rating</Text>
                            <View style={styles.switch}>
                                <SwitchSelector
                                    initial={engagementRate !== null ? engagementRate : -1}
                                    textColor={colors.DarkGray}
                                    selectedColor={colors.White}
                                    buttonColor={colors.Orange}
                                    backgroundColor={colors.LightGray}
                                    textStyle={styles.textStyle}
                                    borderColor={colors.LightGray}
                                    hasPadding
                                    options={Engagement}
                                    testID="gender-switch-selector"
                                    accessibilityLabel="gender-switch-selector"
                                    onPress={(value) => setEngagementRate(value)}
                                />

                            </View>
                        </View>
                        <View style={styles.line} />
                        <View style={styles.age}>
                            <Text style={styles.switchTexts}>Date Published</Text>
                            <View style={styles.switch}>
                                <SwitchSelector
                                    initial={datePublished !== null ? datePublished : -1}
                                    textColor={colors.DarkGray}
                                    selectedColor={colors.White}
                                    buttonColor={colors.Orange}
                                    backgroundColor={colors.LightGray}
                                    textStyle={styles.textStyle}
                                    borderColor={colors.LightGray}
                                    hasPadding
                                    options={Day}
                                    testID="gender-switch-selector"
                                    accessibilityLabel="gender-switch-selector"
                                    onPress={(value) => setDatePublished(value)}
                                />

                            </View>
                        </View>
                        <View style={styles.line} />
                        <View style={styles.difficulty}>
                            <View style={styles.switch}>
                                <Stack w="100%" maxW="100%" mx="auto">
                                    <Text style={styles.switchTexts}>Difficulty Level</Text>
                                    <Input
                                        borderRadius={8}
                                        backgroundColor="white"
                                        borderColor="blue"
                                        focusOutlineColor="blue"
                                        style={styles.filterinput}
                                        value={sliderValue.toString()}
                                        isReadOnly
                                    />
                                </Stack>
                                <View style={styles.sliderCon}>
                                    <Text style={styles.slider}>1</Text>

                                    <MultiSlider
                                        values={[sliderValue]}
                                        sliderLength={275}
                                        onValuesChange={values => setSliderValue(values[0])}  // Update sliderValue on change
                                        min={1}
                                        max={10}
                                        step={1}
                                        snapped={true}
                                        trackStyle={styles.track}
                                        selectedStyle={styles.selectedTrack}
                                        unselectedStyle={styles.unselectedTrack}
                                        containerStyle={styles.multiSliderContainer}
                                        markerOffsetY={5}
                                        markerStyle={styles.thumb}
                                    />
                                    <Text style={styles.slider}>10</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.time}>
                            <Text style={styles.switchTexts}>Duration</Text>
                            <View >
                                <Radio.Group
                                    name="teachingLocation"
                                    value={selectedValue}
                                    onChange={nextValue => setSelectedValue(nextValue)}
                                >
                                    {teachingOptions.map((option, index) => (
                                        <Radio
                                            value={option}
                                            key={index}
                                            style={styles.radio}
                                            _checked={{ borderColor: colors.Orange }}
                                            _icon={{ color: colors.Orange }}
                                            borderColor={colors.Primary}
                                        >
                                            <Text style={[styles.selectText,
                                            { color: selectedValue === option ? colors.Orange : 'gray' }]}>{option}</Text>
                                        </Radio>
                                    ))}
                                </Radio.Group>
                            </View>
                        </View>
                        <View style={styles.line} />
                        <View style={styles.primary}>
                            <Text style={styles.switchTexts}>Primary Audience</Text>
                            <View style={styles.switch}>
                                <SwitchSelector
                                    initial={primaryAudience !== null ? primaryAudience : -1}
                                    textColor={colors.DarkGray}
                                    selectedColor={colors.White}
                                    buttonColor={colors.Orange}
                                    backgroundColor={colors.LightGray}
                                    textStyle={styles.textStyle}
                                    borderColor={colors.LightGray}
                                    hasPadding
                                    options={Audience}
                                    testID="gender-switch-selector"
                                    accessibilityLabel="gender-switch-selector"
                                    onPress={(value) => setPrimaryAudience(value)}
                                />

                            </View>
                        </View>
                        <View style={styles.line} />
                        <CustomButton
                            ButtonText={'Apply filters'}
                            backgroundColor={colors.Orange}
                            borderColor={colors.Orange}
                            onPress={() => {
                                try {
                                    trackEvent('Home_Filter_Clicked', {
                                        screen_name: 'Home',
                                        button_name: 'Filter',
                                        filter_value: {
                                            value,
                                            isOn,
                                            sliderValue,
                                            selectedValue,
                                            chips,
                                            inputValue,
                                            engagementRate,
                                            datePublished,
                                            primaryAudience,
                                            selectedAgeRequirement,
                                        }
                                    });
                                } catch { }
                                handleSearchCont(value, isOn,
                                    sliderValue,
                                    selectedValue,
                                    chips,
                                    inputValue,
                                    engagementRate,
                                    datePublished,
                                    primaryAudience,
                                    selectedAgeRequirement);
                                setFilterModel(false);
                            }}

                        />
                    </Modal.Body>
                </Modal.Content>
            </Modal>

            <Modal
                isOpen={fullSummaryModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setFullSummaryModel(false)}
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent} maxH="85%">
                    <ScrollView
                        onScrollEndDrag={(e) => {
                            const offsetY = e.nativeEvent.contentOffset.y;
                            if (offsetY < -50) {
                                // Swiped down
                                setFullSummaryModel(false);
                            }
                        }}
                        scrollEventThrottle={16}
                        contentContainerStyle={{ flexGrow: 1 }}
                    >
                        <TouchableOpacity style={styles.wrapperCon}>
                            <IndicatorIcon />
                        </TouchableOpacity>
                        <Modal.Body>
                            <View style={styles.modalCon}>
                                <Text style={styles.modalText}>{showSummary}</Text>
                            </View>
                        </Modal.Body>
                    </ScrollView>
                </Modal.Content>
            </Modal>

            <Modal
                isOpen={sliderModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setSliderModel(false)}
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        onPress={() => setSliderModel(false)}
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <Modal.Body>
                        <TouchableOpacity style={styles.modalCon} onPress={() => { handleMoreLike(), setSliderModel(false) }}>
                            <MoreLike style={styles.modalIcon} />
                            <Text style={styles.modalText}>I want more like this</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.modalCon} onPress={() => { handleNotInterestedTopic(selectedItem); setSliderModel(false) }}>
                            <NotIntIcon style={styles.modalIcon} />
                            <Text style={styles.topic}>I am not interested about this topic</Text>
                        </TouchableOpacity>
                        <View style={styles.modalLine} />
                        <TouchableOpacity style={styles.modalCon} onPress={() => { handleRemoveSuggation(), setSliderModel(false) }}>
                            <NotIcon style={styles.modalIcon} />
                            <Text style={styles.modalText}>Don’t show me suggestions </Text>
                        </TouchableOpacity>
                    </Modal.Body>
                </Modal.Content>
            </Modal>
        </>
    );
};


export default HomeScreen;
