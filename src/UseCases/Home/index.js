import React, { useContext, useEffect, useState, useRef } from 'react';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { Alert } from 'react-native';

import HomeScreen from '../../Entities/HomeScreen';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileInfoContext } from '../../Context/ProfileContext';
import TourTrigger from '../../CustomComponent/AppTour/TourTrigger';
import { useAppTour } from '../../Context/AppTourContext';
import TourDebug from '../../CustomComponent/AppTour/TourDebug';

import * as Clarity from '@microsoft/react-native-clarity';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { SearchListContext } from '../../Context/SearchListContext';
import { trackLogout } from '../../utils/mixpanelHelper';
const Home = ({ onTabBarAnimChange }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const { from } = route.params || {};
  const [getPost, setGetPost] = useState([]);
  const [substance, setSubstance] = useState([]);
  const [mentalHealth, setMentalHealth] = useState([]);
  const [neuroScience, setNeuroScience] = useState([]);
  const [socialIssues, setSocialIssues] = useState([]);
  const [behaviouralConcepts, setBehaviouralConcepts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingCategory, setLoadingCategory] = useState(false);
  const [sliderData, setSliderData] = useState([]);
  const [noResult, setNoResult] = useState(false);
  const [searchList, setSearchList] = useState('');
  const [noData, setNodata] = useState(false);
  const [noLoad, setNoLoad] = useState(false);
  const [hasReachedEnd, setHasReachedEnd] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const apiCallInProgress = useRef(false);
  const [total, setTotal] = useState();
  const [skeltonShow, setSkeltonShow] = useState(false); // Start with false, will be set to true when content should load
  const [data, setData] = useState('');
  const [topicPost, setTopicPost] = useState("")
  const [getCategoryData, setGetCategoryData] = useState([])
  const [value1, setValue1] = useState(null);
  const [value2, setValue2] = useState(null);
  const [value3, setValue3] = useState(null);
  const [noSuggetion, setNoSuggetion] = useState("")
  const [interest, setInterest] = useState(null);
  const [pullToRefresh, setPullToRefresh] = useState(false);
  const [firstLoad, setFirstLoad] = useState(true);
  const [categoryVideo, setCategoryVideo] = useState([]);

  const [searchListState, updateSearchListState] = useContext(SearchListContext)
  const [ProfileInfoState, updateProfileInfoState] = useContext(ProfileInfoContext);
  let tourContext = null;
  try {
    tourContext = useAppTour();
  } catch (error) {
    // Provide fallback values if context is not available
    tourContext = {
      startTour: () => { },
      hasCompletedTour: false,
      isLoading: false,
      stopTour: () => { }
    };
  }

  const { startTour, hasCompletedTour, isLoading, stopTour } = tourContext;
  const [tourChecked, setTourChecked] = useState(false);

  // Utility function to remove item by _id from getPost array
  const removeFromGetPost = (idToRemove) => {
    setGetPost(prevPosts => {
      if (!Array.isArray(prevPosts)) return prevPosts;
      return prevPosts.filter(item => item._id !== idToRemove);
    });
  };

  // Utility function to remove item by _id from getCategoryData array
  const removeFromGetCategoryData = (idToRemove) => {
    setCategoryVideo(prevCategoryData => {
      if (!prevCategoryData || !Array.isArray(prevCategoryData)) return prevCategoryData;

      return prevCategoryData.map(category => ({
        ...category,
        posts: category.posts.filter(post => post._id !== idToRemove)
      }));
    });
  };

  // Utility function to remove item by _id from both arrays
  const removeFromBothArrays = (idToRemove) => {
    removeFromGetPost(idToRemove);
    removeFromGetCategoryData(idToRemove);
  };

  // Temporary function to reset tour state for testing
  const resetTourForTesting = async () => {
    try {
      await AsyncStorage.removeItem('app_tour_completed');
      await AsyncStorage.removeItem('has_visited_home');
    } catch (error) {
      // Error handling
    }
  };

  // Test variable to force tour start - set to false to disable forced tour
  const FORCE_TOUR_START = false; // Disabled to prevent continuous switching

  useEffect(() => {
    // First check for tour, then call other functions
    checkTourAndInitialize();

    // No automatic cleanup - tour should only be closed by user action
    return () => {
      // Component cleanup
    };
  }, [stopTour, isLoading, hasCompletedTour]);

  // Monitor when getPost becomes empty
  useEffect(() => {
    if (getPost && getPost.length === 0) {
      // getPost became empty
    }
  }, [getPost]);

  const checkTourAndInitialize = async () => {
    try {
      // Prevent multiple tour checks
      if (tourChecked) {
        return;
      }

      // Wait for tour context to load
      if (isLoading) {
        return;
      }

      // Mark that we've checked the tour
      setTourChecked(true);

      // Check if user has completed the tour
      const tourCompleted = await AsyncStorage.getItem('app_tour_completed');
      // Check if user has visited home before
      const hasVisitedHome = await AsyncStorage.getItem('has_visited_home');

      // Debug: Log all AsyncStorage values
      const allKeys = await AsyncStorage.getAllKeys();
      const allValues = await AsyncStorage.multiGet(allKeys);

      // Only start tour if:
      // 1. Tour not completed in AsyncStorage AND 
      // 2. User hasn't visited home before AND 
      // 3. Tour not completed in context AND
      // 4. Tour is not already visible

      // TEMPORARY: Force tour for testing
      const shouldForceTour = true; // Set to true to force tour start

      if ((!tourCompleted && !hasVisitedHome && !hasCompletedTour) || shouldForceTour) {
        // CustomLoaderScreen will handle navigation to AppTour
        // Just load content normally here
        setSkeltonShow(true);
        handleUserInfo();
        handleGetPost(1);
        handleGetCategoryVideo();
        handleSliderData();
        // handleGetCategories(value1, value2, value3);
        return;
      } else {
        // Skipping tour - already completed, visited, or tour already visible
      }

      // Only load content if tour is not starting
      setSkeltonShow(true); // Show skeleton when content starts loading
      handleUserInfo();
      handleGetCategoryVideo();
      handleSliderData();
      getInterestFromStorage();
      if (from === 'video saved') {
        setPage(1);
      }
    } catch (error) {
      // Still call other functions even if tour check fails
      setSkeltonShow(true); // Show skeleton when content starts loading
      handleUserInfo();
      handleGetCategoryVideo();
      handleSliderData();
      getInterestFromStorage();
      if (from === 'video saved') {
        setPage(1);
      }
    }
  };

  useEffect(() => {
    handleSubstance();
    handleMentalHealth();
    handleNeuroscience();
    handleSocialIssue();
    handleBehaviouralConcepts();
  }, [])

  useEffect(() => {
    Clarity.setOnSessionStartedCallback(sessionId => {
      // Clarity session started
    });

    const delay = !firstLoad ? 0 : 1000; // Delay only if it's the first load

    const timer = setTimeout(() => {
      if (!noLoad) {

        setFirstLoad(false)
        handleGetPost(page);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [page, pullToRefresh]);

  // Tour check is now handled in checkTourAndInitialize function

  useFocusEffect(
    React.useCallback(() => {

      handleGetCategoryVideo()
      handleTopicPost();
      handleUserInfo()
      if (page === 1) {
        handleGetPost(1);
      }
      setPage(1)

    }, [])
  );

  const logout = () => {
    trackLogout()
    const clearAndRedirect = () => {
      AsyncStorage.clear()
        .then(() => {
          updateSearchListState([]);
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        })
        .catch((err) => console.error("AsyncStorage clear error:", err));
    };

    clearAndRedirect()
    // if (register === "0") {
    //   clearAndRedirect();
    // } else {
    //   GoogleSignin.signOut()
    //     .then(clearAndRedirect)
    //     .catch((err) => {
    //       console.error("Google Signout error:", err);
    //       clearAndRedirect(); // still clear data if signout fails
    //     });
    // }

  }

  const handleUserInfo = async () => {
    // LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.userInfo();
      console.log(result, "result")
      if (result?.success) {
        console.log(result?.data, "result?.data--")

        updateProfileInfoState([result?.data]);
        LoaderHelper.loaderStatus(false);
      } else {
        if (result === 'Your account has been deleted. Please contact support.') {
          Alert.alert(
            'Account Deleted',
            'Your account has been deleted. Please contact support.',
            [
              {
                text: 'Okay',
                onPress: () => logout()
              }
            ],
            { cancelable: false }
          );
        }
        LoaderHelper.loaderStatus(false);
        // AlertHelper.show('danger', 'Gimmel', result);
      }
    } catch (error) {

      LoaderHelper.loaderStatus(false);
    }
  };

  const handleGetCategoryVideo = async () => {
    // LoaderHelper.loaderStatus(true);
    setLoadingCategory(true);
    try {
      const result = await AuthService.CategoryVideoList();
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        setLoadingCategory(false);
        setCategoryVideo(result?.data);
        // AlertHelper.show('success', 'Gimmel', result?.message);
      } else {
        LoaderHelper.loaderStatus(false);
        setLoadingCategory(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      setLoadingCategory(false);
    }
  };
  const handleNavigateSearch = () => {
    navigation.navigate('TabNavigation', {
      screen: 'Search',
      // params: { data: [] },
    });
  };

  //   const handleNavigateTabNavigation = () => {
  //     navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'TabNavigation', state: { routes: [{ name: 'Home' }] } }],
  //     });
  //   };

  const handleNavigateSave = (data) => {
    navigation.navigate(
      'SaveLibrary', { data, from: 'Home' },
    );
  };

  const handleNavigateVideo = (item) => {
    navigation.navigate('Watch', { data: item });
  };

  const handleCateories = (item) => {
    navigation.navigate('Categories');
  };

  const handleGetPost = async (page) => {
    // Prevent multiple simultaneous API calls
    if (apiCallInProgress.current) {
      return;
    }

    // Don't make API call if we've reached the end or if noLoad is true
    if (hasReachedEnd || noLoad && page !== 1) {
      return;
    }

    // Check if we've already loaded all posts
    if (getPost && getPost.length >= total && total > 0) {
      setHasReachedEnd(true);
      setNoLoad(true);
      return;
    }

    apiCallInProgress.current = true;
    setIsLoadingMore(true);

    if (page === 1) {
      setTotal();
      setNoLoad(false);
      setHasReachedEnd(false);
    }

    setNodata(false);
    setSkeltonShow(true);
    setLoading(page === 1);

    try {
      const result = await AuthService.GetPost(page);
      if (result?.success) {
        setSkeltonShow(false);
        setTotal(result?.data?.totalPosts);

        if (result?.data?.totalPosts === 0) {
          console.log("Setting empty posts for totalPosts === 0");
          setGetPost(result?.data?.posts);
          setNodata(true);
          setHasReachedEnd(true);
        }
        else if (!result?.data?.posts || result?.data?.posts.length === 0) {
          console.log("API returned empty posts array, but keeping existing data for pagination");
          // Don't clear existing data for pagination, just mark as reached end
          if (page === 1) {
            setGetPost([]);
          }
          setNoLoad(true);
          setHasReachedEnd(true);
          setNodata(false);
        } else {
          if (page > 1) {
            // Use functional state update to ensure we have the latest state
            setGetPost(prevPosts => {
              const newarray = prevPosts.concat(result?.data?.posts);
              setData(newarray);

              // Check if we've loaded all posts
              if (newarray.length >= result?.data?.totalPosts) {
                setHasReachedEnd(true);
              }
              return newarray;
            });
          } else {
            setGetPost(result?.data?.posts);
            setData(result?.data?.posts);

            // Check if we've loaded all posts on first page
            if (result?.data?.posts.length >= result?.data?.totalPosts) {
              setHasReachedEnd(true);
            }
          }
        }
        setLoading(false);
        setIsLoadingMore(false);
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
        setSkeltonShow(false);
        setLoading(false);
        setIsLoadingMore(false);
      }
    } catch (error) {
      setSkeltonShow(false);
      setLoading(false);
      setIsLoadingMore(false);
    } finally {
      apiCallInProgress.current = false;
    }
  };

  const handleNotIntrested = async (id) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.NotIntrested(id);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);

        // Remove the item from both arrays instead of refetching
        removeFromGetPost(id);
        removeFromGetCategoryData(id);


        handleTopicPost();

        AlertHelper.show('success', 'Gimmel', result?.message);
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };

  const handleSubstance = async () => {

    try {
      const result = await AuthService.Substance();
      if (result?.success) {

        setSubstance(result?.data?.data);
      } else {

        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

    }
  };

  const handleMentalHealth = async () => {

    try {
      const result = await AuthService.MentalHealth();
      if (result?.success) {

        setMentalHealth(result?.data?.data);
      } else {

        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

    }
  };

  const handleNeuroscience = async () => {

    try {
      const result = await AuthService.Neuroscience();
      if (result?.success) {
        setNeuroScience(result?.data?.data);
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
    }
  };

  const handleSocialIssue = async () => {
    try {
      const result = await AuthService.SocialIssue();
      if (result?.success) {

        setSocialIssues(result?.data?.data);
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

      console.log('Error occurred:', 'Gimmel', error);
    }
  };
  const handleBehaviouralConcepts = async () => {
    try {
      // need to change endpoint after Api made.
      const result = await AuthService.behavioralConcetps();
      if (result?.success) {

        setBehaviouralConcepts(result?.data?.data);
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

    }
  };

  const handleInterestFilter = async (selectedSubstance, selectedHealth, selectedneuroscience, selectSocialIssue, interestsDescription, selectBehavirolConcenpt) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.InterestFilter(selectedSubstance, selectedHealth, selectedneuroscience, selectSocialIssue, interestsDescription, selectBehavirolConcenpt);

      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.message);

        const isInterestValue = result?.data?.isInterest === true ? '1' : '0';
        AsyncStorage.setItem('interest', isInterestValue);
        handleSaveIntrest();
        getInterestFromStorage();

        if (page === 1) {
          handleGetPost(1);
        } else {
          setPage(1)
        }

      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };

  const handleSave = async (id) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SavePost(id);
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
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

  const handleLoadMore = () => {
    // Don't load more if we've reached the end, already loading, or API call in progress
    if (hasReachedEnd || noLoad || loading || isLoadingMore || apiCallInProgress.current) {
      return;
    }

    if (getPost?.length < total && !noLoad) {
      setPage(page + 1);
    } else {
      setSkeltonShow(false);
      setHasReachedEnd(true);
      return;
    }
  };

  const handleSliderData = async () => {
    try {
      const result = await AuthService.HomeSlider();
      if (result?.success) {
        setSliderData(result?.data?.posts);
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
    }
  };
  const handleSearchCont = async (
    searchValue,
    value,
    isOn,
    sliderValue,
    selectedValue,
    chips,
    inputValue,
    engagementRate,
    datePublished,
    primaryAudience,
    selectedAgeRequirement,
  ) => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.SearchResult(
        searchValue,
        value,
        isOn,
        sliderValue,
        selectedValue,
        chips,
        inputValue,
        engagementRate,
        datePublished,
        primaryAudience,
        selectedAgeRequirement,
        value1,
        value2,
        value3,
        value
      );
      LoaderHelper.loaderStatus(false);

      if (result?.success) {
        if (result?.data?.length <= 0) {
          AlertHelper.show('gray', 'Gimmel', 'No data');
        } else {
          setSearchList(result?.data);
          navigation.navigate('TabNavigation', {
            screen: 'Search',
            params: { data: result?.data },
          });
        }
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };

  const handleNotInterestedTopic = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.Notintrested();
      if (result?.success) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.message);

        handleTopicPost()
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleSaveIntrest = async () => {

    try {
      const result = await AuthService.SaveInt();
      if (result?.success) {
        // AlertHelper.show('success', 'Gimmel', result?.message);
      } else {

        // AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

    }
  };

  const handleTopicPost = async () => {
    try {
      const result = await AuthService.TopicPost();
      if (result?.success) {
        setTopicPost(result)
      } else {
        setTopicPost()
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleMoreLike = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.MoreLike();
      if (result) {
        LoaderHelper.loaderStatus(false);
        setTopicPost(result)
        AlertHelper.show('success', 'Gimmel', result?.message);
        handleSliderData();
        handleTopicPost();
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };

  const handleGetCategories = async (value1) => {
    // LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.GetCategories(value1);
      console.log(result, 'result')
      if (result?.success) {
        if (result?.data?.posts?.length === 0) {
          LoaderHelper.loaderStatus(false);
          AlertHelper.show('warning', 'Gimmel', 'No data available');
          setValue1("")
          setValue2("")
          setValue3("")
        } else {
          setGetCategoryData(result.data.posts);
          LoaderHelper.loaderStatus(false);
          setValue1("")
          setValue2("")
          setValue3("")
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
        console.log(result?.message, 'result')
        AlertHelper.show('danger', 'Gimmel', result?.message || 'An error occurred');
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };

  const handleRemoveSuggation = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.removeSuggation();
      if (result) {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('success', 'Gimmel', result?.message);
        handleSliderData();
        handleTopicPost();
        setNoSuggetion(result)
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };



  const getInterestFromStorage = async () => {
    const value = await AsyncStorage.getItem('interest');

    setInterest(value);

  };

  return (
    <>
      <HomeScreen
        skeltonShow={skeltonShow}
        onTabBarAnimChange={onTabBarAnimChange}
        pullToRefresh={pullToRefresh}
        setPullToRefresh={setPullToRefresh}
        handleGetPost={handleGetPost}
        firstLoad={firstLoad}
        categoryVideo={categoryVideo}
        loadingCategory={loadingCategory}
        getPost={getPost} handleNotIntrested={handleNotIntrested} behaviouralConcepts={behaviouralConcepts} substance={substance} mentalHealth={mentalHealth} neuroScience={neuroScience} socialIssues={socialIssues} handleInterestFilter={handleInterestFilter} handleLoadMore={handleLoadMore} sliderData={sliderData} handleSearchCont={handleSearchCont} handleNavigateSearch={handleNavigateSearch} handleNavigateVideo={handleNavigateVideo} loading={loading} noData={noData} handleNavigateSave={handleNavigateSave} handleNotInterestedTopic={handleNotInterestedTopic}
        handleSaveIntrest={handleSaveIntrest} setPage={setPage} topicPost={topicPost} handleMoreLike={handleMoreLike} handleCateories={handleCateories} handleGetCategories={handleGetCategories} value1={value1} value2={value2} value3={value3} setValue1={setValue1} setValue2={setValue2} setValue3={setValue3} handleRemoveSuggation={handleRemoveSuggation} noSuggetion={noSuggetion} interest={interest}
        removeFromGetPost={removeFromGetPost}
        removeFromGetCategoryData={removeFromGetCategoryData}
        removeFromBothArrays={removeFromBothArrays}
      />
      {/* Debug component - remove in production */}
      {/* <TourDebug /> */}
    </>
  );
};

export default Home;
