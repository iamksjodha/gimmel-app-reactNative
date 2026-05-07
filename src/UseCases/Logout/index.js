import { View, Text } from 'react-native'
import React, { useContext } from 'react'
import LogoutScreen from '../../Entities/LogoutScreen'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SearchListContext } from '../../Context/SearchListContext';
const Logout = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { data } = route.params || {};
  const [searchListState, updateSearchListState] = useContext(SearchListContext)

  const handlelogout = () => {
    AsyncStorage.removeItem('token');
    AsyncStorage.removeItem('interest');
    AsyncStorage.removeItem('interest');
    updateSearchListState([]);

  }

  console.log(data, "data for logout")
  const handleNavigateProfile = () => {
    navigation.navigate('TabNavigation');
  };


  return (
    <LogoutScreen handlelogout={handlelogout} handleNavigateProfile={handleNavigateProfile} data={data} />
  )
}

export default Logout