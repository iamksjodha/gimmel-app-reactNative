import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import LearningOnboardingScreen from '../../Entities/LearningOnboardingScreen'
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { useNavigation, useRoute } from '@react-navigation/native';
const LearningOnboarding = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const {option} = route?.params;
    const [interest,serInterest]=useState('')
    const [educationalObjective ,setEducationalObjective]=useState("")
    const [pageObj,setPageObj] = useState(1);
    const [page,setPage] = useState(1);
    const [total,setTotal] = useState();
    const [totalObj,setTotalObj] = useState();
    

    useEffect(() =>{
        handlePersonalInterst(page);
    },[page])

    useEffect(() =>{
        handleEducationalObjectives(pageObj);
    },[pageObj])

    const handlePersonalInterst = async (page) => {
        if(total === interest.length){
            return
        }
        try {
            const result = await AuthService.Interest(page);

            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                setTotal(result?.data?.total)
                if(result?.data?.total>interest.length){
                    setPage(page+1)
                }
                if (page === 1) {
                    serInterest(result?.data?.teachTopic||[])
                    // setContentMaturity(result?.data?.contMaturity || []);
                } else {
                    // serInterest(result?.data?.teachTopic)
                    serInterest(prev => [...prev, ...(result?.data?.teachTopic || [])]);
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
    

        const handleEducationalObjectives = async (pageObj) => {
            // LoaderHelper.loaderStatus(true);
            if(totalObj === educationalObjective.length){
                return
            }
            try {
                const result = await AuthService.objective(pageObj);
                if (result?.success) {
                   
                    LoaderHelper.loaderStatus(false);
                    if(result?.data?.total>educationalObjective.length){
                        setPage(pageObj+1)
                    }
                    setTotalObj(result?.data?.total)
                    if (pageObj === 1) {
                        setEducationalObjective(result?.data?.education||[])
                        // setContentMaturity(result?.data?.contMaturity || []);
                    } else {
                        // serInterest(result?.data?.teachTopic)
                        setEducationalObjective(prev => [...prev, ...(result?.data?.education || [])]);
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

    const handleOnboarding = async (selectedTopic,selectedObjective) => {
       
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.LearningOnBoarding(selectedTopic,selectedObjective,option);
           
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
 
    
  return (
   <LearningOnboardingScreen   interest={interest} educationalObjective={educationalObjective} handleOnboarding={handleOnboarding}/>
  )
}

export default LearningOnboarding