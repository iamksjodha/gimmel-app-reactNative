import React, { useCallback, useContext, useEffect, useState } from 'react';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import SaveLibraryScreen from '../../Entities/SaveLibraryScreen';
import { SearchListContext } from '../../Context/SearchListContext';

const SaveLibrary = ({ }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const { data, from, searchFilters, flg, categoryValue } = route.params || {};
  const [searchListState, updateSearchListState] = useContext(SearchListContext)
  const [getFolder, setGetFolder] = useState("")
  const [rename, setRename] = useState("")
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [value, setValue] = useState(null);
  const [loading, setLoading] = useState(false)
  const [getSaveVideo, setGetSaveVideo] = useState([])
  const [total, setTotal] = useState();
  const [page, setPage] = useState(1);
  const [noLoad, setNoLoad] = useState(false);
  const postId = data?._id || data;

  const handleNavigateSaveVideo = (item) => {
    navigation.navigate('SaveVideo', { data: item, postId: postId, from, searchFilters, flg: flg, categoryValue: categoryValue })
  };

  const handleNavigateBack = (item) => {
    navigation.goBack();
  };
  useEffect(() => {
    handleGetFolder(value, page);
  }, [value, page])
  useFocusEffect(
    useCallback(() => {
      setPage(1)
      const timeout = setTimeout(() => {
        setPage(1)
      }, 500); // Delay execution by 2 seconds

      return () => clearTimeout(timeout); // Cleanup on unmount
    }, [value]) // Depend on `value` if it changes
  );

  const handleGetFolder = async (value, page) => {
    if (page === 1) {
      setTotal();
      setNoLoad(false)
    }
    setLoading(true)
    LoaderHelper.loaderStatus(true);

    try {
      const result = await AuthService.GetFolder(value, page);
      if (result?.success) {

        setLoading(false)
        LoaderHelper.loaderStatus(false);
        setTotal(result?.data?.total)
        console.log("result in save library", result?.data)
        if (result?.data?.total === 0) {
          setGetFolder(result?.data?.folders?.data);
          setGetSaveVideo(result?.data?.libraryVideos)
        } else {
          if (page > 1) {
            const newarray = getFolder.concat(result?.data?.folders?.data);
            setGetFolder(newarray);
            setGetSaveVideo(result?.data?.libraryVideos)
          } else {
            setGetFolder(result?.data?.folders?.data);
            setGetSaveVideo(result?.data?.libraryVideos)
          }
        }
        // setGetFolder(result?.data?.data);
      } else {
        setLoading(false)
        LoaderHelper.loaderStatus(false);
      }
    } catch (error) {
      setLoading(false)
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };


  const handleCreateFolder = async (addnewFolder) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.createFolder(addnewFolder);

      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        handleGetFolder();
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

  const handleDeleteFolder = async (id) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.deleteFolder(id);

      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        handleGetFolder();
        AlertHelper.show('success', 'Gimmel', result?.message);
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleRename = async (rename, id) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.renames(rename, id);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        handleGetFolder();
        setRename("");
        AlertHelper.show('success', 'Gimmel', result?.message);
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
          console.log("navigate checking")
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
          console.log('navigate checking')
          navigation.navigate('TabNavigation', {
            screen: 'Search',
            params: {
              screen: 'Search',
              params: { id: data?._id || data, refresh: true, searchValue: searchValue, isOn: isOn, sliderValue: sliderValue, selectedValue: selectedValue, chips: chips, engagementRate: engagementRate, datePublished: datePublished, primaryAudience: primaryAudience, selectedAgeRequirement: selectedAgeRequirement }
            }
          });
        } else {
          console.log("else checking")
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
  console.log(from, "from")

  const handleSaveVideo = async () => {

    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SaveVideo(selectedFolderId, postId);
      console.log(result, "resul")
      if (result?.success) {
        setSelectedFolderId(null)
        if (from === "Search") {
          if (flg === "category") {
            console.log('test')
            handleGetCategories(categoryValue);
          } else {
            console.log("from search screen")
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
          AlertHelper.show('success', 'Gimmel', result?.data);
        } else {
          LoaderHelper.loaderStatus(false);
          AlertHelper.show('success', 'Gimmel', result?.data);
          if (from === "Search") {
            navigation.navigate('TabNavigation', {
              screen: 'Search',
              params: { id: data?._id || data, refresh: true }
            });
          } else {
            navigation.navigate(from, { id: data?._id || data, refresh: true });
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

  return <SaveLibraryScreen loading={loading} handleLoadMore={handleLoadMore} getSaveVideo={getSaveVideo} handleNavigateBack={handleNavigateBack} handleNavigateSaveVideo={handleNavigateSaveVideo} handleCreateFolder={handleCreateFolder} handleDeleteFolder={handleDeleteFolder} getFolder={getFolder} handleRename={handleRename} setRename={setRename} rename={rename} setSelectedFolderId={setSelectedFolderId} selectedFolderId={selectedFolderId} handleSaveVideo={handleSaveVideo} postId={postId} setValue={setValue} value={value} />;
};

export default SaveLibrary;
