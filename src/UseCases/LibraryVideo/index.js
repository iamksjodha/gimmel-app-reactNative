import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import LibraryVideoScreen from '../../Entities/LibraryVideoScreen'
import { useNavigation } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
const LibraryVideo = () => {
    const navigation = useNavigation();
    const [libraryVideo,setLibraryVideo]=useState('')
    const [loading,setLoading] = useState(false)
    const handleNavigateGoBack = () => {
        navigation.goBack();
    };

    useEffect(()=>{
        handleWatchHistory();
    },[])

    const handleNavigateVideo = (item) => {
        navigation.navigate('Watch', { data: item });
      };

    const handleWatchHistory = async () => {
      setLoading(true);
        try {
            const result = await AuthService.LibraryVideo();
    
            if (result?.message === "No videos found in history.") {
              setLoading(false);
                AlertHelper.show('warning', 'Gimmel', 'No data available');
                return; 
            }
    
            if (result?.success) {
              setLoading(false);
                setLibraryVideo(result?.data);
            } else {
              setLoading(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
          setLoading(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };
  return (
    <LibraryVideoScreen loading={loading} handleNavigateGoBack={handleNavigateGoBack} libraryVideo={libraryVideo} handleNavigateVideo={handleNavigateVideo}/>
  )
}

export default LibraryVideo