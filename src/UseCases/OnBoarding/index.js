import React, { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';

import OnBoardingScreen from '../../Entities/OnBoardingScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import { AlertHelper } from '../../utils/AlertHelper';
import AuthService from '../../services/AuthService';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OnBoarding = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { option } = route.params
    const [teachingTopic, setTeachingTopic] = useState([])
    const [contentMaturity, setContentMaturity] = useState([])
    const [teachingLocation, setTeachingLocation] = useState([])
    const [teachingTotal, setTeachingTotal] = useState('');
    const [restrictionTotal, setRestrictionTotal] = useState('');
    const [eduction, setEducation] = useState([]);
    const [page, setPage] = useState(1);
    const [pageRestriction, setPageRestriction] = useState(1);
    const handleNavigateOnBoardingSuccess = () => {
        navigation.navigate('OnBoardingSuccess');
    };
    const handleNavigateHomeScreen = () => {
        navigation.navigate('TabNavigation');
    };
    useEffect(() => {
        // handleTeachingToic();
        handleTeachingLocations();
        handleEducationalObjectives();
    }, [])

    useEffect(() => {
        handleTeachingToic(page);
    }, [page])

    useEffect(() => {
        handleContentmaturity(pageRestriction);
    }, [pageRestriction])

    const handleOnboarding = async (userTypeArray, selectedTopics, selectedItem, sliderValues, selectedValues, selectedObjectives) => {

        if (userTypeArray.length < 1) {
            AlertHelper.show('danger', 'Gimmel', "Please select Are you a..");
            return;
        }
        if (selectedTopics.length < 3) {
            AlertHelper.show('danger', 'Gimmel', "Please select atleast three Topics");
            return;

        } else if (selectedObjectives.length < 1) {
            AlertHelper.show('danger', 'Gimmel', "Please select educational objective ");
            return;
        }
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.OnBoarding(userTypeArray, selectedTopics, selectedItem, sliderValues, selectedValues, selectedObjectives, option);
            console.log(result, " result")
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                navigation.navigate('OnBoardingSuccess');
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleTeachingToic = async (page) => {
        try {
            const result = await AuthService.Teaching(page);
            if (result?.success) {
                setTeachingTotal(result?.data?.total)
                if (page === 1) {
                    setTeachingTopic(result?.data?.teachTopic || []);
                } else {
                    setTeachingTopic(prev => [...prev, ...(result?.data?.teachTopic || [])]);
                }

            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            console.log('Error occurred:', 'Gimmel', error);
        }
    };
    console.log(contentMaturity, "contentMaturiyt")
    const handleContentmaturity = async (pageRestriction) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.Contentmaturity(pageRestriction);

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setRestrictionTotal(result?.data?.total)
                if (pageRestriction === 1) {
                    setContentMaturity(result?.data?.contMaturity || []);
                } else {
                    setContentMaturity(prev => [...prev, ...(result?.data?.contMaturity || [])]);
                }
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleTeachingLocations = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.TeachingLocations();
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setTeachingLocation(result?.data?.teachLocation)
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleEducationalObjectives = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.EducationalObjectives();
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setEducation(result?.data?.education)
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };
    const handleLoadMore = () => {
        if (teachingTopic?.length < teachingTotal) {
            setPage(page + 1);
        } else {
            return;
        }
    }
    const handleLoadMoreRestriction = () => {
        if (contentMaturity?.length < restrictionTotal) {
            setPageRestriction(pageRestriction + 1);
        } else {
            return;
        }
    }

    return <OnBoardingScreen
        handleNavigateOnBoardingSuccess={handleNavigateOnBoardingSuccess}
        handleOnboarding={handleOnboarding}
        handleLoadMoreRestriction={handleLoadMoreRestriction}
        teachingTopic={teachingTopic}
        contentMaturity={contentMaturity}
        handleLoadMore={handleLoadMore}
        teachingLocation={teachingLocation}
        eduction={eduction}
        handleNavigateHomeScreen={handleNavigateHomeScreen}
    />;
};

export default OnBoarding;
