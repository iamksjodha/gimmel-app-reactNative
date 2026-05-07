import React, { useCallback, useContext, useEffect, useState } from 'react'
import SearchHistoryScreen from '../../Entities/SearchHistoryScreen'
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { SearchListContext } from '../../Context/SearchListContext';
import BottomSheetScreen from '../../CustomComponent/BottomSheetContainer';
import useHideOnScroll from '../../hooks/useHideOnScroll';

const SearchHistory = ({ }) => {

  const navigation = useNavigation();
  const route = useRoute();
  const { data, flg, refresh, value, searchValue, isOn, sliderValue, selectedValue, chips, engagementRate, datePublished, primaryAudience, selectedAgeRequirement } = route.params || {};
  const [searchList, setSearchList] = useState("")
  const [historyList, setHistoryList] = useState([]);
  const [searchListState, updateSearchListState] = useContext(SearchListContext)
  const [noResult, setNoResult] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [categoryData, setCategoryData] = useState(data)
  const [recall, setRecall] = useState(refresh);
  const [headerSearch, setHeaderSearch] = useState('')
  const [selectSearchList, setSelectSearchList] = useState('')
  const [searchFilters, setsearchFilters] = useState({});
  const [noData, setNoData] = useState(false);
  const [skeltonShow, setSkeltonShow] = useState(false)
  const [categoryValue, setCategoryValue] = useState()
  const hasRefetched = React.useRef(false);
  const [hasHistoryData, setHasHistoryData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  // Store previous state for category navigation
  const [previousSearchListState, setPreviousSearchListState] = useState([]);
  const [previousHeaderSearch, setPreviousHeaderSearch] = useState('');
  const [previousCategoryData, setPreviousCategoryData] = useState(null);
  const [previousSearchFilters, setPreviousSearchFilters] = useState({});
  const [previousCurrentPage, setPreviousCurrentPage] = useState(1);
  const [previousHasMoreData, setPreviousHasMoreData] = useState(true);
  const [previousTotalCount, setPreviousTotalCount] = useState(0);

  useEffect(() => {
    setCategoryData(data)
  }, [data])

  const { scrollToTop } = useHideOnScroll({ headerHeight: 50 })

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', () => {
      scrollToTop(); // now forces header visible
      if (route?.params?.flg === 'category') {
        setCategoryValue(value)
      }
    });
    return unsubscribe;
  }, [navigation, scrollToTop]);

  // Ensure categoryValue mirrors source: empty when not from category
  useEffect(() => {
    if (flg === 'category') {
      setCategoryValue(value)
    } else {
      setCategoryValue('')
    }
  }, [flg, value])
  console.log(headerSearch, "searches")
  useFocusEffect(
    React.useCallback(() => {
      if (refresh) {
        if (searchValue) {
          setHeaderSearch(searchValue)
          handleSearchCont(searchValue, isOn, sliderValue, selectedValue, chips, engagementRate, datePublished, primaryAudience, selectedAgeRequirement)
        }
        hasRefetched.current = false;
        return
      }

      // Handle category navigation - restore previous state and show new category data
      if (flg === "category" && data) {
        // Save current state before showing category data
        if (searchListState.length > 0 || headerSearch) {
          saveCurrentState();
        }

        // Show the new category data
        setCategoryData(data);
        setHeaderSearch('');
        setCategoryValue(value); // Set categoryValue from route params
        updateSearchListState([]);
        setNoData(false);
        setSkeltonShow(false);
        setShowHistory(false);
        setHasHistoryData(false);
        setCurrentPage(1);
        setHasMoreData(true);
        setTotalCount(0);
        return;
      }

      // If we have headerSearch but no categoryData, and we're not coming from a fresh tab navigation
      // This means we're returning from Watch screen and need to restore the search results
      if (headerSearch && (!categoryData || categoryData.length === 0) && !searchListState.length && !data && !flg && !hasRefetched.current) {
        // Re-fetch the search results for the existing headerSearch
        hasRefetched.current = true;
        handleSearchCont(headerSearch, false, '', '', [], '', '', '', '');
        return;
      }

      // If returning from category and we have previous state, restore it
      if (!flg && !data && previousSearchListState.length > 0 && previousHeaderSearch) {
        restorePreviousState();
        return;
      }




    }, [data, flg, value,])
  );

  // // Additional useFocusEffect to handle tab switching more aggressively
  // useFocusEffect(
  //   React.useCallback(() => {
  //     // When screen gains focus, check if we should reset data for tab switching
  //     const shouldResetForTabSwitch = !data && !flg && !headerSearch && !categoryData && !searchListState.length;

  //     // Check if this is a tab press (all params are empty/undefined)
  //     const isTabPress = !data && !flg && (value === '' || value === undefined) && !refresh;

  //     if (shouldResetForTabSwitch || isTabPress) {
  //       setCategoryData(undefined);
  //       setHeaderSearch('');
  //       setSelectSearchList('');
  //       updateSearchListState([]);
  //       setHistoryList([]);
  //       setNoData(false);
  //       setShowHistory(false);
  //       setHasHistoryData(false);
  //       hasRefetched.current = false;
  //     }
  //   }, [data, flg, value, refresh])
  // );


  const handleNavigateSearch = () => {
    navigation.navigate('SearchResult');
  };

  const handleNavigateVideo = (item) => {
    handleSaveSearchHistory(headerSearch, item?._id)

    navigation.navigate('Watch', { data: item, headerSearch: headerSearch });
  };

  const clearSearchList = () => {
    console.log('is there any issue')
    updateSearchListState([]);
    setHistoryList([]);
    setHeaderSearch('');
    setCategoryData("")
    setSelectSearchList("")
  };

  const handleNavigateSave = (data) => {
    navigation.navigate(
      'SaveLibrary', { data, from: route.name, searchFilters, flg: flg, categoryValue: value },
    );
  };

  // Save current state before navigating to category
  const saveCurrentState = () => {
    setPreviousSearchListState([...searchListState]);
    setPreviousHeaderSearch(headerSearch);
    setPreviousCategoryData(categoryData);
    setPreviousSearchFilters({ ...searchFilters });
    setPreviousCurrentPage(currentPage);
    setPreviousHasMoreData(hasMoreData);
    setPreviousTotalCount(totalCount);
  };

  // Restore previous state when returning from category
  const restorePreviousState = () => {
    updateSearchListState([...previousSearchListState]);
    setHeaderSearch(previousHeaderSearch);
    setCategoryData(previousCategoryData);
    setsearchFilters({ ...previousSearchFilters });
    setCurrentPage(previousCurrentPage);
    setHasMoreData(previousHasMoreData);
    setTotalCount(previousTotalCount);
    setNoData(false);
    setSkeltonShow(false);
    setShowHistory(false);
    setHasHistoryData(false);
  };

  // Function to go back to previous search state
  const goBackToPreviousSearch = () => {
    if (previousSearchListState.length > 0 || previousHeaderSearch) {
      restorePreviousState();
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (headerSearch) {
        // setCategoryData([]);
        handleHistoryList(headerSearch);
      }
    }, 200); // Adjust the delay time (e.g., 500ms)

    return () => clearTimeout(delayDebounce); // Cleanup function to clear timeout if `headerSearch` changes
  }, [headerSearch]);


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
    page = 1
  ) => {
    const searchFilter = {
      searchValue,
      isOn,
      sliderValue,
      selectedValue,
      chips,
      engagementRate,
      datePublished,
      primaryAudience,
      selectedAgeRequirement,
    };

    setHasHistoryData(false);
    setsearchFilters(searchFilter);
    setSkeltonShow(page === 1);
    setNoData(false);

    // Reset for new search
    // if (page === 1) {
    //   setCurrentPage(1);
    //   setHasMoreData(true);
    //   updateSearchListState([]); // Always clear for a new search
    // }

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
        selectedItem,
        page
      );
      console.log(result?.data?.posts.length, 'for page', page)
      setSkeltonShow(false);
      LoaderHelper.loaderStatus(false);


      if (result?.success) {
        const posts = Array.isArray(result?.data?.posts) ? result.data.posts : [];
        const limit = parseInt(result?.data?.limit) || 10;
        const total = parseInt(result?.data?.total) || 0;
        setTotalCount(total);

        if (posts.length === 0) {
          if (page === 1) { setNoData(true), updateSearchListState([]) };

        } else {
          setNoResult(false);
          if (page === 1) {
            updateSearchListState(posts);
          } else {
            console.log(posts.length, searchListState.length, "lenght of posts")

            const newarray = searchListState.concat(posts);
            updateSearchListState(newarray);
            // updateSearchListState(posts);
          }
          setHasMoreData((page * limit) < total);
        }
      } else {
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      setSkeltonShow(false);
      LoaderHelper.loaderStatus(false);
    }
  };

  const handleSaveSearchHistory = async (
    searchValue,
    id
  ) => {

    try {
      const result = await AuthService.saveSearchHistory(
        searchValue,
        id
      );
      LoaderHelper.loaderStatus(false);

      if (result?.success) {

      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };

  const handleGetCategories = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.GetCategorie(value);
      if (result?.success) {
        if (result?.data?.posts?.length === 0) {
          LoaderHelper.loaderStatus(false);
          // AlertHelper.show('warning', 'Gimmel', 'No data available');
        } else {
          // setGetCategoryData(result.data.posts);
          LoaderHelper.loaderStatus(false);
          navigation.goBack();
        }
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message || 'An error occurred');
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
    }
  };
  const handleHistoryList = async (headerSearch) => {
    // LoaderHelper.loaderStatus(true);
    if (hasHistoryData) {
      return
    }
    if (flg === "category") {
      return
    }
    // updateSearchListState([]);
    setNoData(false)
    try {
      const result = await AuthService.SearchHistory(headerSearch);
      if (result?.success) {
        // LoaderHelper.loaderStatus(false);
        const historyData = result?.data?.data || [];
        setHistoryList(historyData);
        setHasHistoryData(historyData.length > 0);
      } else {
        // LoaderHelper.loaderStatus(false);
        setHasHistoryData(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      setHasHistoryData(false);
    }
  };

  const handleNotIntrested = async (id) => {
    try {
      const result = await AuthService.NotIntrested(id);
      if (result?.success) {


        return result
      } else {

        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {

    }
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || !hasMoreData || !headerSearch) return;

    setIsLoadingMore(true);
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);

    try {
      await handleSearchCont(
        headerSearch,
        searchFilters?.isOn || false,
        searchFilters?.sliderValue || '',
        searchFilters?.selectedValue || '',
        Array.isArray(searchFilters?.chips) ? searchFilters.chips : [],
        searchFilters?.engagementRate || '',
        searchFilters?.datePublished || '',
        searchFilters?.primaryAudience || '',
        searchFilters?.selectedAgeRequirement || '',
        nextPage
      );
    } catch (error) {
      console.error('Error loading more data:', error);
      setHasMoreData(false);
    } finally {
      setIsLoadingMore(false);
    }
  };

  return (
    // <BottomSheetScreen/>
    <SearchHistoryScreen
      flg={flg}
      values={categoryValue}
      handleGetCategories={handleGetCategories}
      skeltonShow={skeltonShow}
      noData={noData}
      handleNavigateSearch={handleNavigateSearch}
      noResult={noResult}
      handleSearchCont={handleSearchCont}
      searchList={searchListState}
      historyList={historyList}
      clearSearchList={clearSearchList}
      setShowHistory={setShowHistory}
      showHistory={showHistory}
      handleHistoryList={handleHistoryList}
      handleNavigateVideo={handleNavigateVideo}
      handleNotIntrested={handleNotIntrested}
      handleNavigateSave={handleNavigateSave}
      setSelectedItem={setSelectedItem}
      selectedItem={selectedItem}
      data={categoryData}
      setHeaderSearch={setHeaderSearch}
      headerSearch={headerSearch}
      selectSearchList={selectSearchList}
      setSelectSearchList={setSelectSearchList}
      setNoData={setNoData}
      hasHistoryData={hasHistoryData}
      handleLoadMore={handleLoadMore}
      hasMoreData={hasMoreData}
      isLoadingMore={isLoadingMore}
      totalCount={totalCount}
      goBackToPreviousSearch={goBackToPreviousSearch}
      hasPreviousSearch={previousSearchListState.length > 0 || previousHeaderSearch}
    />
  )
}

export default SearchHistory