import { View, Text } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import SaveVideosScreen from '../../Entities/SaveVideoScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { SearchListContext } from '../../Context/SearchListContext';
const SaveVideo = ({ route }) => {
  const { data, postId, from, searchFilters, flg, categoryValue } = route?.params || { data: 'My Library' };
  const [getSaveVideo, setGetSaveVideo] = useState('');
  const [getFolder, setGetFolder] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [searchListState, updateSearchListState] = useContext(SearchListContext)
  const [rename, setRename] = useState('');
  const [value, setValue] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState();
  const [noLoad, setNoLoad] = useState(false)
  const id = data?._id;
  const [loading, setLoading] = useState(false)
  const navigation = useNavigation();
  const handleNavigateGoBack = () => {
    navigation.goBack();
  };
  console.log(from, searchFilters, postId, data, flg, "searching")

  const handleNavigateWatchHstory = () => {
    navigation.navigate('WatchHistory');
  };

  const handleNavigateSubFolderSaveVideo = (item) => {

    navigation.navigate('SubFolderSaveVideo', { data: item, id: id, from: from });
  };

  const handleNavigateVideoScreen = (item) => {
    navigation.navigate("Watch", { data: item });
  };


  useEffect(() => {
    handleSaveVideo();
  }, [value]);

  useEffect(() => {
    handleGetFolder(id, value, page);
  }, [value, page])


  const callFolderPagination = () => {
    if (page === 1) {
      handleGetFolder(id, value, page)
    } else {
      setPage(1);
    }
  }

  const handleSaveVideo = async () => {
    setLoading(true);
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.GetSaveVideo(id, value);
      if (result?.success) {
        setLoading(false);
        LoaderHelper.loaderStatus(false);
        setGetSaveVideo(result?.data?.videos);
      } else {
        setLoading(false);
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message || result);
      }
    } catch (error) {
      setLoading(false);
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };
  const handleSaveinFolderVideo = async () => {

    if (!selectedFolderId) {
      AlertHelper.show('warning', 'Gimmel', "Please select folder");
      return;
    }
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SaveVideo(id, postId);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        setSelectedFolderId(null)
        navigation.navigate('Watch', { postId: postId });
        AlertHelper.show('success', 'Gimmel', result?.data);
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleGetFolder = async () => {
    if (page === 1) {
      setTotal();
      setNoLoad(false)
    }
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.GetSubFolder(id, value, page);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        setTotal(result?.data?.total)
        console.log("result", result?.data)
        if (result?.data?.total === 0) {
          setGetFolder(result?.data?.data);

        } else {
          if (page > 1) {
            const newarray = getFolder.concat(result?.data?.data);
            setGetFolder(newarray);
          } else {
            setGetFolder(result?.data?.data);
          }
        }
        // setGetFolder(result?.data?.data);
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleCreateFolder = async (addnewFolder) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.createSubFolder(id, addnewFolder);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.data);
        handleGetFolder();
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleDeleteFolder = async (subId) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.DeleteSubFolder(id, subId);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.message);
        handleGetFolder();
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleRenameFolder = async (rename, SubId) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.RenameSubFolder(id, rename, SubId);

      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.message);
        handleGetFolder();
        setRename();
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);

      AlertHelper.show('danger', 'Gimmel', error);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };
  const handleSearchCont = async (
    searchValue,
    isOn,
    sliderValue,
    selectedValue,
    chips,
    engagementRate,
    datePublished,
    primaryAudience,
    selectedAgeRequirement,
    msg
  ) => {


    // setsearchFilters(searchFilter); 
    // setHistoryList([]);
    // LoaderHelper.loaderStatus(true);
    // setNoData(false);
    try {
      const result = await AuthService.SearchResult(
        searchValue,
        isOn,
        sliderValue,
        selectedValue,
        chips,
        engagementRate,
        datePublished,
        primaryAudience,
        selectedAgeRequirement,
        // selectedItem
      );
      LoaderHelper.loaderStatus(false);
      if (result?.success) {
        AlertHelper.show('success', 'Gimmel', msg);
        updateSearchListState(result?.data);
        if (from === "Search") {
          navigation.navigate('TabNavigation', {
            screen: 'Search',
            params: {
              screen: 'Search',
              params: { id: data?._id || data, refresh: true }
            }
          });
        } else {
          navigation.navigate(from, { id: data?._id || data, refresh: true });
        }

      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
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
          // setGetCategoryData(result.data.posts);
          LoaderHelper.loaderStatus(false);
          navigation.navigate('TabNavigation', {
            screen: 'Search',
            params: {
              screen: 'Search',
              params: { data: result.data.posts, flg: "category", value: value1 }
            }
          });
          // navigation.navigate('SearchHistory', { data: result.data.posts, flg: "category", value: value1 });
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


  const handleSaveSubFolderVideo = async (selectedFolderId) => {
    if (!selectedFolderId) {
      AlertHelper.show('warning', 'Gimmel', "Please select folder");
      return;
    }
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SaveSubFolderVideo(selectedFolderId, id, postId);
      console.log(result, "resul subfolder")
      if (result?.success) {

        if (from === "Search") {
          if (flg === "category") {
            AlertHelper.show('success', 'Gimmel', result?.data);
            handleGetCategories(categoryValue);
          } else {
            AlertHelper.show('success', 'Gimmel', result?.data);
            handleSearchCont(searchFilters?.searchValue,
              searchFilters?.isOn,
              searchFilters?.sliderValue,
              searchFilters?.selectedValue,
              searchFilters?.chips,
              searchFilters?.engagementRate,
              searchFilters?.datePublished,
              searchFilters?.primaryAudience,
              searchFilters?.selectedAgeRequirement, result?.data)
          }
        } else {
          LoaderHelper.loaderStatus(false);
          AlertHelper.show('success', 'Gimmel', result?.data);
          if (from === "Search") {
            navigation.navigate('TabNavigation', {
              screen: 'Search',
              params: { id: from === "Watch" ? postId : data?._id || data, refresh: true }
            });
          } else {
            navigation.navigate(from, { id: from === "Watch" ? postId : data?._id || data, refresh: true });
          }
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

  const handleLoadMore = () => {

    if (getFolder?.length < total && !noLoad) {
      setPage(page + 1);
    } else {
      return;
    }
  };
  return (
    <SaveVideosScreen loading={loading} item={data} handleLoadMore={handleLoadMore} handleNavigateGoBack={handleNavigateGoBack} handleNavigateWatchHstory={handleNavigateWatchHstory} getSaveVideo={getSaveVideo} getFolder={getFolder} handleCreateFolder={handleCreateFolder} handleDeleteFolder={handleDeleteFolder} setRename={setRename} rename={rename} handleRenameFolder={handleRenameFolder} handleNavigateSubFolderSaveVideo={handleNavigateSubFolderSaveVideo} setSelectedFolderId={setSelectedFolderId} selectedFolderId={selectedFolderId} handleSaveSubFolderVideo={handleSaveSubFolderVideo} handleNavigateVideoScreen={handleNavigateVideoScreen} postId={postId} setValue={setValue} value={value} />
  );
};

export default SaveVideo;
