import React, { useCallback, useEffect, useState } from 'react';

import MyLibraryScreen from '../../Entities/MyLibraryScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';

const MyLibrary = ({ }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const { data } = route.params || {};
  const [getFolder, setGetFolder] = useState("")
  const [rename, setRename] = useState("")
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [value, setValue] = useState(null);
  const [total, setTotal] = useState();
  const [page, setPage] = useState(1);
  const [getSaveVideo, setGetSaveVideo] = useState()
  const [noLoad, setNoLoad] = useState(false);
  const [laoding, setLoading] = useState(false)
  const postId = data?._id || data;
  const handleNavigateSaveVideo = (item) => {

    navigation.navigate('SaveVideo', { data: item, postId: postId, from: 'myLibrary' })
  };

  useEffect(() => {
    handleGetFolder(value, page);
  }, [value, page])

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      handleGetFolder(value, 1); // Always fetch fresh data on focus
      return () => { };
    }, [value])
  );


  const callFolderPagination = () => {
    if (page === 1) {
      handleGetFolder(value, page)
    } else {
      setPage(1);
    }
  }

  const handleGetFolder = async (value, page) => {
    if (page === 1) {
      setTotal();
      setNoLoad(false)
    }
    setLoading(true);
    LoaderHelper.loaderStatus(true);

    try {
      const result = await AuthService.GetFolder(value, page);
      if (result?.success) {

        setLoading(false);
        LoaderHelper.loaderStatus(false);
        console.log(result?.data, "result?.data")
        setTotal(result?.data?.total)
        if (result?.data?.total === 0) {
          setGetFolder(result?.data?.folders?.data);
          setGetSaveVideo(result?.data?.libraryVideos)
        } else {
          if (page > 1) {
            const newarray = getFolder.concat(result?.data?.folders?.data);
            const newarrayVideo = getFolder.concat(result?.data?.libraryVideos);
            setGetFolder(newarray);
            setGetSaveVideo(newarrayVideo)
          } else {
            setGetFolder(result?.data?.folders?.data);
            setGetSaveVideo(result?.data?.libraryVideos)
          }
        }
        // setGetFolder(result?.data?.data);
      } else {
        setLoading(false);
        LoaderHelper.loaderStatus(false);
      }
    } catch (error) {
      setLoading(false);
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleNavigateVideoScreen = (item) => {
    navigation.navigate("Watch", { data: item });
  };

  const handleCreateFolder = async (addnewFolder) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.createFolder(addnewFolder);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        callFolderPagination()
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
        callFolderPagination()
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
        callFolderPagination()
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

  const handleSaveVideo = async () => {

    if (!selectedFolderId) {
      AlertHelper.show('warning', 'Gimmel', "Please select folder");
      return;
    }
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SaveVideo(selectedFolderId, postId);
      console.log(result, "result of save video ---")
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        setSelectedFolderId(null)
        navigation.navigate('TabNavigation', {
          screen: 'Home',
          params: { from: "video saved" }
        });
        navigation.setParams({
          data: null,
        });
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

  const handleLoadMore = () => {

    if (getFolder?.length < total && !noLoad) {
      setPage(page + 1);
    } else {
      return;
    }
  };

  return <MyLibraryScreen loading={laoding} handleNavigateVideoScreen={handleNavigateVideoScreen} page={page} handleGetFolder={handleGetFolder} setPage={setPage} getSaveVideo={getSaveVideo} handleLoadMore={handleLoadMore} handleNavigateSaveVideo={handleNavigateSaveVideo} handleCreateFolder={handleCreateFolder} handleDeleteFolder={handleDeleteFolder} getFolder={getFolder} handleRename={handleRename} setRename={setRename} rename={rename} setSelectedFolderId={setSelectedFolderId} selectedFolderId={selectedFolderId} handleSaveVideo={handleSaveVideo} postId={postId} setValue={setValue} value={value} />;
};

export default MyLibrary;
