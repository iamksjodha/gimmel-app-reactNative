import { View, Text } from 'react-native'
import React from 'react'
import CreateRequestScreen from '../../Entities/CreateRequestScreen'
import { useNavigation, useRoute } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
const CreateRequest = () => {
    const navigation = useNavigation();
  const route = useRoute();
  const { data } = route.params || {};

    const handleNavigateBack = () => {
        navigation.goBack();
      };

      const handleNavigateSucces = () => {
        navigation.navigate('RequestSuccesScreen');
      }

      const handleNavigateSearchResult = (yourRequest,discription,avoided,details) => {
        navigation.navigate('RequestAccept',{yourRequest:yourRequest,discription:discription,avoided:avoided,details:details});
      };

      const handleCreateRequest = async (yourRequest,discription,avoided,details) => {
        LoaderHelper.loaderStatus(true);
        try {
          const result = await AuthService.CreateRequest(yourRequest,discription,avoided,details);
          if (result?.success) {
            LoaderHelper.loaderStatus(false);
            AlertHelper.show('success', 'Gimmel', result?.message);
            handleRequestList();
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
    <CreateRequestScreen handleNavigateBack={handleNavigateBack} data={data} handleNavigateSucces={handleNavigateSucces} handleCreateRequest={handleCreateRequest} handleNavigateSearchResult={handleNavigateSearchResult}/>
  )
}

export default CreateRequest