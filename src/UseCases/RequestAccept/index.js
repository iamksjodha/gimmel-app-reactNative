import { View, Text } from 'react-native';
import React, { useState } from 'react';
import RequestAcceptScreen from '../../Entities/RequestAcceptScreen';
import { useNavigation, useRoute } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
const RequestAccept = () => {
  const navigation = useNavigation();
  const [requestListData, setRequestListData] = useState('');
  const route = useRoute();
  const { yourRequest, discription, avoided, details } = route.params || {};

  const handleNavigateBack = () => {
    navigation.goBack();
  };


  const handleCreateRequest = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.CreateRequest(yourRequest, discription, avoided, details);
      if (result?.success) {
        handleRequestList();
        LoaderHelper.loaderStatus(false);
        navigation.navigate('RequestSucces', { data: requestListData });
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleRequestList = async () => {
    try {
      const result = await AuthService.RequestList();
      if (result?.success) {
        setRequestListData(result?.data?.data);
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      console.log('Error occurred:', 'Gimmel', error);
    }
  };


  return (
    <RequestAcceptScreen handleCreateRequest={handleCreateRequest} handleNavigateBack={handleNavigateBack} yourRequest={yourRequest} discription={discription} avoided={avoided} details={details} />
  );
};

export default RequestAccept;
