import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import WatchHistoryScreen from '../../Entities/WatchHistoryScreen'
import { useNavigation } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';

const WatchHistory = () => {
  const navigation = useNavigation();
  const [watchHistoryData, setWatchHistoryData] = useState('')
  const [loading, setLoading] = useState(false);
  const handleNavigateGoBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    handleWatchHistory();
  }, [])

  const handleNavigateVideo = (item) => {
    navigation.navigate('Watch', { data: item });
  };

  const handleWatchHistory = async () => {
    setLoading(true);
    try {
      const result = await AuthService.WatchHistory();

      if (result?.message === "No videos found in history.") {
        setLoading(false);
        // AlertHelper.show('warning', 'Gimmel', 'No data available');
        return;
      }

      if (result?.success) {
        setLoading(false);
        setWatchHistoryData(result?.data);
      } else {
        setLoading(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <WatchHistoryScreen loading={loading} handleNavigateGoBack={handleNavigateGoBack} watchHistoryData={watchHistoryData} handleNavigateVideo={handleNavigateVideo} />
  )
}

export default WatchHistory