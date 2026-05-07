import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import SubFolderSaveVideoScreen from '../../Entities/SubfolderSaveVIdeoScreen'
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';


const SubFolderSaveVideo = ({ route }) => {
    const { data, id, from } = route?.params;
    const navigation = useNavigation();
    const [getSaveVideo, setGetSaveVideo] = useState("")
    const [loading, setLoading] = useState(false)
    const subfolderId = data?._id;
    const folderId = id;
    const handleNavigateGoBack = () => {
        navigation.goBack();
    };
    const handleNavigateVideo = (item) => {
        navigation.navigate('Watch', { data: item });
    };

    useEffect(() => {
        handleGetSubfolderVideo();
    }, [])

    const handleGetSubfolderVideo = async () => {
        setLoading(true)
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.getSubfolderSaveVideo(folderId, subfolderId);

            if (result?.success) {
                setLoading(false)
                LoaderHelper.loaderStatus(false);
                setGetSaveVideo(result?.data?.videos);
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
        <SubFolderSaveVideoScreen loading={loading} from={from} data={data} handleNavigateGoBack={handleNavigateGoBack} getSaveVideo={getSaveVideo} handleNavigateVideo={handleNavigateVideo} />
    )
}

export default SubFolderSaveVideo;