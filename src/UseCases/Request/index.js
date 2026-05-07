import React, { useCallback, useEffect, useState } from 'react';
import RequestScreen from '../../Entities/RequestScreen';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
const Request = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false)
  const { data } = route.params || {};
  const [requestList, setRequestList] = useState('')



  useEffect(() => {
    handleRequestList();
  }, [])


  useFocusEffect(
    React.useCallback(() => {
      handleRequestList();

    }, [])
  );


  const handleNavigateCreateRequest = () => {
    navigation.navigate('CreateRequest');
  };

  const handleNavigateRequestOverView = (item) => {
    if (item?.isNotified === true) {

      navigation.navigate('RequestAnswer', { data: item });
    } else {
      navigation.navigate('RequestMaterial', { data: item });
    }
  };


  const handleRequestList = async () => {
    setLoading(true);
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.RequestList();
      if (result?.success) {
        setLoading(false);
        LoaderHelper.loaderStatus(false);
        setRequestList(result?.data?.data)
      } else {
        setLoading(false);
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      setLoading(false);
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };


  return (
    <RequestScreen loading={loading} handleNavigateCreateRequest={handleNavigateCreateRequest} handleNavigateRequestOverView={handleNavigateRequestOverView} requestList={requestList} />
  )
}

export default Request;