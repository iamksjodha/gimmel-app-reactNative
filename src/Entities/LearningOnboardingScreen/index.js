import React, { useRef, useState } from 'react';
import { FlatList, StatusBar, TouchableOpacity } from 'react-native';
import { Checkbox, Input, Radio, Text, View, VStack } from 'native-base';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Onboarding from 'react-native-onboarding-swiper';
import MultiSlider from '@ptomasroos/react-native-multi-slider';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import CustomButton from '../../CustomComponent/CustomButton';
import Image3 from '../../Assets/Images/interest.svg';
import Image6 from '../../Assets/Images/target.svg';
import NextIcon from '../../Assets/Images/Next-Icon.svg';
import BackIcon from '../../Assets/Images/Back-Icon.svg';
import DisableNextIcon from '../../Assets/Images/Disable-Next-Icon.svg';
import DeSelectIcon from '../../Assets/Images/Deselect-Icon.svg';
import SelectIcon from '../../Assets/Images/Select-Icon.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';

const LearningOnboardingScreen = ({ interest, educationalObjective, handleOnboarding }) => {
    const swiperRef = useRef(null);
    const [selectedTopic, setSelectedTopic] = useState([]);
    const [isSelectTeachingAll, setIsSelectTeachingAll] = useState(false);
    const [selectedObjective, setSelectedObjectives] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const isTopicObjectives = (topic) => selectedObjective.includes(topic);
    const toggleEducationObj = (topic) => {
        setSelectedObjectives((prevSelected) => {
            if (prevSelected.includes(topic)) {
                return prevSelected.filter(item => item !== topic);
            }
            return [...prevSelected, topic];
        });
    };


    const selectObjAll = () => {
        if (selectedObjective.length < educationalObjective.length) {
            const selectedData = educationalObjective?.map(item => item?.name)
            setSelectedObjectives(selectedData);
        } else {
            setSelectedObjectives([]);
        }
    };

    const toggleSelection = (topic) => {
        if (selectedTopic.includes(topic)) {
            setSelectedTopic(selectedTopic.filter(item => item !== topic));
        } else {
            setSelectedTopic([...selectedTopic, topic]);
        }
    };

    const isTopicSelected = (topic) => selectedTopic.includes(topic);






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
        <TouchableOpacity style={styles.nextCon}>
            <DisableNextIcon
                {...props}
            />
        </TouchableOpacity>
    );

    const isButtonEnabled = () => {
        return (
            selectedTopic && selectedTopic.length > 2 &&
            selectedObjective && selectedObjective.length > 0);
    };
    const Next = ({ ...props }) => (
        <TouchableOpacity style={styles.nextCon} onPress={() => goToNextPage()}>
            <NextIcon
                {...props}
            />
        </TouchableOpacity>
    );

    const Skip = ({ ...props }) => (
        <TouchableOpacity style={styles.skipCon} onPress={() => goToPreviousPage()}>
            <BackIcon
                {...props}
            />
        </TouchableOpacity>
    );



    const filteredTopics = (interest || []).filter(topic =>
        topic.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const renderTopicItem = ({ item }) => (
        <TouchableOpacity
            onPress={() => toggleSelection(item.name)}
            style={styles.selectCon}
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

    const renderObjectiveItem = ({ item }) => (
        <TouchableOpacity
            key={item?._id}
            onPress={() => toggleEducationObj(item.name)}
            style={styles.selectCon}
        >
            {!isTopicObjectives(item.name) ? <SelectIcon /> : <UnSelectIcon />}
            <Text style={[styles.cardsText, {
                color: !isTopicObjectives(item.name) ? colors.Secondary : colors.Orange,
            }]}>
                {item.name}
            </Text>
        </TouchableOpacity>
    );
    const deselectAll = () => {
        if (!isSelectTeachingAll) {
            setIsSelectTeachingAll(true)
            const topic = filteredTopics?.map(item => item?.name)
            setSelectedTopic(topic)
        } else {
            setIsSelectTeachingAll(false);
            setSelectedTopic([]);
        }
    };
    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <SafeAreaView style={styles.safeContainer}>
                <Onboarding
                    ref={swiperRef}
                    bottomBarHighlight={false}
                    bottomBarHeight={60}
                    DotComponent={Dot}
                    onSkip={goToPreviousPage}
                    DoneButtonComponent={Done}
                    NextButtonComponent={Next}
                    SkipButtonComponent={Skip}
                    pages={[
                        {
                            backgroundColor: colors.White,
                            subtitle: (
                                <View style={styles.slide}>
                                    <View style={styles.imageCon}>
                                        <Image3 />
                                    </View>
                                    <View>
                                        <Text style={styles.label}>Select topics of personal interest</Text>
                                        <Text style={styles.ageText}>Select at least three topics!</Text>
                                        <VStack w="100%" maxW="100%" mx="auto" marginTop={2}>
                                            <Input
                                                placeholder="Search subject"
                                                borderRadius={8}
                                                backgroundColor={colors.White}
                                                borderColor={colors.Secondary}
                                                focusOutlineColor={colors.Secondary}
                                                size={16}
                                                fontWeight={600}
                                                placeholderTextColor={colors.Secondary}

                                                fontFamily={'Manrope-Bold'}
                                                value={searchTerm}
                                                onChangeText={text => setSearchTerm(text)}
                                            />
                                        </VStack>

                                        <TouchableOpacity
                                            style={styles.selectCon}
                                            onPress={deselectAll}
                                        >
                                            {!isSelectTeachingAll ? <SelectIcon /> : <DeSelectIcon />}
                                            <Text style={[styles.deSelectText, { color: isSelectTeachingAll ? colors.Orange : colors.Secondary }]}>{isSelectTeachingAll ? "Deselect all" : "Select All"}</Text>
                                        </TouchableOpacity>
                                    </View>
                                    <KeyboardAwareScrollView style={styles.scroll} contentContainerStyle={{ flexGrow: 1 }}
                                        enableOnAndroid={true} extraScrollHeight={40} keyboardShouldPersistTaps="handled">

                                        <View style={styles.cardCon}>
                                            <FlatList
                                                data={filteredTopics}
                                                keyExtractor={(item, index) => index.toString()}
                                                renderItem={renderTopicItem}
                                                onEndReachedThreshold={0.5}
                                                showsVerticalScrollIndicator={false}
                                                contentContainerStyle={{ paddingBottom: 10 }} // to avoid last item being hidden
                                            />
                                        </View>
                                    </KeyboardAwareScrollView>
                                </View>
                            ),
                        },
                        {
                            backgroundColor: colors.White,
                            subtitle: (

                                <View>
                                    <View style={styles.imageCon}>
                                        <Image6 />
                                    </View>
                                    <View style={{ paddingHorizontal: 15 }}>
                                        <Text style={styles.edLabel}>Educational Objectives</Text>

                                        <TouchableOpacity
                                            style={styles.selectCon}
                                            onPress={selectObjAll}
                                        >
                                            {selectedObjective.length < educationalObjective.length ? <SelectIcon /> : <DeSelectIcon />}
                                            <Text style={[styles.deSelectText, { color: selectedObjective.length < educationalObjective.length ? colors.Secondary : colors.Orange }]}>
                                                {selectedObjective.length < educationalObjective.length ? 'Select all' : 'Deselect all'}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                    <KeyboardAwareScrollView style={[styles.slide, { paddingHorizontal: 15, marginBottom: "30%" }]}>

                                        <View style={styles.cardCon}>
                                            <FlatList
                                                data={educationalObjective}
                                                keyExtractor={(item, index) => index.toString()}
                                                renderItem={renderObjectiveItem}
                                                // onEndReached={handleLoadMoreObj}
                                                onEndReachedThreshold={0.5}
                                                showsVerticalScrollIndicator={false}
                                                contentContainerStyle={{ paddingBottom: 10 }} // to avoid last item being hidden
                                            />
                                            <View style={styles.button}>
                                                <CustomButton
                                                    ButtonText={'Okay'}
                                                    backgroundColor={isButtonEnabled() ? colors.Primary : colors.Disable}
                                                    borderColor={isButtonEnabled() ? colors.Primary : colors.Disable}
                                                    disabled={!isButtonEnabled()}
                                                    onPress={() => handleOnboarding(selectedTopic, selectedObjective)}
                                                />
                                            </View>
                                        </View>
                                    </KeyboardAwareScrollView>
                                </View>
                            ),
                        },

                    ]}
                />
            </SafeAreaView>
        </>
    )
}

export default LearningOnboardingScreen