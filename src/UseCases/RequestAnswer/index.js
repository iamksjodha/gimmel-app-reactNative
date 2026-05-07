import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import RequestAnswerScreen from '../../Entities/RequestAnswerScreen'
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { useNavigation, useRoute } from '@react-navigation/native';
const RequestAnswer = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { data } = route.params || {};
  const [getVideo, setGetVideo] = useState("")
  const [getRequestVideo, setGetRequestVideo] = useState('')

  const id = data?._id

  const handleNavigateVideo = (item) => {
    navigation.navigate('Watch', { data: item });
  };


  useEffect(() => {
    handleGetRequestVideo();
    // handleSaveVideos();
  }, [])

  const handleNavigateGOBack = () => {
    navigation.goBack();
  };



  const handleGetRequestVideo = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.getVideoRequest(id);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        setGetVideo(result?.data)
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };


  const handleSaveVideos = async (selectedItems) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.RequestSaveVideo(selectedItems, id);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.message);
        navigation.navigate('TabNavigation', {
          screen: 'Home',
        });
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
    <RequestAnswerScreen getVideo={getVideo} handleNavigateGOBack={handleNavigateGOBack} data={data} handleSaveVideos={handleSaveVideos} handleNavigateVideo={handleNavigateVideo} />
  )
}

export default RequestAnswer;