import { View, Text } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react';
import CategoriesScreen from '../../Entities/CategoriesScreen'
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
const Categories = () => {
  const navigation = useNavigation();
  const [value1, setValue1] = useState(null);
  const [value2, setValue2] = useState(null);
  const [value3, setValue3] = useState(null);
  const [value4, setValue4] = useState(null);
  const [value5, setValue5] = useState(null);
  const [getCategoryData, setGetCategoryData] = useState("")
  const [categoryVideo, setgetCategoryVideo] = useState("")
  const [loading, setLoading] = useState(false)

  // Utility function to remove item by _id from getCategoryData array
  const removeFromGetCategoryData = (idToRemove) => {
    setGetCategoryData(prevCategoryData => {
      if (!prevCategoryData || !Array.isArray(prevCategoryData)) return prevCategoryData;
      return prevCategoryData.filter(item => item._id !== idToRemove);
    });
  };

  useFocusEffect(
    useCallback(() => {
      handleGetCategoryVideo()
    }, [])
  )

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  const handleNavigateWatchScreen = (item) => {
    navigation.navigate("Watch", { data: item });
  };

  const handleGetCategories = async (value1) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.GetCategorie(value1);
      if (result?.success) {
        if (result?.data?.posts?.length === 0) {
          LoaderHelper.loaderStatus(false);
          // AlertHelper.show('warning', 'Gimmel', 'No data available');
        } else {
          setGetCategoryData(result.data.posts);
          LoaderHelper.loaderStatus(false);
          navigation.navigate('TabNavigation', {
            screen: 'Search',
            params: {
              screen: 'Search',
              params: { data: result.data.posts, flg: "category", value: value1 }
            }
          });
        }
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message || 'An error occurred');
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleGetCategoryVideo = async () => {
    setLoading(true)
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.CategoryVideoList();
      if (result?.success) {
        setLoading(false)
        LoaderHelper.loaderStatus(false);
        setgetCategoryVideo(result?.data)
        // AlertHelper.show('success', 'Gimmel', result?.message);
      } else {
        setLoading(false)
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      setLoading(false)
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  return (
    <CategoriesScreen loading={loading} handleNavigateBack={handleNavigateBack} value1={value1} value2={value2} value3={value3} value4={value4} value5={value5} setValue1={setValue1} setValue2={setValue2} setValue3={setValue3} setValue4={setValue4} setValue5={setValue5} handleGetCategories={handleGetCategories} categoryVideo={categoryVideo} handleNavigateWatchScreen={handleNavigateWatchScreen} removeFromGetCategoryData={removeFromGetCategoryData} />
  )
}

export default Categories