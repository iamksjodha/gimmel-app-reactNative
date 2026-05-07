import React, { useEffect, useRef, useState } from 'react';
import { FlatList, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollViewBase, StatusBar, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Checkbox, Input, Radio, ScrollView, Stack, Text, View, VStack } from 'native-base';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Onboarding from 'react-native-onboarding-swiper';
import MultiSlider from '@ptomasroos/react-native-multi-slider';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import Image2 from '../../Assets/Images/age.svg';
import Image4 from '../../Assets/Images/restrictions.svg';
import Image5 from '../../Assets/Images/Layer-Image.svg';
import Image3 from '../../Assets/Images/interest.svg';
import Image6 from '../../Assets/Images/target.svg';
import NextIcon from '../../Assets/Images/Next-Icon.svg';
import BackIcon from '../../Assets/Images/Back-Icon.svg';
import DisableNextIcon from '../../Assets/Images/Disable-Next-Icon.svg';
import DeSelectIcon from '../../Assets/Images/Deselect-Icon.svg';
import SelectIcon from '../../Assets/Images/Select-Icon.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';

const OnBordingScreen = ({ handleOnboarding, handleLoadMore, handleLoadMoreRestriction, teachingTopic, contentMaturity, teachingLocation, eduction, handleNavigateHomeScreen, handleSkipData }) => {
    const swiperRef = useRef(null);
    const [selectedRoles, setSelectedRoles] = useState([]);

    const insets = useSafeAreaInsets();

    const [selectedTopics, setSelectedTopics] = useState([]);
    const [selectedItem, setSelectedItem] = useState([]);
    const [sliderValues, setSliderValues] = useState([10, 75]);
    const [isSelectClicked, setIsSelectClicked] = useState(false);
    const [isSelectTeachingAll, setIsSelectTeachingAll] = useState(false);
    const [selectedValue, setSelectedValue] = useState([]);
    const [selectedObjectives, setSelectedObjectives] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [maturity, setMaturity] = useState('')
    const [selectedRoleValue, setSelectedRoleValue] = useState('');
    const [selectedValues, setSelectedValues] = useState([]);
    const [isDone, setIsDone] = useState(false);
    const totalPages = 5;
    const [minVal, setMinVal] = useState('10');
    const [maxVal, setMaxVal] = useState('75');
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);
    const [currentPage, setCurrentPage] = useState(swiperRef?.current?.state?.currentPage || 0);
    const [error, setError] = useState('');
    const [isScrollEnabled, setIsScrollEnabled] = useState(false);
    useEffect(() => {

        if (swiperRef?.current) {
            setCurrentPage(swiperRef.current.state.currentPage);
        }
    }, [currentPage]);
    const isTopicObjectives = (topic) => selectedObjectives.includes(topic);
    const toggleEducationObj = (topic) => {
        setSelectedObjectives((prevSelected) => {
            let updatedSelected;
            if (prevSelected.includes(topic)) {
                updatedSelected = prevSelected.filter(item => item !== topic);
            } else {
                updatedSelected = [...prevSelected, topic];
            }
            // Update isButtonDisabled based on new selection
            setIsButtonDisabled(updatedSelected.length < 1);

            return updatedSelected;
        });
    };

    const handleDonePress = () => {
        // Set the state to true when Done is pressed
        setIsDone(true);
    };

    const isAnyRoleSelected = Object.values(selectedRoles).some(value => value);

    const selectObjAll = () => {
        if (selectedObjectives.length < eduction.length) {
            const selectedData = eduction?.map(item => item?.name)
            setSelectedObjectives(selectedData);
            setIsButtonDisabled(false);
        } else {
            setSelectedObjectives([]);
            setIsButtonDisabled(true)
        }
    };

    const toggleSelection = (topic) => {
        let updatedTopics;

        if (selectedTopics.includes(topic)) {
            updatedTopics = selectedTopics.filter(item => item !== topic);
        } else {
            updatedTopics = [...selectedTopics, topic];
        }

        setSelectedTopics(updatedTopics);

        // Enable button only if at least 3 topics are selected
        setIsButtonDisabled(updatedTopics.length < 3);
    };


    const isTopicSelected = (topic) => selectedTopics.includes(topic);

    const toggleSelectionItem = (topic) => {
        setSelectedItem((prevSelected) => {
            let updatedSelection;

            if (prevSelected.includes(topic)) {
                updatedSelection = prevSelected.filter(item => item !== topic);
            } else {
                updatedSelection = [...prevSelected, topic];
            }

            // Update button disabled state
            setIsButtonDisabled(updatedSelection.length < 1);

            return updatedSelection;
        });

    };
    const isTopicSelectedItem = (topic) => selectedItem.includes(topic);
    const selectAll = () => {
        if (!isSelectClicked) {
            setIsSelectClicked(true);
            const selectedValues = contentMaturity.map(item => item.name);
            setSelectedItem(selectedValues);
            setIsButtonDisabled(false)
        } else {
            setIsButtonDisabled(true)
            setIsSelectClicked(false);
            setSelectedItem([])
        }
    };

    const handleAgeInput = (val, type) => {
        let numeric = val.replace(/[^0-9]/g, '').slice(0, 2);
        let num = parseInt(numeric);

        if (isNaN(num)) num = '';

        if (type === 'min') {
            if (num === '' || num < 10) {
                setError('Min age cannot be less than 10');
            } else if (num > parseInt(maxVal || 75)) {
                setError('Min age cannot be greater than Max age');
            } else {
                setError('');
            }

            setMinVal(num.toString());
            setSliderValues([num, sliderValues[1]]);
        } else if (type === 'max') {
            if (num > 75) num = 75;

            if (num === '' || num < parseInt(minVal || 10)) {
                setError('Max age cannot be less than Min age');
            } else {
                setError('');
            }

            setMaxVal(num.toString());
            setSliderValues([sliderValues[0], num]);
        }
    };






    const onValuesChange = (values) => {
        setSliderValues(values);
    };

    const handleRolePress = (role) => {
        setSelectedRoles((prevRoles) => {
            const rolesArray = Array.isArray(prevRoles) ? prevRoles : [];

            const updatedRoles = rolesArray.includes(role)
                ? rolesArray.filter((r) => r !== role) // Remove if exists
                : [...rolesArray, role]; // Add if not present

            // Set button disabled state based on updatedRoles
            setIsButtonDisabled(updatedRoles.length === 0);

            return updatedRoles;
        });
    };
    const goToPreviousPage = () => {
        if (swiperRef.current) {
            const currentPage = swiperRef.current.state.currentPage;
            if (currentPage > 0) {
                swiperRef.current.goToPage(currentPage - 1);
            }
        }
    };
    const goToNextPage = () => {
        if (swiperRef.current) {
            const currentPage = swiperRef.current.state.currentPage;
            if (currentPage > 0 || currentPage < 7) {
                swiperRef.current.goToPage(currentPage + 1);
            }
        }
    };

    const Dot = ({ selected }) => (
        <View
            style={{
                width: 8,
                height: 8,
                borderRadius: 5,
                backgroundColor: selected ? colors.Orange : 'gray',
                marginHorizontal: 10,
            }}
        />
    );
    const Done = ({ ...props }) => (
        <TouchableOpacity style={styles.nextCon} onPress={handleDonePress} >
            <DisableNextIcon
                {...props}
            />
        </TouchableOpacity>
    );

    const isButtonEnabled = () => {
        return (selectedRoleValue &&
            selectedTopics && selectedTopics.length > 0 &&
            selectedItem &&
            sliderValues && sliderValues.length > 0 &&
            selectedValues && selectedValues.length > 0 &&
            selectedObjectives && selectedObjectives.length > 0);
    };
    const Next = ({ ...props }) => (
        <CustomButton
            ButtonText={"Next"}
            backgroundColor={colors.Orange}
            borderColor={colors.Orange}
            marginBottom={'1%'}
        // onPress={handleNavigateSucces}
        />
    );

    const Skip = ({ ...props }) => (
        <TouchableOpacity style={styles.skipCon} onPress={() => goToPreviousPage()}>
            <BackIcon
                {...props}
            />
        </TouchableOpacity>
    );




    const filteredTopics = teachingTopic.filter(topic =>
        topic.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filterContentMaturity = contentMaturity.filter(item =>
        item.name.toLowerCase().includes(maturity.toLowerCase())
    );




    const deselectAll = () => {
        if (!isSelectTeachingAll) {
            setIsSelectTeachingAll(true)
            const topic = filteredTopics?.map(item => item?.name)
            setSelectedTopics(topic)
            setIsButtonDisabled(false)
        } else {
            setIsSelectTeachingAll(false);
            setIsButtonDisabled(true)
            setSelectedTopics([]);
        }
    };


    const handleButtonPress = () => {
        if (currentPage === totalPages - 1) {
        } else {
            if (swiperRef.current) {
                swiperRef.current.goNext();
            }
        }
    };

    const onPageChanged = (index) => {
        setCurrentPage(index);
    };


    const userTypeArray = selectedRoleValue.split(",").map(item => item.trim());
    // const userTypeArray = selectedRoleValue.split(", ").join('", "');
    const renderTopicItem = ({ item }) => (
        <TouchableOpacity
            onPress={() => toggleSelection(item.name)}
            style={[styles.selectCon, { paddingHorizontal: 15 }]}
        >
            {!isTopicSelected(item.name) ? <SelectIcon /> : <UnSelectIcon />}
            <Text
                style={[
                    styles.selectText,
                    {
                        color: !isTopicSelected(item.name) ? colors.Secondary : colors.Orange,
                    },
                ]}
            >
                {item.name}
            </Text>
        </TouchableOpacity>
    );

    return (
        <>

            <StatusBar
                barStyle="dark-content"
                backgroundColor={colors.White}
                translucent={true}
            />
            <SafeAreaView style={{ ...styles.safeContainer, }}>
                <Onboarding
                    ref={swiperRef}
                    bottomBarHighlight={false}
                    bottomBarHeight={60}
                    DotComponent={Dot}
                    imageContainerStyles={{ display: 'none' }}
                    // flatlistProps={{ scrollEnabled: isScrollEnabled }}
                    onSkip={goToPreviousPage}
                    DoneButtonComponent={() => null}
                    NextButtonComponent={() => null}
                    SkipButtonComponent={() => null}
                    pageIndexCallback={(index) => {

                        setCurrentPage(index);
                        // Do validation based on the page
                        if (index === 0) {
                            setIsButtonDisabled(selectedRoles.length === 0);
                            // setIsScrollEnabled(selectedRoles.length !== 0)
                        } else if (index === 1) {
                            const [min, max] = sliderValues;
                            setIsButtonDisabled(!(min && max && min >= 10 && max <= 75 && min <= max));
                        } else if (index === 2) {
                            setIsButtonDisabled(selectedTopics.length < 3);
                        } else if (index === 3) {
                            setIsButtonDisabled(selectedItem.length === 0); // or your condition
                        } else if (index === 4) {
                            setIsButtonDisabled(selectedObjectives.length === 0);
                        } else {
                            setIsButtonDisabled(false);
                        }
                    }}

                    pages={[

                        {
                            backgroundColor: colors.White,
                            subtitle: (
                                <View style={[styles.slide, { paddingHorizontal: 15 }]}>
                                    <View style={styles.imageCon}>
                                        {/* <Image1 /> */}
                                    </View>
                                    <View style={styles.cardConTime}>
                                        <Text style={styles.label}>Are you a...</Text>

                                        {/* School staff member button */}
                                        <TouchableOpacity
                                            style={[
                                                styles.secondButton,
                                                {
                                                    backgroundColor: selectedRoles.includes('School staff member') ? colors.Orange : colors.White,
                                                    borderColor: selectedRoles.includes('School staff member') ? colors.Orange : colors.Secondary,
                                                },
                                            ]}
                                            onPress={() => handleRolePress('School staff member')}
                                        >
                                            <Text
                                                style={[
                                                    styles.buttonText,
                                                    {
                                                        color: selectedRoles.includes('School staff member') ? colors.White : colors.Secondary,
                                                    },
                                                ]}
                                            >
                                                School staff member
                                            </Text>
                                        </TouchableOpacity>


                                        <TouchableOpacity
                                            style={[
                                                styles.secondButton,
                                                {
                                                    backgroundColor: selectedRoles.includes('Parent/guardian') ? colors.Orange : colors.White,
                                                    borderColor: selectedRoles.includes('Parent/guardian') ? colors.Orange : colors.Secondary,
                                                },
                                            ]}
                                            onPress={() => handleRolePress('Parent/guardian')}
                                        >
                                            <Text
                                                style={[
                                                    styles.buttonText,
                                                    {
                                                        color: selectedRoles.includes('Parent/guardian') ? colors.White : colors.Secondary,
                                                    },
                                                ]}
                                            >
                                                Parent/guardian
                                            </Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[
                                                styles.secondButton,
                                                {
                                                    backgroundColor: selectedRoles.includes('Therapist') ? colors.Orange : colors.White,
                                                    borderColor: selectedRoles.includes('Therapist') ? colors.Orange : colors.Secondary,
                                                },
                                            ]}
                                            onPress={() => handleRolePress('Therapist')}
                                        >
                                            <Text
                                                style={[
                                                    styles.buttonText,
                                                    {
                                                        color: selectedRoles.includes('Therapist') ? colors.White : colors.Secondary,
                                                    },
                                                ]}
                                            >
                                                Therapist
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ),
                        },
                        {
                            backgroundColor: colors.White,
                            subtitle: (
                                <KeyboardAwareScrollView
                                    style={{ flex: 1, backgroundColor: 'white' }}
                                    contentContainerStyle={{ flexGrow: 1, }}
                                    enableOnAndroid={true}
                                    extraScrollHeight={80} // Optional: to give extra space above keyboard
                                    keyboardShouldPersistTaps="handled"
                                    scrollEnabled={false}
                                >
                                    <View style={[styles.slide, { paddingHorizontal: 15 }]}>
                                        <View style={styles.imageCon}>
                                            <Image2 style={styles.image} />
                                        </View>

                                        <Text style={styles.label}>What is the age range of the students you teach?</Text>
                                        <Text style={styles.ageText}>Minimum age</Text>

                                        <View style={[styles.rangeCon,]}>
                                            <Text style={styles.numText1}>10</Text>
                                            <View style={{ pointerEvents: "none" }}>
                                                <MultiSlider
                                                    values={sliderValues}
                                                    sliderLength={240}
                                                    onValuesChangeStart={() => {
                                                        setIsScrollEnabled(false);
                                                    }}
                                                    onValuesChange={(values) => {
                                                        setSliderValues(values);
                                                        setIsScrollEnabled(false);
                                                    }}
                                                    onValuesChangeFinish={() => {
                                                        setIsScrollEnabled(true);
                                                    }}
                                                    min={10}
                                                    max={75}
                                                    step={1}
                                                    snapped={true}
                                                    trackStyle={styles.track}
                                                    selectedStyle={styles.selectedTrack}
                                                    unselectedStyle={styles.unselectedTrack}
                                                    containerStyle={styles.multiSliderContainer}
                                                    markerOffsetY={5}
                                                    markerStyle={styles.thumb}
                                                />
                                            </View>
                                            <Text style={styles.numText2}>75</Text>
                                        </View>

                                        <View style={[styles.cardMainCon,]}>
                                            <View style={styles.cardTextCon}>
                                                <Input
                                                    h={10}
                                                    w="30%"
                                                    alignSelf="flex-start"
                                                    borderRadius={10}
                                                    borderColor={'white'}
                                                    keyboardType="number-pad"
                                                    maxLength={2}
                                                    style={styles.ageInput}
                                                    value={minVal}
                                                    onChangeText={(val) => handleAgeInput(val, 'min')}
                                                />
                                                <Text style={styles.yearText}>-</Text>
                                                <Input
                                                    h={10}
                                                    w="30%"
                                                    alignSelf="flex-start"
                                                    borderRadius={10}
                                                    borderColor={'white'}
                                                    keyboardType="number-pad"
                                                    maxLength={2}
                                                    style={styles.ageInput}
                                                    value={maxVal}
                                                    onChangeText={(val) => handleAgeInput(val, 'max')}
                                                />
                                                <Text style={styles.yearText}>years</Text>
                                            </View>
                                        </View>

                                        {error !== '' && <Text style={styles.errorMessage}>{error}</Text>}
                                    </View>
                                </KeyboardAwareScrollView>


                            ),
                        },
                        {
                            backgroundColor: colors.White,

                            subtitle: (
                                <FlatList
                                    data={[
                                        { type: 'header', id: 'header' },
                                        ...filteredTopics
                                    ]}
                                    keyExtractor={(item, index) => item.id || index.toString()}
                                    renderItem={({ item, index }) => {
                                        if (item.type === 'header') {
                                            return (
                                                <View style={[styles.slide, { paddingBottom: 0, marginBottom: 0, paddingHorizontal: 15 }]}>
                                                    <View style={styles.imageCon}>
                                                        <Image3 />
                                                    </View>
                                                    <Text style={styles.label}>Select topics of teaching interest</Text>
                                                    <Text style={styles.ageText}>Select at least three topics!</Text>

                                                    <VStack w="100%" maxW="100%" marginTop={3}>
                                                        <Input
                                                            placeholder="Search subject"
                                                            borderRadius={8}
                                                            backgroundColor={colors.White}
                                                            borderColor={colors.Secondary}
                                                            focusOutlineColor={colors.Secondary}
                                                            size={16}
                                                            placeholderTextColor={colors.Secondary}
                                                            fontFamily={'Manrope-Bold'}
                                                            value={searchTerm}
                                                            onChangeText={text => setSearchTerm(text)}
                                                        />
                                                    </VStack>

                                                    <TouchableOpacity
                                                        style={[styles.selectCon,]}
                                                        onPress={deselectAll}
                                                    >
                                                        {!isSelectTeachingAll ? <SelectIcon /> : <DeSelectIcon />}
                                                        <Text style={[styles.deSelectText, { color: isSelectTeachingAll ? colors.Orange : colors.Secondary }]}>{isSelectTeachingAll ? "Deselect all" : "Select All"}</Text>
                                                    </TouchableOpacity>
                                                </View>
                                            );
                                        }
                                        return renderTopicItem({ item });
                                    }}
                                    onEndReached={handleLoadMore}
                                    onEndReachedThreshold={0.5}
                                    showsVerticalScrollIndicator={true}
                                    contentContainerStyle={{ paddingBottom: 200 }}
                                />
                            ),
                        },
                        {
                            backgroundColor: colors.White,
                            subtitle: (
                                <FlatList
                                    data={[
                                        { type: 'header', id: 'header' },
                                        ...filterContentMaturity
                                    ]}
                                    keyExtractor={(item, index) => item.id || index.toString()}
                                    renderItem={({ item, index }) => {
                                        if (item.type === 'header') {
                                            return (
                                                <View style={[styles.slide, { marginBottom: 0, paddingHorizontal: 15 }]}>
                                                    <View style={styles.imageCon}>
                                                        <Image4 />
                                                    </View>
                                                    <View style={[styles.cardCon,]}>
                                                        <Text style={styles.label}>Content Maturity Restrictions</Text>

                                                        <VStack w="100%" maxW="100%" style={styles.stackStyle}>
                                                            <Input
                                                                placeholder="Choose what content to have hidden"
                                                                borderRadius={8}
                                                                backgroundColor={colors.White}
                                                                borderColor={colors.Secondary}
                                                                focusOutlineColor={colors.Secondary}
                                                                size={16}
                                                                placeholderTextColor={colors.Secondary}
                                                                fontFamily={'Manrope-Bold'}
                                                                value={maturity}
                                                                onChangeText={text => setMaturity(text)}
                                                            />
                                                        </VStack>

                                                        <TouchableOpacity
                                                            style={[styles.selectCon, { marginBottom: -15 }]}
                                                            onPress={selectAll}
                                                        >
                                                            {isSelectClicked ? <DeSelectIcon /> : <  SelectIcon />}
                                                            <Text style={[styles.deSelectText, { color: !isSelectClicked ? colors.Secondary : colors.Orange }]}>
                                                                {isSelectClicked ? "Deselect all" : "Select all"}
                                                            </Text>
                                                        </TouchableOpacity>
                                                    </View>
                                                </View>
                                            );
                                        }
                                        return (
                                            <TouchableOpacity
                                                onPress={() => toggleSelectionItem(item.name)}
                                                style={[styles.selectCon, { paddingHorizontal: 15 }]}
                                            >
                                                {!isTopicSelectedItem(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                <Text
                                                    style={[
                                                        styles.selectText,
                                                        {
                                                            color: !isTopicSelectedItem(item.name)
                                                                ? colors.Secondary
                                                                : colors.Orange,
                                                        },
                                                    ]}
                                                >
                                                    {item.name}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    }}
                                    onEndReached={handleLoadMoreRestriction}
                                    onEndReachedThreshold={0.5}
                                    showsVerticalScrollIndicator={true}
                                    contentContainerStyle={{ paddingBottom: 200, }}
                                />
                            ),
                        },

                        {
                            backgroundColor: colors.White,
                            subtitle: (
                                <FlatList
                                    data={[
                                        { type: 'header', id: 'header' },
                                        ...(eduction && Array.isArray(eduction) ? eduction : [])
                                    ]}
                                    keyExtractor={(item, index) => item.id || index.toString()}
                                    renderItem={({ item, index }) => {
                                        if (item.type === 'header') {
                                            return (
                                                <View style={[styles.slide, { paddingBottom: 0, marginBottom: 0, paddingHorizontal: 15 }]}>
                                                    <View style={styles.imageCon}>
                                                        <Image6 />
                                                    </View>
                                                    <Text style={styles.label}>Educational Objectives for Students</Text>

                                                    <TouchableOpacity
                                                        style={[styles.selectCon, { marginVertical: 0, marginBottom: 0, paddingBottom: 0, }]}
                                                        onPress={selectObjAll}
                                                    >
                                                        {selectedObjectives.length < eduction.length ? <SelectIcon /> : <DeSelectIcon />}
                                                        <Text style={[styles.deSelectText, { color: selectedObjectives.length < eduction.length ? colors.Secondary : colors.Orange }]}>
                                                            {selectedObjectives.length < eduction.length ? 'Select all' : 'Deselect all'}
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View>
                                            );
                                        }
                                        return (
                                            <TouchableOpacity
                                                onPress={() => toggleEducationObj(item.name)}
                                                style={[styles.selectCon, { paddingHorizontal: 15 }]}
                                            >
                                                {!isTopicObjectives(item.name) ? <SelectIcon /> : <UnSelectIcon />}
                                                <Text style={[styles.cardsText, {
                                                    color: !isTopicObjectives(item.name) ? colors.Secondary : colors.Orange,
                                                }]}>
                                                    {item.name}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    }}
                                    showsVerticalScrollIndicator={true}
                                    contentContainerStyle={{ paddingBottom: 200 }}
                                />
                            ),
                        },

                    ]}
                />

                <TouchableOpacity style={styles.skipCons}
                    disabled={isButtonDisabled}
                    onPress={handleButtonPress}
                >

                    <CustomButton
                        ButtonText={swiperRef?.current?.state?.currentPage === 4 ? "Finish" : "Next"}
                        backgroundColor={colors.Primary}
                        borderColor={colors.Primary}
                        marginBottom={'1%'}
                        onPress={() => swiperRef?.current?.state?.currentPage === 4 ? handleOnboarding(selectedRoles, selectedTopics, selectedItem, sliderValues, selectedValues, selectedObjectives) : swiperRef.current?.goNext()}
                        disabled={isButtonDisabled}
                    />
                </TouchableOpacity>


            </SafeAreaView>

        </>
    );
};

export default OnBordingScreen;
