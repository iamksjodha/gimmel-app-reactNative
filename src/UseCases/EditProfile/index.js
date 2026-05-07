import React, { useContext, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import EditProfileScreen from '../../Entities/EditProfileScreen';
import { ProfileInfoContext } from '../../Context/ProfileContext';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';

const EditProfile = () => {
    const navigation = useNavigation();
    const [ProfileInfoState, updateProfileInfoState] = useContext(ProfileInfoContext);
    const [profileInfo, setProfileInfo] = useState(ProfileInfoState[0]);

    // State for API data (moved from Profile screen)
    const [teachingTopic, setTeachingTopic] = useState([]);
    const [contentMaturity, setContentMaturity] = useState([]);
    const [eduction, setEducation] = useState([]);
    const [page, setPage] = useState(1);
    const [pageRestriction, setPageRestriction] = useState(1);
    const [teachingTotal, setTeachingTotal] = useState('');
    const [restrictionTotal, setRestrictionTotal] = useState('');

    useEffect(() => {
        setProfileInfo(ProfileInfoState[0]);
    }, [ProfileInfoState]);

    // API Functions (moved from Profile screen)
    const handleEducationalObjectives = async () => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.EducationalObjectives();
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setEducation(result?.data?.education);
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
                setTeachingTotal(result?.data?.total);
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
            console.log('Error occurred:topic', 'Gimmel', error);
        }
    };

    const handleContentmaturity = async (pageRestriction) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.Contentmaturity(pageRestriction);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setRestrictionTotal(result?.data?.total);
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
            console.log('Error occurred:maturity', 'Gimmel', error);
        }
    };

    // Load data on component mount
    useEffect(() => {
        handleEducationalObjectives();
        handleTeachingToic(page);
        handleContentmaturity(pageRestriction);
    }, []);

    useEffect(() => {
        handleTeachingToic(page);
    }, [page]);

    useEffect(() => {
        handleContentmaturity(pageRestriction);
    }, [pageRestriction]);

    const handleProfileUpdate = async () => {
        try {
            const result = await AuthService.userInfo();
            if (result?.success) {
                setProfileInfo(result?.data);
                updateProfileInfoState([result?.data]);
            } else {
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    // Load more functions
    const handleLoadMore = () => {
        if (teachingTopic?.length < teachingTotal) {
            setPage(page + 1);
        }
    };

    const handleLoadMoreRestriction = () => {
        if (contentMaturity?.length < restrictionTotal) {
            setPageRestriction(pageRestriction + 1);
        }
    };

    return (
        <EditProfileScreen
            profileInfo={profileInfo}
            onProfileUpdate={handleProfileUpdate}
            teachingTopic={teachingTopic}
            contentMaturity={contentMaturity}
            eduction={eduction}
            handleLoadMore={handleLoadMore}
            handleLoadMoreRestriction={handleLoadMoreRestriction}
        />
    );
};

export default EditProfile; 