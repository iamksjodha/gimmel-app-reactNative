import { View, Text, TouchableOpacity, SafeAreaView, Platform, KeyboardAvoidingView, StatusBar, Animated, FlatList, TouchableWithoutFeedback, Keyboard, RefreshControl, ActivityIndicator } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Input, Modal, ScrollView, Stack, VStack } from 'native-base';
import CustomHeader from '../../CustomComponent/CustomHeader';
import NotIcon from '../../Assets/Images/FilterIcon.svg';
import colors from '../../CommonStyleSheet/Color';
import styles from './style';

import SearchRound from '../../Assets/Images/SearchRound.svg';
import ArrowIcon from '../../Assets/Images/HistoryArrow.svg';
import SearchImg from '../../Assets/Images/SearchImg.svg';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import RemoveIcon from '../../Assets/Images/Input-Remove.svg';
import DropDownPicker from 'react-native-dropdown-picker';
import ToggleSwitch from 'toggle-switch-react-native';
import SwitchSelector from 'react-native-switch-selector';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { Radio } from 'native-base';
import SearchIcon from '../../Assets/Images/SearchIcon.svg';
import Xicon from '../../Assets/Images/XiconWhite.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import FilterIcon from '../../Assets/Images/Menu-Filter-Icon.svg';
import VideoCard from '../../CustomComponent/VideoCard';
import SummaryIcon from '../../Assets/Images/Summary-Icon.svg';
import SaveIcon from '../../Assets/Images/Save-Icon.svg';
import SavedIcon from '../../Assets/Images/savedVideo.svg';
import Searchlogo from '../../Assets/Images/searchIcn.svg';
import ShareIcon from '../../Assets/Images/Share-Icon.svg';
import ReportIcon from '../../Assets/Images/Report-Icon.svg';
import { SearchSkelton } from '../../CustomComponent/Skelton/SearchSkelton';
import FastImage from 'react-native-fast-image';
import NotIcons from '../../Assets/Images/Not-Icon.svg';
import { background, color } from 'native-base/lib/typescript/theme/styled-system';
import { Day, Engagement, options, teachingOptions } from '../../Constants/optionValue';
import { AlertHelper } from '../../utils/AlertHelper';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import CustomSwitchSelector from '../../CustomComponent/CustomSwitchSelector';
import RBSheet from 'react-native-raw-bottom-sheet';
import { HomeSkelton } from '../../CustomComponent/Skelton/HomeSkelton';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useTabBarVisibility } from '../../Context/TabbarVisiblityContext';
import useHideOnScroll from '../../hooks/useHideOnScroll';
import { scrollTo } from 'react-native-reanimated';
import { trackFilterApplied, trackFilterCleared, trackButtonClick } from '../../utils/analyticsHelper';
import { trackEvent } from '../../utils/mixpanelHelper';

