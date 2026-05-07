// production url

const authBaseUrl = 'https://api.gimmel.one/';

// staging url
// const authBaseUrl = 'https://apistage.gimmel.one/'

export const ApiConfig = {
  // =========EndPoints==========
  login: 'api/signin',
  resetEmail: 'api/send_mail',
  verifyOtp: "api/otp/verify",
  resetPassword: 'api/reset_password',
  signIn: 'api/signup',
  deleteuser: 'api/delete_user',
  onBoarding: 'api/onboarding',
  teaching: 'api/teachtopic',
  Content: 'api/contentmaturity',
  Teachinglocations: 'api/teachlocation',
  Education: 'api/education',
  HomeGetPost: 'api/post',
  Notintrested: 'api/notintrestedChannel',
  PostSave: 'api/savepost',
  SubstanceUser: 'api/substance',
  Health: 'api/mentalHealth',
  Neuro: 'api/neuroscience',
  Social: 'api/social',
  behavioralConcepts: "api/behavioralConcepts",
  Interestfilter: 'api/update/interest',
  Search: 'api/search',
  Slider: 'api/getposts',
  HistoryList: 'api/getHistory',
  getFolder: 'api/folders',
  createFolder: 'api/folders',
  deleteFolders: 'api/deleteFolder/',
  getReviews: 'api/getReview/',
  getReviewsReply: 'api/getReply/',
  comment: 'api/reviews',
  reviewLike: 'api/likes/',
  rewiewDislike: 'api/dislike/',
  profileEdit: 'api/editProfile',
  profileInfo: 'api/getProfile',
  RenameFolder: 'api/updateFolder/',
  onBoardingInterest: 'api/personalTopic',
  educationalObjective: 'api/personalEducation',
  saveVideo: 'api/getVideosInFolder/',
  myLibraryVideo: 'api/vidoesLibrary',
  watchHistoryVideo: 'api/getWatchHistory',
  saveVideos: 'api/addVideo',
  notIntrestedTopic: 'api/notintrestedTopic',
  reportPost: 'api/ReportPost',
  sharePost: "api/sharePost",
  SaveIntrest: 'api/saveInterest',
  TopicCode: "api/topicPosts",
  MoreLIkeThis: "api/moreLikeThis",
  requestGetList: "api/request",
  Createrequest: "api/request",
  GetSubFolders: "api/get-Subfolders/",
  createSubFolder: "api/subFolders/",
  deleteSubFolder: "api/deleteSubFolder/",
  renameSubFolder: "api/updateSubFolder/",
  subfolderSaveVideo: "api/getVideosInSubFolder/",
  saveSubFolderVideo: "api/addVideoSubfolder",
  getCategories: "api/getByCategories",
  categoriesVideo: "api/getAllCategories",
  replayOnPost: "api/reply",
  getVideoInRequest: "api/getVideos/",
  requestVideo: "api/requestedVideos",
  requestSaveVideo: "api/saveVideos/",
  saveSearchHistory: "api/saveSearchHistory/",
  // quiz:"api/saveQuizQuestions/",material questions;

  materialQuestion: {
    Quiz: "api/getQuizzes/",
    Discussion: "api/getDiscussion/",
    Homework: "api/getHomework/",
    Activity: "api/getActivity/",
    Test: "api/getTestPoints/",
  },

  regenerate: {
    Quiz: 'api/saveQuizQuestions/',
    Discussion: 'api/saveDiscussPoints/',
    Homework: 'api/saveHomework/',
    Activity: 'api/saveActivity/',
    Test: 'api/saveTestQuestions/',
  },
  download: {
    Quiz: 'api/quiz_pdf/',
    Discussion: 'api/discussion_pdf/',
    Homework: 'api/homework_pdf/',
    Activity: 'api/activity_pdf/',
    Test: 'api/test_pdf/',

  },

  RemoveSaggation: "api/removeSuggestions",
  getReviewsReply: "api/getReply/",
  getOneVideo: "api/getPost/",
  skipData: "api/saveGenratedContent",
  google: "api/auth/google",
  apple: "api/auth/apple",

  // <----------------------->

  //
  authBaseUrl: `${authBaseUrl}`,
  //
};
