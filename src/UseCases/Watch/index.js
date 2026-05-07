import { View, Text, Alert } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import LoaderHelper from '../../CustomComponent/Loader/LoaderHelper';
import AuthService from '../../services/AuthService';
import { AlertHelper } from '../../utils/AlertHelper';
import { useNavigation, useRoute } from '@react-navigation/native';
import WatchScreen from '../../Entities/WatchScreen';
import Share from 'react-native-share';
import { downloadMaterialQuestion, materialQuestion, regenerateMaterialQuestion } from '../../services/MaterialServices/materialService';
import downloadPDF from '../../utils/DownLoadFile';
import { ProfileInfoContext } from '../../Context/ProfileContext';


const Watch = ({ route }) => {
    const navigation = useNavigation();
    //   const route = useRoute();
    const [getReview, setReview] = useState("")
    const [getReviewReply, setReviewReply] = useState([])
    const [details, setDetails] = useState();
    const [like, setLike] = useState("")
    const [selectedTopics, setSelectedTopics] = useState([]);
    const [shareLink, setShareLink] = useState("")
    const [getQuiz, setGetQuiz] = useState("")
    const [getReviewReplay, setGetReviewReplay] = useState("")
    const [ProfileInfoState, updateProfileInfoState] = useContext(ProfileInfoContext);
    const { id, data, headerSearch } = route.params;
    const [loading, setLoading] = useState(false)
    // useEffect(() => {
    //     handleSaveSearchHistory("",id||data?._id)
    // },[])
    console.log(data, "postID")

    const handleShare = async () => {
        try {
            const shareOptions = {
                title: 'Share via Gimmel',
                message: `https://gimmel.one/mainHome/${data?._id}/videodetails2`,
                failOnCancel: false,
            };
            await Share.open(shareOptions);
        } catch (error) {
            if (error.message !== 'User did not share') {
                Alert.alert('Error', 'An error occurred while sharing.');
            }
        }
    };
    const reviewId = getReview[0]?._id

    const postId = data?._id || id
    // 
    useEffect(() => {
        handleReviewGet(postId || id);
        handleMaterialQuestion('Quiz');
    }, [])

    useEffect(() => {
        handleGetOnePost(postId || id)
    }, [postId, id])

    useEffect(() => {
        handleSharePost(postId, selectedTopics);
    }, [selectedTopics])

    const handleNavigateSave = (data) => {
        navigation.navigate(
            'SaveLibrary', { data, from: route.name },
        );
    };
    const handleNavigateGoBack = () => {
        if (navigation.canGoBack()) {
            // Pass params when going back
            navigation.navigate({
                name: navigation.getState().routes[navigation.getState().index - 1].name,
                params: {
                    refresh: true,
                }
            });
        } else {
            navigation.navigate('TabNavigation', {
                screen: 'Home'
            });
        }
    };


    const handleReviewGet = async (postId) => {
        LoaderHelper.loaderStatus(true);
        console.log("test check after comment")
        try {
            const result = await AuthService.getReview(postId);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                console.log(result?.data, "reviews")
                setReview(result?.data?.reviews)
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleReviewReplyGet = async (reviewID) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.getReviewReply(reviewID);
            if (result?.success) {
                console.log(result?.data?.replies, "result?.data?.replies")
                LoaderHelper.loaderStatus(false);
                setReviewReply(result?.data?.replies)
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleSendComment = async (commentText) => {
        if (!commentText) {
            return
        }
        LoaderHelper.loaderStatus(true);

        try {
            const result = await AuthService.sendComment(commentText, postId);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                handleReviewGet(postId);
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

    const handleLikeReview = async (likeId) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.LikeReview(likeId);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', result?.message);
                setLike(result?.data)
                handleReviewGet(postId);
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleDislikeReview = async (likeId) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.dislikeReview(likeId);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', result?.message);
                setLike(result?.data)
                handleReviewGet(postId);
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleReportPost = async (reportDiscription, selectedValues, postId) => {
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.ReportPost(reportDiscription, selectedValues, postId);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('success', 'Gimmel', result?.data);
                navigation.navigate('TabNavigation', {
                    screen: 'Home',
                })
            } else {
                LoaderHelper.loaderStatus(false);
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };


    const handleSharePost = async (postId, selectedTopics) => {
        try {
            const result = await AuthService.SharePost(postId, selectedTopics);

            if (result?.success) {
                setShareLink(result?.data)

            } else {
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleReplayPost = async (postIds, reply) => {
        if (!reply) return
        LoaderHelper.loaderStatus(true);
        try {
            const result = await AuthService.replayPost(postIds, reply);
            if (result?.success) {
                LoaderHelper.loaderStatus(false);
                handleReviewGet(postId);
                handleReviewReplyGet(postIds);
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

    const handleGetOnePost = async (postId) => {

        try {
            const result = await AuthService.GetOneVideo(postId);
            setDetails(result?.data)
            if (result?.success) {
            } else {
                AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleMaterialQuestion = async (type) => {
        // LoaderHelper.loaderStatus(true);
        setLoading(true)
        try {
            const result = await materialQuestion(postId || id, type);

            if (result?.success) {
                if (type === "Quiz") {
                    setGetQuiz(result?.data[0]?.questions)
                } else if (type === "Discussion") {
                    setGetQuiz(result?.data?.discussions[0]?.discussionPoints)
                } else if (type === "Activity") {
                    setGetQuiz(result?.data?.activities[0]?.activities);
                } else if (type === "Homework") {
                    setGetQuiz(result?.data?.homework[0]?.assignments)
                } else if (type === "Test") {
                    setGetQuiz(result?.data[0]?.tasks)
                }
                setLoading(false)
                LoaderHelper.loaderStatus(false);
            } else {
                LoaderHelper.loaderStatus(false);
                setLoading(false)
                setGetQuiz([]);
                // AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            setLoading(false)
            LoaderHelper.loaderStatus(false);
            console.log('Error occurred:', 'Gimmel', error);
        }
    };

    const handleRegenerateMaterialQuestion = async (type, val) => {
        // LoaderHelper.loaderStatus(true);
        setLoading(true)
        try {
            const result = await regenerateMaterialQuestion(postId || id, type, val);
            if (result?.success) {
                if (type === "Quiz") {
                    setGetQuiz(result?.data?.questions)
                } else if (type === "Discussion") {
                    setGetQuiz(result?.data?.discussionPoints)
                } else if (type === "Activity") {
                    setGetQuiz(result?.data?.activities?.activities);
                } else if (type === "Homework") {
                    setGetQuiz(result?.data?.assignments)
                } else if (type === "Test") {
                    setGetQuiz(result?.data?.tasks)
                }
                setLoading(false)
                LoaderHelper.loaderStatus(false);
            } else {
                LoaderHelper.loaderStatus(false);
                setLoading(false)
                setGetQuiz([]);
                // AlertHelper.show('danger', 'Gimmel', result?.message);
            }
        } catch (error) {
            LoaderHelper.loaderStatus(false);
            setLoading(false)
            console.log('Error occurred:', 'Gimmel', error);
        }
    };
    const handleDownloadMaterialQuestion = async (type) => {
        try {
            LoaderHelper.loaderStatus(true); // Start loader

            const result = await downloadMaterialQuestion(postId || id, type);
            console.log("result", result)
            if (result?.url) {
                await handleDownloadfile(result.url, "myDownloadedFile", result?.token);
            }
        } catch (error) {
            console.log('Error occurred:', error);
        } finally {
            LoaderHelper.loaderStatus(false); // Stop loader
        }
    };

    const handleDownloadfile = async (result, type, token) => {
        try {
            LoaderHelper.loaderStatus(true); // Start loader

            const filePath = await downloadPDF(result, type, token);
            if (filePath) {
            }

        } catch (error) {
        } finally {
            LoaderHelper.loaderStatus(false); // Stop loader
        }
    };

    const handleDownload = (type) => {
        LoaderHelper.loaderStatus(true); // Start loader
        handleDownloadMaterialQuestion(type);
    };
    return (
        <WatchScreen loading={loading} getReviewReply={getReviewReply} handleReviewReplyGet={handleReviewReplyGet} getReview={getReview} profileInfo={ProfileInfoState[0]} handleDownload={handleDownload} setGetQuiz={setGetQuiz} handleSendComment={handleSendComment} handleLikeReview={handleLikeReview} handleDislikeReview={handleDislikeReview} handleNavigateGoBack={handleNavigateGoBack} data={details ? details : data} handleNavigateSave={handleNavigateSave} handleShare={handleShare} handleReportPost={handleReportPost} handleSharePost={handleSharePost} setSelectedTopics={setSelectedTopics} selectedTopics={selectedTopics} shareLink={shareLink} handleReplayPost={handleReplayPost} getReviewReplay={getReviewReplay} getQuiz={getQuiz} handleMaterialQuestion={handleMaterialQuestion} handleRegenerateMaterialQuestion={handleRegenerateMaterialQuestion} />
    )
}

export default Watch