const HEADER_HEIGHT = 50;

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const SearchHistoryScreen = ({ values, skeltonShow, flg, handleGetCategories, handleNavigateSearch, noData, handleSearchCont, searchList, historyList = [], noResult, clearSearchList, setShowHistory, showHistory, handleHistoryList, handleNavigateVideo, handleNotIntrested, handleNavigateSave, selectedItem, setSelectedItem, data, setHeaderSearch, headerSearch, selectSearchList, setSelectSearchList, setNoData, hasHistoryData, handleLoadMore, hasMoreData = false, isLoadingMore = false, totalCount = 0 }) => {
    console.log(searchList.length, hasHistoryData, "searchlsitlength")
    const refScrollable = useRef();
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [isModel, setIsModel] = useState(false)
    const [open, setOpen] = useState(false);
    const [threeDotItem, setThreeDotItem] = useState(null);
    const [value, setValue] = useState(null);
    const [isOn, setIsOn] = useState(false);
    const [sliderValue, setSliderValue] = useState('');
    const [selectedValue, setSelectedValue] = useState(null);
    const [chips, setChips] = useState([]);
    const [inputValue, setInputValue] = useState(null);
    const [selectedAgeRequirement, setSelectedAgeRequirement] = useState(null);
    const [engagementRate, setEngagementRate] = useState(null)
    const [datePublished, setDatePublished] = useState(null)
    const [primaryAudience, setPrimaryAudience] = useState(null)
    const [value1, setValue1] = useState(null);
    const [value2, setValue2] = useState(null);
    const [value3, setValue3] = useState(null);
    const [value4, setValue4] = useState(null);
    const [fullSummaryModel, setFullSummaryModel] = useState(false)
    const [showSummary, setShowSummary] = useState("")
    const [switchKey, setSwitchKey] = useState(0);
    const [isButtonEnabled, setIsButtonEnabled] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [items, setItems] = useState([
        { label: 'Price: Low to High', value: 'price_low_to_high' },
        { label: 'Price: High to Low', value: 'price_high_to_low' },
        { label: 'Newest First', value: 'newest_first' },
        { label: 'Oldest First', value: 'oldest_first' },
    ]);

    const { headerAnim, handleScroll, visible, scrollRef, hasFocused, scrollToTop, setVisible } = useHideOnScroll({ headerHeight: HEADER_HEIGHT });



    const handleItemId = (item) => {
        setSelectedItem(item?._id);
        setThreeDotItem(item);
        setShowSummary(item?.description)
    };

    const Audience = [
        { label: 'Student', value: 'Students', testID: 'Student', accessibilityLabel: 'Student' },
        { label: 'Parents', value: 'Parents', testID: 'Parents', accessibilityLabel: 'Parents' },
        { label: 'School staff', value: 'School Staff', testID: 'Schoolstaff', accessibilityLabel: 'Schoolstaff' },
    ];
    // const teachingOptions = ['Less than 4 minutes','4-20 minutes', '20-40 minutes', 'More than 40 minutes',
    // ];

    const clearsearchItem = () => {
        clear();
        clearSearchList();
    }

    const menuItem = [
        { id: 1, text: 'up to 10 min', value: "above 10 min" },
        { id: 2, text: '7+ engagement rating', value: "7+ engagement rating" },
        { id: 3, text: 'alcohol prevention', value: "alcohol prevention" },
        { id: 4, text: 'Ages 12-18', value: "Ages 12-18" },
    ];
    const handleInterest = async (id) => {
        LoaderHelper.loaderStatus(true)
        const result = await handleNotIntrested(id);
        if (result?.success) {
            AlertHelper.show('success', 'Gimmel', result?.message);
            if (flg === 'category') {
                handleGetCategories()
            } else {
                handleSearchCont(
                    headerSearch,
                    isOn,
                    sliderValue,
                    selectedValue,
                    chips,
                    engagementRate,
                    datePublished,
                    primaryAudience,
                    selectedAgeRequirement
                )
            }
        } else {
            LoaderHelper.loaderStatus(false);
        }
    }

    const handleItemPress = (item) => {
        switch (item.id) {
            case 1:
                setValue1(item.value);
                handleSearchCont(item.value, value2, value3, value4);
                break;
            case 2:
                setValue2(item.value);
                handleSearchCont(value1, item.value, value3, value4);
                break;
            case 3:
                setValue3(item.value);
                handleSearchCont(value1, value2, item.value, value4);
                break;
            case 4:
                setValue4(item.value);
                handleSearchCont(value1, value2, value3, item.value);
                break;
            default:
                break;
        }
    };


    const addChip = () => {
        if (inputValue.trim() !== '') {
            setChips([...chips, inputValue]);

            // Track in Firebase Analytics (GA4)
            try {
                trackFilterApplied('custom_topic', inputValue, 'SearchHistory', {
                    filter_count: chips.length + 1,
                    filter_source: 'manual_input'
                });
            } catch { }

            // Track in Mixpanel
            try {
                trackEvent('Search_Filter_Added', {
                    screen_name: 'SearchHistory',
                    button_name: 'Filter',
                    filter_type: 'custom_topic',
                    filter_value: inputValue,
                    filter_count: chips.length + 1,
                    filter_source: 'manual_input'
                });
            } catch { }

            setInputValue('');
            setIsButtonEnabled(false)
        }
    };

    const removeChip = (index) => {
        const newChips = chips.filter((_, i) => i !== index);

        // Track in Firebase Analytics (GA4)
        try {
            trackFilterCleared('custom_topic', 'SearchHistory', {
                filter_value: chips[index],
                filter_count: chips.length - 1,
                filter_source: 'manual_input'
            });
        } catch { }

        // Track in Mixpanel
        try {
            trackEvent('Search_Filter_Removed', {
                screen_name: 'SearchHistory',
                button_name: 'Filter',
                filter_type: 'custom_topic',
                filter_value: chips[index],
                filter_count: chips.length - 1,
                filter_source: 'manual_input'
            });
        } catch { }

        setChips(newChips);
    };



    const toggleDropdown = (id) => {
        setSelectedItem(selectedItem === id ? null : id);
    };

    const handleClearSearch = () => {
        setHeaderSearch('');
        setSelectSearchList('');
    };

    const renderFooter = () => {
        return (
            <View style={{ marginVertical: '2%' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(item => (
                    <SearchSkelton
                        key={item}
                        style={{ width: '100%', margin: '1.5%', height: 2, }}
                    />
                ))}
            </View>
        );
    };

    const renderItem = ({ item }) => {
        return (
            <>

                <View style={styles.searchHistry}>
                    <View style={[styles.historyitem, { width: item?.thumbnail ? '60%' : '90%' }]}>
                        <View style={styles.roundIcon}>
                            {item.type === 'suggestion' ?
                                <Searchlogo />
                                :
                                <SearchRound />}
                        </View>
                        <TouchableOpacity style={[styles.textContainer, {}]} onPress={() => { handleSearchCont(item?.term), setSelectSearchList(item?.term), setHeaderSearch(item?.term) }}>
                            <Text numberOfLines={3} style={styles.historyText}>{item?.term}</Text>
                        </TouchableOpacity>
                    </View>
                    {item?.type === 'history-watch' && (
                        <View style={styles.imgContainer}>

                            <FastImage source={{ uri: item?.thumbnail }} style={styles.image} resizeMode="cover" />
                        </View>
                    )}
                    <View style={styles.roundIcon}>
                        <ArrowIcon />
                    </View>
                </View>

            </>)
    };

    // for header and bottom bar disabled

    const [hideUI, setHideUI] = useState(false);
    const [inputFocus, setInputFocus] = useState(true);
    const { setIsVisible } = useTabBarVisibility()
    const viewabilityConfig = {
        viewAreaCoveragePercentThreshold: 90, // 90% out = not visible
    };






    const clear = () => {
        // Track all filters being cleared in Firebase Analytics (GA4)
        try {
            const clearedFilters = {
                verified_channels: isOn,
                difficulty_level: sliderValue,
                duration_filter: selectedValue,
                custom_topics: chips,
                engagement_rating: engagementRate,
                date_published: datePublished,
                primary_audience: primaryAudience,
                age_requirement: selectedAgeRequirement
            };

            // Track each cleared filter
            Object.entries(clearedFilters).forEach(([filterType, value]) => {
                if (value && value !== '' && value !== null && (Array.isArray(value) ? value.length > 0 : true)) {
                    trackFilterCleared(filterType, 'SearchHistory', {
                        filter_type: filterType,
                        cleared_value: value,
                        action: 'clear_all'
                    });
                }
            });
        } catch { }

        // Track all filters being cleared in Mixpanel
        try {
            const clearedFilters = {
                verified_channels: isOn,
                difficulty_level: sliderValue,
                duration_filter: selectedValue,
                custom_topics: chips,
                engagement_rating: engagementRate,
                date_published: datePublished,
                primary_audience: primaryAudience,
                age_requirement: selectedAgeRequirement
            };

            // Track each cleared filter
            Object.entries(clearedFilters).forEach(([filterType, value]) => {
                if (value && value !== '' && value !== null && (Array.isArray(value) ? value.length > 0 : true)) {
                    trackEvent('Search_Filter_Cleared', {
                        screen_name: 'SearchHistory',
                        button_name: 'Clear_Filters',
                        filter_type: filterType,
                        cleared_value: value,
                        action: 'clear_all'
                    });
                }
            });
        } catch { }

        setIsOn("")
        setSliderValue('')
        setSelectedValue('')
        setChips([])
        setEngagementRate(null)
        setDatePublished(null)
        setPrimaryAudience(null)
        setSelectedAgeRequirement(null)
        setSwitchKey(prevKey => prevKey + 1);
        setIsButtonEnabled(true)
    }


    // Handle refresh
    const handleRefresh = async () => {
        if (!headerSearch || typeof handleSearchCont !== 'function') return;

        setRefreshing(true);
        try {
            await handleSearchCont(
                headerSearch,
                false, // isOn
                '', // sliderValue
                '', // selectedValue
                [], // chips
                '', // engagementRate
                '', // datePublished
                '', // primaryAudience
                '', // selectedAgeRequirement
                1 // page - reset to first page
            );
        } catch (error) {
            console.error('Error refreshing:', error);
        } finally {
            setRefreshing(false);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            // Only animate header back into view when screen is focused
            setVisible(true);
            Animated.timing(headerAnim, {
                toValue: 0,
                duration: 250,
                useNativeDriver: true,
            }).start();

        }, [headerAnim])
    );

    // Also ensure header shows when the tab is pressed again
    useEffect(() => {
        const parent = navigation.getParent();
        if (!parent) return;
        const unsubscribe = parent.addListener('tabPress', () => {
            if (!navigation.isFocused()) return;
            setVisible(true);
        });
        return unsubscribe;
    }, [navigation, setVisible]);
    // Prepare the data to render - use searchList as primary source since it contains paginated data
    const safeData = Array.isArray(data) ? data : [];
    const safeSearchList = Array.isArray(searchList) ? searchList : [];
    const listData = safeSearchList.length > 0 ? safeSearchList : safeData;

    console.log('Data Debug:', {
        safeDataLength: safeData.length,
        safeSearchListLength: safeSearchList.length,
        listDataLength: listData.length,
        hasMoreData,
        isLoadingMore,
        totalCount
    });
    console.log(visible, 'visible')

    return (
        <>


            <SafeAreaView style={[styles.safeView, { paddingTop: 0 }]}>
                <Animated.View
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        transform: [{ translateY: headerAnim }],
                        zIndex: 10,
                        height: HEADER_HEIGHT,
                    }}
                >
                    {visible && !hideUI && <CustomHeader
                        Icon={true}
                        autoFocus={!hasFocused}
                        inputFocus={inputFocus}
                        showSearch={true}
                        placeholderText={'Search'}
                        handleModal={() => { refScrollable.current.open() }}
                        setModalVisible={setModalVisible}
                        ShareIcon={NotIcon}
                        setHeaderSearch={setHeaderSearch}
                        handleSearchCont={handleSearchCont}
                        headerSearch={headerSearch}
                        isOn={isOn}
                        sliderValue={sliderValue}
                        selectedValue={selectedValue}
                        chips={chips}
                        engagementRate={engagementRate}
                        datePublished={datePublished}
                        primaryAudience={primaryAudience}
                        selectedAgeRequirement={selectedAgeRequirement}
                        handleClearSearch={handleClearSearch}
                        clearSearchList={clearsearchItem}
                        setShowHistory={setShowHistory}
                        showHistory={showHistory}
                        handleHistoryList={handleHistoryList}
                        selectSearchList={selectSearchList}
                        setSelectSearchList={setSelectSearchList}
                        setNoData={setNoData}
                        flg={flg}
                    />}
                </Animated.View>
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        style={{ flex: 1 }}
                    >

                        <View style={styles.main}>

                            {skeltonShow ?
                                <View style={{ paddingTop: 20 }} >
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_, index) => (
                                        <View key={index} style={{ width: "100%", height: 250, paddingLeft: 15, marginVertical: 40, marginBottom: "15%" }}>
                                            <HomeSkelton />
                                        </View>
                                    ))}
                                </View>

                                : headerSearch && hasHistoryData ? (
                                    <View style={[styles.container, { paddingTop: HEADER_HEIGHT, }]}>
                                        <FlatList
                                            data={historyList}
                                            renderItem={renderItem}
                                            keyExtractor={(item, index) => index.toString()}
                                            showsVerticalScrollIndicator={false}
                                            contentContainerStyle={{ paddingBottom: 60 }}
                                        />
                                    </View>
                                ) : (data?.length > 0 || searchList.length > 0) ? (
                                    <View>
                                        <View style={styles.line} />
                                        <View style={{ marginBottom: 5, paddingTop: 5, }}>
                                            <AnimatedFlatList
                                                ref={scrollRef}
                                                data={listData}
                                                keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
                                                renderItem={({ item, index }) => (
                                                    <VideoCard
                                                        item={item}
                                                        MenuOnPress={() => setIsModel(true)}
                                                        seeMore
                                                        setFullSummaryModel={setFullSummaryModel}
                                                        onPress={() => handleItemId(item)}
                                                        handleNavigateVideo={() => handleNavigateVideo(item)}
                                                    />
                                                )}
                                                onScroll={handleScroll}
                                                scrollEventThrottle={16}
                                                contentContainerStyle={{ paddingTop: HEADER_HEIGHT, paddingBottom: 120 }}
                                                showsVerticalScrollIndicator={false}
                                                refreshControl={
                                                    <RefreshControl
                                                        refreshing={refreshing}
                                                        onRefresh={handleRefresh}
                                                        colors={[colors.Primary]}
                                                        tintColor={colors.Primary}
                                                    />
                                                }
                                                onEndReached={() => {
                                                    if (hasMoreData && !isLoadingMore && typeof handleLoadMore === 'function') {
                                                        // Additional check: don't load more if we've reached total count
                                                        if (totalCount > 0 && listData.length >= totalCount) {
                                                            return; // Don't load more if we've reached the total
                                                        }
                                                        handleLoadMore();
                                                    }
                                                }}
                                                onEndReachedThreshold={0.1}
                                                ListHeaderComponent={() => (
                                                    values ? (
                                                        <View style={{ marginLeft: 10, marginBottom: 10 }}>
                                                            <Text style={[styles.historyText, { color: colors.Primary }]}>{values}</Text>
                                                        </View>
                                                    ) : null
                                                )}
                                                ListFooterComponent={() => (
                                                    <>
                                                        {/* Loading indicator for pagination */}
                                                        {isLoadingMore && (
                                                            <View style={{ paddingVertical: 20, alignItems: 'center' }}>
                                                                <ActivityIndicator />
                                                            </View>
                                                        )}

                                                        {/* End of list indicator */}
                                                        {!hasMoreData && listData.length > 0 && (
                                                            <View style={{ paddingVertical: 20, alignItems: 'center' }}>
                                                                <Text style={{ color: colors.DeepGary, fontSize: 14 }}>
                                                                    {totalCount > 0
                                                                        ? `Showing ${listData.length} of ${totalCount} results`
                                                                        : 'No more results'
                                                                    }
                                                                </Text>
                                                            </View>
                                                        )}
                                                    </>
                                                )}
                                            />
                                        </View>
                                    </View>
                                ) : noData ?
                                    <View>
                                        <Text style={{ fontSize: 16, color: colors.Primary, marginTop: "70%", textAlign: "center", fontWeight: "bold" }}>Hmm, we couldn't {"\n"}find anything that matches your search. {"\n"}Want to try something else?</Text>
                                    </View>
                                    : null
                            }
                        </View>
                    </KeyboardAvoidingView>
                </TouchableWithoutFeedback>

            </SafeAreaView>
            <RBSheet
                ref={refScrollable}
                draggable
                customModalProps={{
                    animationType: 'slide',
                    // statusBarTranslucent: true,
                }}
                customStyles={{
                    wrapper: {
                        backgroundColor: 'rgba(0,0,0,0.7)', // ✅ Transparent background filter
                    },
                    container: {
                        borderTopLeftRadius: 10,
                        borderTopRightRadius: 10,
                        height: "85%",
                        // marginBottom: 20
                    },
                    draggableIcon: {
                        width: 80,
                    },
                }}>

                <View style={styles.modalConH}>
                    <View style={styles.filtericon}>
                        <NotIcon />
                        <Text style={styles.modalText}>Filters</Text>
                    </View>
                    <TouchableOpacity onPress={() => { refScrollable.current.close(), clear() }} accessibilityLabel="Remove">
                        <RemoveIcon style={styles.removeIcon} />
                    </TouchableOpacity>
                </View>
                <View style={styles.line} />
                <ScrollView
                    onScrollEndDrag={(e) => {
                        const offsetY = e.nativeEvent.contentOffset.y;
                        if (offsetY < -50) {
                            // Swiped down
                            refScrollable.current.close()
                        }
                    }}
                    scrollEventThrottle={16}
                    contentContainerStyle={{ flexGrow: 1 }}
                >

                    <View style={{ paddingHorizontal: 15 }}>

                        <View style={styles.chipCon}>
                            <Text style={styles.switchTexts}>Topic of the Content</Text>

                            <View style={styles.chipsContainer}>
                                {chips.map((chip, index) => (
                                    <View key={index} style={styles.chip}>
                                        <Text style={styles.chipText}>{chip}</Text>
                                        <TouchableOpacity onPress={() => removeChip(index)} accessibilityLabel="Close">
                                            <Xicon name="close" size={16} color="white" style={styles.removeIcons} />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        </View>
                        <View style={styles.switch}>
                            <VStack
                                w={'100%'}
                                maxW="100%"
                                mx="auto"
                                style={{ paddingHorizontal: 0, marginTop: -20 }}
                            >
                                <Input
                                    borderRadius={8}
                                    borderColor={colors.DeepGary}
                                    style={styles.input}
                                    value={inputValue}

                                    placeholderTextColor={colors.Primary}
                                    onChangeText={setInputValue}
                                    // height={40}
                                    padding={Platform.OS === "android" ? 2 : 3}
                                    onSubmitEditing={addChip}
                                    _focus={{
                                        backgroundColor: colors.White,
                                        borderColor: colors.DeepGary,
                                    }}
                                    InputRightElement={
                                        <SearchIcon style={styles.removeIcon} />
                                    }
                                // placeholderTextColor={colors.Primary}
                                />
                            </VStack>
                        </View>
                        <View style={styles.age}>
                            <Text style={styles.switchTexts}>Intended Audience Age</Text>
                            <View style={styles.switch}>
                                <CustomSwitchSelector
                                    options={options}
                                    value={selectedAgeRequirement}
                                    onChange={(val) => {
                                        setSelectedAgeRequirement(val);
                                        setIsButtonEnabled(false);

                                        // Track in Firebase Analytics (GA4)
                                        try {
                                            trackFilterApplied('age_requirement', val, 'SearchHistory', {
                                                filter_type: 'age_requirement',
                                                previous_value: selectedAgeRequirement
                                            });
                                        } catch { }

                                        // Track in Mixpanel
                                        try {
                                            trackEvent('Search_Filter_Applied', {
                                                screen_name: 'SearchHistory',
                                                button_name: 'Filter',
                                                filter_type: 'age_requirement',
                                                filter_value: val,
                                                previous_value: selectedAgeRequirement
                                            });
                                        } catch { }
                                    }}

                                />


                            </View>
                        </View>
                        <View style={styles.age}>
                            <Text style={styles.switchTexts}>Minimum Engagement Rating</Text>
                            <View style={styles.switch}>
                                <CustomSwitchSelector
                                    options={Engagement}
                                    value={engagementRate}
                                    onChange={(val) => {
                                        setEngagementRate(val);
                                        setIsButtonEnabled(false);

                                        // Track in Firebase Analytics (GA4)
                                        try {
                                            trackFilterApplied('engagement_rating', val, 'SearchHistory', {
                                                filter_type: 'engagement_rating',
                                                previous_value: engagementRate
                                            });
                                        } catch { }

                                        // Track in Mixpanel
                                        try {
                                            trackEvent('Search_Filter_Applied', {
                                                screen_name: 'SearchHistory',
                                                button_name: 'Filter',
                                                filter_type: 'engagement_rating',
                                                filter_value: val,
                                                previous_value: engagementRate
                                            });
                                        } catch { }
                                    }}

                                />

                            </View>
                        </View>
                        <View style={styles.age}>
                            <Text style={styles.switchTexts}>Date Published</Text>
                            <View style={styles.switch}>
                                <CustomSwitchSelector
                                    options={Day}
                                    value={datePublished}
                                    onChange={(val) => {
                                        setDatePublished(val);
                                        setIsButtonEnabled(false);

                                        // Track in Firebase Analytics (GA4)
                                        try {
                                            trackFilterApplied('date_published', val, 'SearchHistory', {
                                                filter_type: 'date_published',
                                                previous_value: datePublished
                                            });
                                        } catch { }

                                        // Track in Mixpanel
                                        try {
                                            trackEvent('Search_Filter_Applied', {
                                                screen_name: 'SearchHistory',
                                                button_name: 'Filter',
                                                filter_type: 'date_published',
                                                filter_value: val,
                                                previous_value: datePublished
                                            });
                                        } catch { }
                                    }}

                                />


                            </View>
                        </View>
                        <View style={styles.difficulty}>
                            <View style={styles.switch}>
                                <Stack w="100%" maxW="100%" mx="auto">
                                    <Text style={styles.difficultyCon}>Difficulty Level</Text>
                                    <Input
                                        borderRadius={8}
                                        backgroundColor="white"
                                        borderColor={colors.DeepGary}
                                        padding={3}
                                        focusOutlineColor="blue"
                                        style={styles.filterinput}
                                        value={sliderValue.toString()}
                                        onChangeText={(text) => {
                                            // Only allow numbers
                                            const numericValue = text.replace(/[^0-9]/g, '');
                                            const numValue = parseInt(numericValue) || 0;

                                            // Validate range (1-10) and cap at 10
                                            if (numValue >= 1 && numValue <= 10) {
                                                setSliderValue(numValue);
                                                setIsButtonEnabled(false);
                                            } else if (numValue > 10) {
                                                // Cap at 10 when value exceeds 10
                                                setSliderValue(10);
                                                setIsButtonEnabled(false);
                                            } else if (numValue === 0) {
                                                // Allow empty or 0 for typing
                                                setSliderValue('');
                                            }
                                        }}
                                        keyboardType="numeric"
                                        maxLength={2}
                                        placeholder="1-10"
                                    />
                                </Stack>
                                <View style={styles.sliderCon}>
                                    <Text style={styles.slider}>1</Text>

                                    <MultiSlider
                                        values={[sliderValue]}
                                        sliderLength={255}
                                        onValuesChange={values => {
                                            const newValue = values[0];
                                            setSliderValue(newValue);
                                            setIsButtonEnabled(false);

                                            // Track in Firebase Analytics (GA4)
                                            try {
                                                trackFilterApplied('difficulty_level', newValue, 'SearchHistory', {
                                                    filter_type: 'difficulty_level',
                                                    previous_value: sliderValue,
                                                    range: '1-10'
                                                });
                                            } catch { }

                                            // Track in Mixpanel
                                            try {
                                                trackEvent('Search_Filter_Applied', {
                                                    screen_name: 'SearchHistory',
                                                    button_name: 'Filter',
                                                    filter_type: 'difficulty_level',
                                                    filter_value: newValue,
                                                    previous_value: sliderValue,
                                                    range: '1-10'
                                                });
                                            } catch { }
                                        }}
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
                            <Text style={{ ...styles.switchTexts, }}>Duration</Text>
                            <View>
                                <Radio.Group
                                    name="teachingLocation"
                                    value={selectedValue}
                                    onChange={(nextValue) => {
                                        // Toggle logic: if the selected value is already selected, unselect it
                                        if (selectedValue === nextValue) {
                                            setSelectedValue(null); // Deselect
                                            setIsButtonEnabled(true); // or whatever you want when it's unselected
                                        } else {
                                            setSelectedValue(nextValue); // Select new value
                                            setIsButtonEnabled(false);  // or set accordingly
                                        }
                                    }}
                                >
                                    {teachingOptions.map((option, index) => {
                                        const isSelected = selectedValue === option.value;

                                        return (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => {
                                                    if (isSelected) {
                                                        setSelectedValue(null); // Deselect if already selected

                                                        // Track in Firebase Analytics (GA4)
                                                        try {
                                                            trackFilterCleared('duration_filter', 'SearchHistory', {
                                                                filter_type: 'duration_filter',
                                                                cleared_value: option.value
                                                            });
                                                        } catch { }

                                                        // Track in Mixpanel
                                                        try {
                                                            trackEvent('Search_Filter_Cleared', {
                                                                screen_name: 'SearchHistory',
                                                                button_name: 'Filter',
                                                                filter_type: 'duration_filter',
                                                                cleared_value: option.value
                                                            });
                                                        } catch { }

                                                        // setIsButtonEnabled(true); // Enable button or do something
                                                    } else {
                                                        setSelectedValue(option.value); // Select

                                                        // Track in Firebase Analytics (GA4)
                                                        try {
                                                            trackFilterApplied('duration_filter', option.value, 'SearchHistory', {
                                                                filter_type: 'duration_filter',
                                                                previous_value: selectedValue
                                                            });
                                                        } catch { }

                                                        // Track in Mixpanel
                                                        try {
                                                            trackEvent('Search_Filter_Applied', {
                                                                screen_name: 'SearchHistory',
                                                                button_name: 'Filter',
                                                                filter_type: 'duration_filter',
                                                                filter_value: option.value,
                                                                previous_value: selectedValue
                                                            });
                                                        } catch { }

                                                        setIsButtonEnabled(false); // Disable or any logic
                                                    }
                                                }}
                                                style={{ flexDirection: 'row', alignItems: 'center' }}
                                            >
                                                <Radio
                                                    isChecked={isSelected}
                                                    value={option.value}
                                                    style={styles.radio}
                                                    _checked={{ borderColor: colors.Orange }}
                                                    _icon={{ color: colors.Orange }}
                                                    borderColor={colors.Primary}
                                                    accessibilityLabel={option.label}
                                                />
                                                <Text
                                                    style={[
                                                        styles.selectText,
                                                        { color: isSelected ? colors.Orange : 'gray' },
                                                    ]}
                                                >
                                                    {option.label}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    })}

                                </Radio.Group>

                            </View>

                        </View>
                        <View style={styles.primary}>
                            <Text style={styles.switchTexts}>Primary Audience</Text>
                            <View style={styles.switch}>
                                <CustomSwitchSelector
                                    options={Audience}
                                    value={primaryAudience}
                                    onChange={(val) => {
                                        setPrimaryAudience(val);
                                        setIsButtonEnabled(false);

                                        // Track in Firebase Analytics (GA4)
                                        try {
                                            trackFilterApplied('primary_audience', val, 'SearchHistory', {
                                                filter_type: 'primary_audience',
                                                previous_value: primaryAudience
                                            });
                                        } catch { }

                                        // Track in Mixpanel
                                        try {
                                            trackEvent('Search_Filter_Applied', {
                                                screen_name: 'SearchHistory',
                                                button_name: 'Filter',
                                                filter_type: 'primary_audience',
                                                filter_value: val,
                                                previous_value: primaryAudience
                                            });
                                        } catch { }
                                    }}

                                />

                            </View>
                        </View>



                    </View>

                </ScrollView>
                <SafeAreaView style={{ backgroundColor: 'white', marginBottom: Platform.OS === "android" ? 20 : -20, }}>
                    <View style={{ paddingHorizontal: 15 }}>
                        <CustomButton
                            ButtonText={'Apply filters'}
                            backgroundColor={isButtonEnabled ? colors.DeepGary : colors.Orange}
                            borderColor={colors.Orange}
                            onPress={() => {
                                // Track in Firebase Analytics (GA4)
                                try {
                                    trackFilterApplied('comprehensive_filters', 'applied', 'SearchHistory', {
                                        filter_count: chips.length,
                                        has_verified_channels: isOn,
                                        difficulty_level: sliderValue,
                                        duration_filter: selectedValue,
                                        engagement_rating: engagementRate,
                                        date_published: datePublished,
                                        primary_audience: primaryAudience,
                                        age_requirement: selectedAgeRequirement,
                                        search_query: headerSearch,
                                        total_filters: [
                                            isOn ? 1 : 0,
                                            sliderValue ? 1 : 0,
                                            selectedValue ? 1 : 0,
                                            chips.length,
                                            engagementRate ? 1 : 0,
                                            datePublished ? 1 : 0,
                                            primaryAudience ? 1 : 0,
                                            selectedAgeRequirement ? 1 : 0
                                        ].reduce((a, b) => a + b, 0)
                                    });
                                } catch { }

                                // Track in Mixpanel
                                try {
                                    trackEvent('Search_Filter_Applied', {
                                        screen_name: 'SearchHistory',
                                        button_name: 'Apply_Filters',
                                        filter_count: chips.length,
                                        has_verified_channels: isOn,
                                        difficulty_level: sliderValue,
                                        duration_filter: selectedValue,
                                        engagement_rating: engagementRate,
                                        date_published: datePublished,
                                        primary_audience: primaryAudience,
                                        age_requirement: selectedAgeRequirement,
                                        search_query: headerSearch,
                                        total_filters: [
                                            isOn ? 1 : 0,
                                            sliderValue ? 1 : 0,
                                            selectedValue ? 1 : 0,
                                            chips.length,
                                            engagementRate ? 1 : 0,
                                            datePublished ? 1 : 0,
                                            primaryAudience ? 1 : 0,
                                            selectedAgeRequirement ? 1 : 0
                                        ].reduce((a, b) => a + b, 0)
                                    });
                                } catch { }

                                refScrollable.current.close();
                                handleSearchCont(headerSearch, isOn, sliderValue, selectedValue, chips, engagementRate, datePublished, primaryAudience, selectedAgeRequirement);

                                // setModalVisible(false);
                            }}
                            disabled={isButtonEnabled}
                        /></View>
                </SafeAreaView>
            </RBSheet>
            <Modal
                isOpen={modalVisible}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        accessibilityLabel="icon"
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <View style={styles.modalConH}>
                        <View style={styles.filtericon}>
                            <NotIcon />
                            <Text style={styles.modalText}>Filters</Text>
                        </View>
                        <TouchableOpacity onPress={() => { setModalVisible(false), clear() }} accessibilityLabel="Remove">
                            <RemoveIcon style={styles.removeIcon} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.line} />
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

                        <Modal.Body>

                            <View style={styles.modalCon}>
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
                                            setIsButtonEnabled(false)
                                            console.log('changed to:', newState);

                                            // Track in Firebase Analytics (GA4)
                                            try {
                                                trackFilterApplied('verified_channels', newState ? 'enabled' : 'disabled', 'SearchHistory', {
                                                    filter_type: 'verified_channels',
                                                    previous_value: isOn
                                                });
                                            } catch { }

                                            // Track in Mixpanel
                                            try {
                                                trackEvent('Search_Filter_Applied', {
                                                    screen_name: 'SearchHistory',
                                                    button_name: 'Filter',
                                                    filter_type: 'verified_channels',
                                                    filter_value: newState ? 'enabled' : 'disabled',
                                                    previous_value: isOn
                                                });
                                            } catch { }
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.line} />
                            <View style={styles.chipCon}>
                                <Text style={styles.switchTexts}>Topic of the Content</Text>

                                <View style={styles.chipsContainer}>
                                    {chips.map((chip, index) => (
                                        <View key={index} style={styles.chip}>
                                            <Text style={styles.chipText}>{chip}</Text>
                                            <TouchableOpacity onPress={() => removeChip(index)} accessibilityLabel="Close">
                                                <Xicon name="close" size={16} color="white" style={styles.removeIcons} />
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            </View>
                            <View style={styles.switch}>
                                <VStack
                                    w={'100%'}
                                    maxW="100%"
                                    mx="auto"
                                    style={{ paddingHorizontal: 0, marginTop: -20 }}
                                >
                                    <Input
                                        borderRadius={8}
                                        borderColor={colors.DeepGary}
                                        style={styles.input}
                                        value={inputValue}

                                        placeholderTextColor={colors.Primary}
                                        onChangeText={setInputValue}
                                        // height={40}
                                        padding={Platform.OS === "android" ? 2 : 3}
                                        onSubmitEditing={addChip}
                                        _focus={{
                                            backgroundColor: colors.White,
                                            borderColor: colors.DeepGary,
                                        }}
                                        InputRightElement={
                                            <SearchIcon style={styles.removeIcon} />
                                        }
                                    // placeholderTextColor={colors.Primary}
                                    />
                                </VStack>
                            </View>
                            <View style={styles.age}>
                                <Text style={styles.switchTexts}>Intended Audience Age</Text>
                                <View style={styles.switch}>
                                    <CustomSwitchSelector
                                        options={options}
                                        value={selectedAgeRequirement}
                                        onChange={(val) => {
                                            setSelectedAgeRequirement(val);
                                            setIsButtonEnabled(false);
                                        }}

                                    />
                                    {/* <SwitchSelector
                                    initial={selectedAgeRequirement !== null ? selectedAgeRequirement : -1}
                                    textColor={colors.DarkGray}
                                    key={switchKey}
                                    selectedColor={colors.White}
                                    buttonColor={colors.Orange}
                                    backgroundColor={colors.LightGray}
                                    textStyle={styles.textStyle}
                                    borderColor={colors.LightGray}
                                    hasPadding
                                    buttonMargin={4}
                                    height={36}
                                    options={options}
                                    testID="gender-switch-selector"
                                    accessibilityLabel="gender-switch-selector"
                                    onPress={(value) => { setSelectedAgeRequirement(value); setIsButtonEnabled(false) }}
                                /> */}

                                </View>
                            </View>
                            <View style={styles.age}>
                                <Text style={styles.switchTexts}>Minimum Engagement Rating</Text>
                                <View style={styles.switch}>
                                    <CustomSwitchSelector
                                        options={Engagement}
                                        value={engagementRate}
                                        onChange={(val) => {
                                            setEngagementRate(val);
                                            setIsButtonEnabled(false);
                                        }}

                                    />

                                </View>
                            </View>
                            <View style={styles.age}>
                                <Text style={styles.switchTexts}>Date Published</Text>
                                <View style={styles.switch}>
                                    <CustomSwitchSelector
                                        options={Day}
                                        value={datePublished}
                                        onChange={(val) => {
                                            setDatePublished(val);
                                            setIsButtonEnabled(false);
                                        }}

                                    />
                                    {/* <SwitchSelector
                                    initial={datePublished !== null ? datePublished : 0}
                                    textColor={colors.DarkGray}
                                    key={switchKey}
                                    selectedColor={colors.White}
                                    buttonColor={colors.Orange}
                                    buttonMargin={4}
                                    // selectedTextContainerStyle={{}}
                                    // valuePadding={16}
                                    height={36}
                                    backgroundColor={colors.LightGray}
                                    textStyle={styles.textStyle}
                                    borderColor={colors.LightGray}
                                    hasPadding
                                    options={Day}
                                    testID="newly-published-selector"
                                    accessibilityLabel="newly-published-selector"
                                    onPress={(value) => {
                                        if (value === datePublished) {
                                          setDatePublished(null); // Unselect if tapped again
                                        } else {
                                          setDatePublished(value);
                                        }
                                        setIsButtonEnabled(false);
                                      }}
                                /> */}

                                </View>
                            </View>
                            <View style={styles.difficulty}>
                                <View style={styles.switch}>
                                    <Stack w="100%" maxW="100%" mx="auto">
                                        <Text style={styles.difficultyCon}>Difficulty Level</Text>
                                        <Input
                                            borderRadius={8}
                                            backgroundColor="white"
                                            borderColor={colors.DeepGary}
                                            padding={3}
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
                                            sliderLength={255}
                                            onValuesChange={values => {
                                                console.log(values[0]),
                                                    setSliderValue(values[0]); setIsButtonEnabled(false)
                                            }}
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
                                <Text style={{ ...styles.switchTexts, }}>Duration</Text>
                                <View>
                                    <Radio.Group
                                        name="teachingLocation"
                                        value={selectedValue}
                                        onChange={(nextValue) => { setSelectedValue(nextValue); setIsButtonEnabled(false) }}
                                    >
                                        {teachingOptions.map((option, index) => (
                                            <View key={index} style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                <Radio
                                                    value={option.value}
                                                    style={styles.radio}
                                                    _checked={{ borderColor: colors.Orange }}
                                                    _icon={{ color: colors.Orange }}
                                                    borderColor={colors.Primary}
                                                />
                                                <Text
                                                    style={[
                                                        styles.selectText,
                                                        { color: selectedValue === option.value ? colors.Orange : 'gray' },
                                                    ]}
                                                >
                                                    {option.label}
                                                </Text>
                                            </View>
                                        ))}
                                    </Radio.Group>
                                </View>

                            </View>
                            <View style={styles.primary}>
                                <Text style={styles.switchTexts}>Primary Audience</Text>
                                <View style={styles.switch}>
                                    <CustomSwitchSelector
                                        options={Audience}
                                        value={primaryAudience}
                                        onChange={(val) => {
                                            setPrimaryAudience(val);
                                            setIsButtonEnabled(false);
                                        }}

                                    />

                                </View>
                            </View>



                        </Modal.Body>

                    </ScrollView>
                    <Modal.Footer width="100%" bg="white" >
                        <CustomButton
                            ButtonText={'Apply filters'}
                            backgroundColor={isButtonEnabled ? colors.DeepGary : colors.Orange}
                            borderColor={colors.Orange}
                            onPress={() => {
                                // Track in Firebase Analytics (GA4)
                                try {
                                    trackFilterApplied('comprehensive_filters', 'applied', 'SearchHistory', {
                                        filter_count: chips.length,
                                        has_verified_channels: isOn,
                                        difficulty_level: sliderValue,
                                        duration_filter: selectedValue,
                                        engagement_rating: engagementRate,
                                        date_published: datePublished,
                                        primary_audience: primaryAudience,
                                        age_requirement: selectedAgeRequirement,
                                        search_query: headerSearch,
                                        total_filters: [
                                            isOn ? 1 : 0,
                                            sliderValue ? 1 : 0,
                                            selectedValue ? 1 : 0,
                                            chips.length,
                                            engagementRate ? 1 : 0,
                                            datePublished ? 1 : 0,
                                            primaryAudience ? 1 : 0,
                                            selectedAgeRequirement ? 1 : 0
                                        ].reduce((a, b) => a + b, 0)
                                    });
                                } catch { }

                                // Track in Mixpanel
                                try {
                                    trackEvent('Search_Filter_Applied', {
                                        screen_name: 'SearchHistory',
                                        button_name: 'Apply_Filters',
                                        filter_count: chips.length,
                                        has_verified_channels: isOn,
                                        difficulty_level: sliderValue,
                                        duration_filter: selectedValue,
                                        engagement_rating: engagementRate,
                                        date_published: datePublished,
                                        primary_audience: primaryAudience,
                                        age_requirement: selectedAgeRequirement,
                                        search_query: headerSearch,
                                        total_filters: [
                                            isOn ? 1 : 0,
                                            sliderValue ? 1 : 0,
                                            selectedValue ? 1 : 0,
                                            chips.length,
                                            engagementRate ? 1 : 0,
                                            datePublished ? 1 : 0,
                                            primaryAudience ? 1 : 0,
                                            selectedAgeRequirement ? 1 : 0
                                        ].reduce((a, b) => a + b, 0)
                                    });
                                } catch { }

                                handleSearchCont(headerSearch,
                                    isOn,
                                    sliderValue,
                                    selectedValue,
                                    chips,
                                    engagementRate,
                                    datePublished,
                                    primaryAudience,
                                    selectedAgeRequirement);
                                setModalVisible(false);
                                // clear();
                            }}
                            disabled={isButtonEnabled}
                        />
                    </Modal.Footer>
                </Modal.Content>
            </Modal>

            <Modal
                isOpen={isModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setIsModel(false)}
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        accessibilityLabel="Icon"
                        onPress={() => setIsModel(false)}
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <Modal.Body>
                        <TouchableOpacity style={styles.modalCons} onPress={() => { setFullSummaryModel(true); setIsModel(false) }}>
                            <SummaryIcon width={30} height={30} />
                            <Text style={styles.modalText}>See full summary</Text>
                        </TouchableOpacity>
                        {/* <TouchableOpacity style={styles.modalCon} onPress={() => { handleNavigateSave(selectedItem); setIsModel(false) }}>
                            <SaveIcon />
                            <Text
                                style={styles.modalText}
                            >
                                Save
                            </Text>
                        </TouchableOpacity> */}
                        <TouchableOpacity style={{
                            flexDirection: 'row',
                            marginVertical: 12,
                        }} disabled={threeDotItem?.isSaved} onPress={() => { handleNavigateSave(selectedItem), setIsModel(false) }}>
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
                        <TouchableOpacity style={styles.modalCons} onPress={() => { handleInterest(selectedItem), setIsModel(false) }}>
                            <NotIcons width={30} height={30} />
                            <Text style={styles.modalText}>Not interested in this channel</Text>
                        </TouchableOpacity>
                        {/* <View style={styles.modalCons}>
                            <ReportIcon />
                            <Text style={styles.modalText}>Report</Text>
                        </View> */}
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
                <Modal.Content style={styles.modalContent}>
                    <ScrollView
                        onScrollEndDrag={(e) => {
                            const offsetY = e.nativeEvent.contentOffset.y;
                            if (offsetY < -50) {
                                // Swiped down
                                setFullSummaryModel(false);
                            }
                        }}
                    >
                        <TouchableOpacity
                            onPress={() => setFullSummaryModel(false)}
                            style={styles.wrapperCon}>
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

        </>
    );
};

export default SearchHistoryScreen;
