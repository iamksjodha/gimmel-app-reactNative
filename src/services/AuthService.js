import { ApiConfig } from '../apiCall/apiConfig';
import {
  ApiCallDelete,
  ApiCallGet,
  ApiCallPost,
  ApiCallPatch,
  ApiCallPut,
} from '../apiCall/apiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeleteAccount from '../UseCases/DeleteAccount/Index';

const AuthService = {
  LogIn: async (email, password) => {
    const { authBaseUrl, login } = ApiConfig;
    const url = authBaseUrl + login;

    const params = {
      email: email,
      password: password,
    };
    const headers = {
      'Content-Type': 'application/json',
    };
    console.log("params", url, params, headers)
    return ApiCallPost(url, params, headers);
  },
  ResetEmail: async (email,) => {
    const { authBaseUrl, resetEmail } = ApiConfig;
    const url = authBaseUrl + resetEmail;

    const params = {
      email: email.toLowerCase(),

    };
    const headers = {
      'Content-Type': 'application/json',
    };
    return ApiCallPost(url, params, headers);
  },
  VerifyOtp: async (email, otp) => {
    const { authBaseUrl, verifyOtp } = ApiConfig;
    const url = authBaseUrl + verifyOtp;

    const params = {
      email: email.toLowerCase(),
      otp: otp,
    };
    const headers = {
      'Content-Type': 'application/json',
    };
    return ApiCallPost(url, params, headers);
  },
  ResetPassword: async (email, password) => {
    const { authBaseUrl, resetPassword } = ApiConfig;
    const url = authBaseUrl + resetPassword;

    const params = {
      email: email?.toLowerCase(),
      newPassword: password?.newPassword,
      confirmPassword: password?.RepeatNewPassword
    };
    const headers = {
      'Content-Type': 'application/json',
    };
    return ApiCallPost(url, params, headers);
  },
  SignUp: async (data) => {
    const { authBaseUrl, signIn } = ApiConfig;
    const url = authBaseUrl + signIn;

    const params = {
      firstName: data?.firstName,
      lastName: data?.lastName,
      email: data?.email.toLowerCase(),
      password: data?.password,
      confirmPassword: data?.confirmpassword,
      dob: data?.dateOfBirth,
    };
    console.log(url, params, "params url")
    const headers = {
      'Content-Type': 'application/json',
    };
    return ApiCallPost(url, params, headers);
  },

  DeleteAccount: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, deleteuser } = ApiConfig;
    const url = authBaseUrl + deleteuser;
    const params = {}

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    console.log(url, "url")
    return ApiCallDelete(url, params, headers);
  },
  saveSearchHistory: async (val, postId) => {
    const token = await AsyncStorage.getItem('token');
    const id = await AsyncStorage.getItem('id');
    const { authBaseUrl, saveSearchHistory } = ApiConfig;
    const url = authBaseUrl + saveSearchHistory;

    const params = {
      search: val,
      ...(postId && { postId: postId })
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  OnBoarding: async (userTypeArray, selectedTopics, selectedItem, sliderValues, selectedValues, selectedObjectives, option) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, onBoarding } = ApiConfig;
    const url = authBaseUrl + onBoarding;
    const params = {
      type: option,
      userType: userTypeArray ? userTypeArray : [],
      ageFrom: sliderValues && sliderValues.length > 0 ? sliderValues[0] : null,
      ageTo: sliderValues && sliderValues.length > 0 ? sliderValues[1] : null,
      teachingTopics: selectedTopics && selectedTopics.length > 0 ? selectedTopics : [],
      contentMaturityRestrictions: selectedItem && selectedItem.length > 0 ? selectedItem : [],
      // teachLocation: selectedValues && selectedValues.length > 0 ? selectedValues : [],
      educationalObjectives: selectedObjectives && selectedObjectives.length > 0 ? selectedObjectives : [],
      // LearningTopics: selectedTopic && selectedTopic.length > 0 ? selectedTopic : [],
      // PersonaleducationalObj: selectedObjective && selectedObjective.length > 0 ? selectedObjective : [],
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  LearningOnBoarding: async (selectedTopic, selectedObjective, option) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, onBoarding } = ApiConfig;
    const url = authBaseUrl + onBoarding;
    const params = {
      type: option,
      LearningTopics: selectedTopic && selectedTopic.length > 0 ? selectedTopic : [],
      PersonaleducationalObj: selectedObjective && selectedObjective.length > 0 ? selectedObjective : [],
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  Teaching: async (page) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, teaching } = ApiConfig;
    const url = authBaseUrl + teaching + '?page=' + page;
    const params = {};

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },
  Contentmaturity: async (page) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Content } = ApiConfig;
    const url = authBaseUrl + Content + '?page=' + page;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  // TeachingLocations: async () => {
  //   const token = await AsyncStorage.getItem('token');
  //   const { authBaseUrl, Teachinglocations } = ApiConfig;
  //   const url = authBaseUrl + Teachinglocations;
  //   const params = {};
  //   const headers = {
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${token}`,
  //   };
  //   return ApiCallGet(url, params, headers);
  // },

  EducationalObjectives: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Education } = ApiConfig;
    const url = authBaseUrl + Education;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  GetPost: async (page) => {

    const id = await AsyncStorage.getItem('id');
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, HomeGetPost } = ApiConfig;
    const url = authBaseUrl + HomeGetPost + "?userId=" + id + '&page=' + page;

    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  NotIntrested: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Notintrested } = ApiConfig;
    const url = authBaseUrl + Notintrested;
    const params = {
      postId: id,
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },
  SavePost: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, PostSave } = ApiConfig;
    const url = authBaseUrl + PostSave;
    const params = {
      postId: id,
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  Substance: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, SubstanceUser } = ApiConfig;
    const url = authBaseUrl + SubstanceUser;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  MentalHealth: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Health } = ApiConfig;
    const url = authBaseUrl + Health;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  Neuroscience: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Neuro } = ApiConfig;
    const url = authBaseUrl + Neuro;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  SocialIssue: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Social } = ApiConfig;
    const url = authBaseUrl + Social;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  behavioralConcetps: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, behavioralConcepts } = ApiConfig;
    const url = authBaseUrl + behavioralConcepts;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  InterestFilter: async (selectedSubstance, selectedHealth, selectedneuroscience, selectSocialIssue, interestsDescription, selectBehavirolConcenpt) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Interestfilter } = ApiConfig;
    const url = authBaseUrl + Interestfilter;
    const params = {
      substance: selectedSubstance && selectedSubstance.length > 0 ? selectedSubstance : [],
      mentalHealth: selectedHealth && selectedHealth.length > 0 ? selectedHealth : [],
      neuroScience: selectedneuroscience && selectedneuroscience.length > 0 ? selectedneuroscience : [],
      social: selectSocialIssue && selectSocialIssue.length > 0 ? selectSocialIssue : [],
      behavioralConcetps: selectBehavirolConcenpt && selectBehavirolConcenpt.length > 0 ? selectBehavirolConcenpt : [],
      ...(interestsDescription?.trim() ? { description: interestsDescription.trim() } : {})
    };

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPut(url, params, headers);
  },

  SearchResult: async (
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
    page = 1
  ) => {

    const token = await AsyncStorage.getItem('token');
    const id = await AsyncStorage.getItem('id');
    const { authBaseUrl, Search } = ApiConfig;

    // Build query parameters dynamically
    const params = new URLSearchParams();
    if (id) params.append('userId', id);
    if (searchValue) params.append('search', searchValue);
    if (isOn) params.append('isVerified', isOn);
    if (sliderValue) params.append('difficultyLevel', sliderValue);
    if (selectedValue) params.append('duration', selectedValue);
    if (chips) params.append('topic', chips);
    if (engagementRate) params.append('engagement', engagementRate);
    if (datePublished) params.append('createdAt', datePublished);
    if (primaryAudience) params.append('videoType', primaryAudience);
    if (selectedAgeRequirement) {
      params.append('ageRange', selectedAgeRequirement);
    }
    if (selectedItem) params.append('postId', selectedItem);
    if (page) params.append('page', page);
    if (page) params.append('limit', 10); // Add limit for pagination

    const url = `${authBaseUrl}${Search}${params.toString() ? `?${params.toString()}` : ''
      }`;
    console.log("url", url)
    // const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };

    return ApiCallGet(url, {}, headers);
  },




  HomeSlider: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Slider } = ApiConfig;
    const url = authBaseUrl + Slider;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  SearchHistory: async (headerSearch) => {

    const token = await AsyncStorage.getItem('token');

    const id = await AsyncStorage.getItem('id');
    const { authBaseUrl, HistoryList } = ApiConfig;
    const url = authBaseUrl + HistoryList + '?' + 'search=' + headerSearch + '&userId=' + id;

    const params = {};
    console.log(url, "url")
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  GetFolder: async (value, page) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, getFolder } = ApiConfig;
    const url = authBaseUrl + getFolder + "?sort=" + value + "&videoSort=" + value + "&limit=" + 200;

    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  createFolder: async (addnewFolder) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, createFolder } = ApiConfig;
    const url = authBaseUrl + createFolder;
    const params = {
      folderName: addnewFolder.trim().toLowerCase(),
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  deleteFolder: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, deleteFolders } = ApiConfig;
    const url = authBaseUrl + deleteFolders + id;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallDelete(url, params, headers);
  },

  getReview: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, getReviews } = ApiConfig;
    const url = authBaseUrl + getReviews + id;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },
  getReviewReply: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, getReviewsReply } = ApiConfig;
    const url = authBaseUrl + getReviewsReply + id;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  sendComment: async (commentText, PostId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, comment } = ApiConfig;
    const url = authBaseUrl + comment;
    const params = {
      post: PostId,
      content: commentText,
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  LikeReview: async (likeId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, reviewLike } = ApiConfig;
    const url = authBaseUrl + reviewLike + likeId;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  dislikeReview: async (likeId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, rewiewDislike } = ApiConfig;
    const url = authBaseUrl + rewiewDislike + likeId;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  editProfile: async (
    selectedHealth,
    selectContent,
    selectObjective,
    selectstate,
    phoneNumber,
    schoolName,
    minAge,
    maxAge,
    profileInfo
  ) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, profileEdit } = ApiConfig;
    const url = authBaseUrl + profileEdit;

    const formData = new FormData();

    // Improved safeAppend function
    const safeAppend = (key, value) => {
      if (value !== undefined && value !== null && value !== "") {
        // Handle nested objects/arrays properly
        if (typeof value === 'object' && !(value instanceof File)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      }
    };

    // Append simple values
    safeAppend('phone', phoneNumber?.value);
    safeAppend('school', schoolName?.value);
    safeAppend('ageFrom', minAge?.toString()); // Ensure string conversion
    safeAppend('ageTo', maxAge?.toString());

    // Append arrays/objects
    safeAppend('contentMaturityRestrictions', selectContent);
    safeAppend('teachingTopics', selectedHealth);
    safeAppend('teachLocation', selectstate);
    safeAppend('educationalObjectives', selectObjective);

    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
      // Content-Type will be automatically set by React Native
      // with proper boundary for FormData
    };

    return ApiCallPut(url, formData, headers);
  },




  userInfo: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, profileInfo } = ApiConfig;
    const url = authBaseUrl + profileInfo;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  renames: async (rename, id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, RenameFolder } = ApiConfig;
    const url = authBaseUrl + RenameFolder + id;
    const params = {
      folderName: rename.trim().toLowerCase(),
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPut(url, params, headers);
  },

  Interest: async (page) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, onBoardingInterest } = ApiConfig;
    const url = authBaseUrl + onBoardingInterest + '?page=' + page;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  objective: async (page) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, educationalObjective } = ApiConfig;
    const url = authBaseUrl + educationalObjective + '?page=' + page;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  GetSaveVideo: async (id, value) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, saveVideo } = ApiConfig;
    const url = authBaseUrl + saveVideo + id + "?videoSort=" + value + "&limit=" + 200;

    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    console.log("url", url)
    return ApiCallGet(url, params, headers);
  },

  WatchHistory: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, watchHistoryVideo } = ApiConfig;
    const url = authBaseUrl + watchHistoryVideo;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  LibraryVideo: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, myLibraryVideo } = ApiConfig;
    const url = authBaseUrl + myLibraryVideo;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  SaveVideo: async (selectedFolderId, postId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, saveVideos } = ApiConfig;
    const url = authBaseUrl + saveVideos;

    const params = {
      _id: postId,
      ...(selectedFolderId ? { folderId: selectedFolderId } : {})
    };


    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  Notintrested: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, notIntrestedTopic } = ApiConfig;
    const url = authBaseUrl + notIntrestedTopic;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  ReportPost: async (reportDiscription, selectedValues, id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, reportPost } = ApiConfig;
    const url = authBaseUrl + reportPost;
    const params = {
      postId: id,
      reportType: selectedValues[0],
      description: reportDiscription
    };
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  SharePost: async (id, selectedTopics) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, sharePost } = ApiConfig;
    const url = authBaseUrl + sharePost;
    const params = {
      postId: id,
      options: selectedTopics
    }
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },
  SaveInt: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, SaveIntrest } = ApiConfig;
    const url = authBaseUrl + SaveIntrest;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  TopicPost: async () => {
    const token = await AsyncStorage.getItem('token');
    const id = await AsyncStorage.getItem('id');
    const { authBaseUrl, TopicCode } = ApiConfig;
    const url = authBaseUrl + TopicCode;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  MoreLike: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, MoreLIkeThis } = ApiConfig;
    const url = authBaseUrl + MoreLIkeThis;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  RequestList: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, requestGetList } = ApiConfig;
    const url = authBaseUrl + requestGetList;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  CreateRequest: async (yourRequest, discription, avoided, details) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, Createrequest } = ApiConfig;
    const url = authBaseUrl + Createrequest;
    const params = {
      title: yourRequest,
      description: discription,
      ...(avoided && { avoidedDetails: avoided }),
      ...(details && { addDetails: details })
    }
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  GetSubFolder: async (id, value, page) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, GetSubFolders } = ApiConfig;
    const url = authBaseUrl + GetSubFolders + id + "?sort=" + value + "&videoSort=" + value + "&limit=" + 200;

    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  createSubFolder: async (id, addnewFolder) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, createSubFolder } = ApiConfig;
    const url = authBaseUrl + createSubFolder + id;
    const params = {
      subfolderName: addnewFolder.trim().toLowerCase()
    }
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  DeleteSubFolder: async (id, subId) => {

    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, deleteSubFolder } = ApiConfig;
    const url = authBaseUrl + deleteSubFolder + id + "/" + subId?._id;

    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallDelete(url, params, headers);
  },
  UpdateProfileImage: async (data, type) => {
    const token = await AsyncStorage.getItem('token');
    const formData = new FormData();
    formData.append('image', {
      uri: data?.uri,
      type: data?.type, // Change the type according to your requirements
      name: data?.fileName,
    });

    // const email = await AsyncStorage.getItem('email');
    const { authBaseUrl, profileEdit } = ApiConfig;
    const url = authBaseUrl + profileEdit;
    const headers = {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPut(url, formData, headers);
  },

  RenameSubFolder: async (id, rename, SubId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, renameSubFolder } = ApiConfig;
    const url = authBaseUrl + renameSubFolder + id + "/" + SubId?._id;

    const params = {
      subfolderName: rename.trim().toLowerCase()
    }
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPut(url, params, headers);
  },

  getSubfolderSaveVideo: async (folderId, subfolderId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, subfolderSaveVideo } = ApiConfig;
    const url = authBaseUrl + subfolderSaveVideo + folderId + "/" + subfolderId;
    const params = {};

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    console.log("params", url, params, headers)
    return ApiCallGet(url, params, headers);
  },

  SaveSubFolderVideo: async (selectedFolderId, id, postId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, saveSubFolderVideo } = ApiConfig;
    const url = authBaseUrl + saveSubFolderVideo + "/" + id;

    const params = {
      subfolderId: selectedFolderId,
      postId: postId
    }
    console.log("params", url, params)
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  GetCategories: async (value1,) => {
    const token = await AsyncStorage.getItem('token');
    const id = await AsyncStorage.getItem('id');
    const { authBaseUrl, getCategories } = ApiConfig;

    // Determine which value to append based on the selected value
    let categoryValue = value1;




    const url = `${authBaseUrl}${getCategories}?userId=${id}&category=${categoryValue}`;


    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };

    return ApiCallGet(url, params, headers);
  },


  GetCategorie: async (value1) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, getCategories } = ApiConfig;

    const id = await AsyncStorage.getItem('id');

    const url = `${authBaseUrl}${getCategories}?userId=${id}&category=${value1}`;


    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };

    return ApiCallGet(url, params, headers);
  },

  CategoryVideoList: async () => {
    const token = await AsyncStorage.getItem('token');
    const id = await AsyncStorage.getItem('id');
    const { authBaseUrl, categoriesVideo } = ApiConfig;
    const url = authBaseUrl + categoriesVideo + "?userId=" + id;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },
  replayPost: async (id, reply) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, replayOnPost } = ApiConfig;
    const url = authBaseUrl + replayOnPost;
    const params = {
      reviewId: id,
      content: reply,
    }
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  getVideoRequest: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, getVideoInRequest } = ApiConfig;
    const url = authBaseUrl + getVideoInRequest + id;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  RequestVideo: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, requestVideo } = ApiConfig;
    const url = authBaseUrl + requestVideo;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  RequestSaveVideo: async (selectedItems, id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, requestSaveVideo } = ApiConfig;
    const url = authBaseUrl + requestSaveVideo + id;

    const params = {
      videoIds: selectedItems
    };

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },

  getQuize: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, quiz } = ApiConfig;
    const url = authBaseUrl + quiz + id;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },
  removeSuggation: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, RemoveSaggation } = ApiConfig;
    const url = authBaseUrl + RemoveSaggation;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallPost(url, params, headers);
  },
  getReviewReply: async (reviewId) => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, getReviewsReply } = ApiConfig;
    const url = authBaseUrl + getReviewsReply + reviewId;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    console.log("params", url, params, headers)
    return ApiCallGet(url, params, headers);
  },

  GetOneVideo: async (id) => {
    const token = await AsyncStorage.getItem('token');
    const userId = await AsyncStorage.getItem('id');
    const { authBaseUrl, getOneVideo } = ApiConfig;
    const url = authBaseUrl + getOneVideo + id + '?userId=' + userId;

    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  SkipData: async () => {
    const token = await AsyncStorage.getItem('token');
    const { authBaseUrl, skipData } = ApiConfig;
    const url = authBaseUrl + skipData;
    const params = {};
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
    return ApiCallGet(url, params, headers);
  },

  GoogleLogin: async (accessToken) => {
    const { authBaseUrl, google } = ApiConfig;
    const url = authBaseUrl + google;

    const params = {
      token: accessToken
    };
    const headers = {
      'Content-Type': 'application/json',
    };
    return ApiCallPost(url, params, headers);
  },

  AppleLogin: async (identityToken, authorizationCode, firstName, lastName, email) => {
    const { authBaseUrl, apple } = ApiConfig;
    const url = authBaseUrl + apple;

    const params = {
      id_token: identityToken,
      ...(firstName ? { firstName } : {}),
      ...(lastName ? { lastName } : {}),
      ...(email ? { email } : {})
    };
    console.log(params, "params")
    const headers = {
      'Content-Type': 'application/json',
    };
    return ApiCallPost(url, params, headers);
  },
};
export default AuthService;
export const Logout = () => {
  AsyncStorage.clear();
};
