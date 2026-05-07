import React, { useRef, useState, useCallback, useEffect } from 'react';
import { View, Text, Share, TouchableOpacity, Dimensions, Keyboard, SafeAreaView, KeyboardAvoidingView, Platform, StatusBar, ActivityIndicator } from 'react-native';
import styles from './style';
import { Box, FlatList, ScrollView, TextArea, Modal, Input, VStack, Center, CloseIcon } from 'native-base';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import DropDownIcon from "../../Assets/Images/DropDownIcon.svg"
import CustomToast from "../../utils/CustomToast";
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import SaveIcon from '../../Assets/Images/Save-Icon.svg';
import Saved from '../../Assets/Images/savedVideo.svg';
import SavedBlue from '../../Assets/Images/savedVideoBlue.svg';
import ShareIcon from '../../Assets/Images/Share-Icon.svg';
import profile from '../../Assets/Images/user.png';
import Video from 'react-native-video';
import SettingIcon from '../../Assets/Images/engamentNew.svg';
import MenuIcon from '../../Assets/Images/MenuDot-Icon.svg';
import SmaillSaveIcon from '../../Assets/Images/SaveIcon.svg';
import SmallShareIcon from '../../Assets/Images/SmallShare.svg';
import colors from '../../CommonStyleSheet/Color';
import IconX from '../../Assets/Images/Icon-X.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';
import CommentImg from '../../Assets/Images/CommentImg.svg';
import Like from '../../Assets/Images/LikesNew.svg';
import DisLike from '../../Assets/Images/disLikes.svg';
import LikeFilled from '../../Assets/Images/FillLike.svg';
import DisLikeFilled from '../../Assets/Images/FillUnlike.svg';
import ShareArrowIcon from '../../Assets/Images/ShareArrow.svg';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import SummaryIcons from '../../Assets/Images/Summary-Icons.svg';
import Details from '../../Assets/Images/Details.svg';
import NotIcon from '../../Assets/Images/Not-Icon.svg';
import DeSelectIcon from '../../Assets/Images/Deselect-Icon.svg';
import CopyIcon from '../../Assets/Images/CopyIcon.svg';
import DwonIcon from '../../Assets/Images/Dropdwon-Icon.svg';
import Eye from '../../Assets/Images/view.svg';
import Time from '../../Assets/Images/time.svg';
import WebView from 'react-native-webview';
import ReportIcon from '../../Assets/Images/ReportIcons.svg';
import Summary from '../../Assets/Images/summary.svg';
import ReportModelIcon from '../../Assets/Images/ReportModelIcon.svg';
import ReportModelImg from '../../Assets/Images/reportImg.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import YoutubePlayer from 'react-native-youtube-iframe';
import Clipboard from '@react-native-clipboard/clipboard';
import SummaryIcon from '../../Assets/Images/SummaryIcon.svg';
import DynamicForm from '../../CustomComponent/DynamicForm/DynamicForm';
import { calculateMonthsAgo, formatISODate } from '../../helper/calculateMonthAgo';
import { AnimatedScrollView } from '@kanelloc/react-native-animated-header-scroll-view';
import FastImage from 'react-native-fast-image';
import { AnimatedStickyScrollView } from '../../CustomComponent/CustomAnimatedScrollView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import DropDownPicker from 'react-native-dropdown-picker';
import { color } from 'native-base/lib/typescript/theme/styled-system';
const menuItem = [
    { id: 1, text: 'Quiz', value: 'Quiz' },
    { id: 2, text: 'Discussion', value: 'Discussion' },
    { id: 3, text: 'Activity', value: 'Activity' },
    { id: 4, text: 'Homework', value: 'Homework' },
    { id: 5, text: 'Test', value: 'Test' },
];
const QuestionOne = [
    { id: 1, text: 'Chronic Obstructive Pulmonary Disease (COPD)', value: 'Chronic Obstructive Pulmonary Disease (COPD)' },
    { id: 2, text: 'Improved lung function', value: 'Improved lung function' },
    { id: 3, text: 'Reduced risk of respiratory infections', value: 'Reduced risk of respiratory infections' },
];

const QuestionThree = [
    { id: 1, text: 'Increased stamina and energy', value: 'Increased stamina and energy' },
    { id: 2, text: 'Higher risk of developing lung cancer', value: 'Higher risk of developing lung cancer' },
    { id: 3, text: 'Enhanced immune system response', value: 'Enhanced immune system response' },
];

const Shares = [
    { id: 1, text: 'Discussion points', value: 'discussionPoints' },
    { id: 2, text: 'Quizzes', value: 'Quizzes' },
    { id: 3, text: 'Tests', value: 'Tests' },
    { id: 4, text: 'Exercises', value: 'Exercises' },
    { id: 5, text: 'Homework assignments', value: 'homeworkAssignments' },
];

const Report = [
    { id: 1, name: 'Bug Report' },
    { id: 2, name: 'Violent Content' },
];




const WatchScreen = ({ loading, getReviewReply, setGetQuiz, handleReviewReplyGet, profileInfo, handleDownload, getReview, handleRegenerateMaterialQuestion, handleSendComment, handleLikeReview, handleDislikeReview, handleNavigateGoBack, data, handleNavigateSave, handleShare, handleReportPost, handleSharePost, setSelectedTopics, selectedTopics, shareLink, handleReplayPost, getReviewReplay, getQuiz, handleMaterialQuestion }) => {

    const [isPaused, setIsPaused] = useState(true);
    const [index, setIndex] = useState(0);
    const [routes] = useState([
        { key: 'materials', title: 'Materials' },
        { key: 'reviews', title: 'Reviews' },
    ]);
    const [formValues, setFormValues] = useState(() => {
        return {}; // Load from API or local storage if needed
    });
    console.log(getReviewReply, "getReviewReply")
    const [isScrolled, setIsScrolled] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [detailsModel, setDetailsModel] = useState(false);
    const [reportModel, setReportModel] = useState(false);
    const [isFirstTime, setIsFirstTime] = useState(true);
    const [expandedSection, setExpandedSection] = useState(false);
    const [transcript, setTranscript] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedValues, setSelectedValues] = useState([]);
    const [playing, setPlaying] = useState(true);
    const [reportDiscription, setReportDiscription] = useState();
    const [isSelectTeachingAll, setIsSelectTeachingAll] = useState(false);
    const [selectedValue, setSelectedValue] = useState({});
    const [reviewDetailShow, setReviewDetailShow] = useState(false);
    const [activeTab, setActiveTab] = useState("Material");
    const [fullSummaryModel, setFullSummaryModel] = useState(false)
    const [materialItem, setMaterialItem] = useState('Quiz');
    const capitalizeTitle = (title) =>
        title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("moderate");
    const [items, setItems] = useState([
        { label: 'Easy', value: 'easy' },
        { label: 'Moderate', value: 'moderate' },
        { label: 'Hard', value: 'hard' },
        { label: 'Advanced', value: 'advanced' },
    ]);
    const [showReplyBox, setShowReplyBox] = useState(false);
    const [replyCommentID, setReplyCommentID] = useState('');
    const [commentText, setCommentText] = useState('');
    const [selectedReplyCommentId, setSelectedReplyCommentId] = useState(null);
    const [selectedDifficulty, setSelectedDifficulty] = useState('easy');
    const [keyboardHeight, setKeyboardHeight] = useState(0);

    const handleTextChange = useCallback((text) => {
        setCommentText(text);
    }, []);

    const togglePlaying = useCallback(() => {
        setPlaying((prev) => !prev);
    }, []);

    const togglePlayPause = () => {
        setIsPaused(!isPaused);
    };
    const videoRef = useRef(null);

    const renderScene = ({ route }) => {
        switch (route.key) {
            case 'materials':
                return <MaterialsTab getQuiz={getQuiz} />;
            case 'reviews':
                return <ReviewsTab getReview={getReview} handleSendComment={handleSendComment} handleLikeReview={handleLikeReview} handleDislikeReview={handleDislikeReview} handleReplayPost={handleReplayPost} getReviewReplay={getReviewReplay} />;
            default:
                return null;
        }
    };

    const handleReplay = (id, reply) => {
        setCommentText();
        handleReplayPost(id, reply);
        setShowReplyBox(false);
        setCommentText('');
    }

    const MaterialsTab = ({ getQuiz }) => {
        const [selectedValues, setSelectedValues] = useState([]);
        const [qutionTwo, setQutionTwo] = useState('');
        const [wordCount, setWordCount] = useState(0);
        const [selectedObjectives, setSelectedObjectives] = useState([]);
        const [selectedRoleValue, setSelectedRoleValue] = useState('');

        const [selectedRoles, setSelectedRoles] = useState({
            pdg: false,
            Regenerate: false,
        });
        const maxWords = 60
        const handleRolePress = (role) => {
            setSelectedRoles((prevRoles) => ({
                ...prevRoles,
                [role]: !prevRoles[role],
            }));
            setSelectedRoleValue((prevRoleValue) => {
                let updatedRoles = { ...selectedRoles, [role]: !selectedRoles[role] };
                let rolesSelected = [];

                if (updatedRoles.staff) { rolesSelected.push('pdg'); }
                if (updatedRoles.parent) { rolesSelected.push('Regenerate'); }

                return rolesSelected.join(', ');
            });
        };

        const handleTextChange = (value) => {

            const words = value.trim().split(/\s+/);
            if (words.length <= 60) {
                setQutionTwo(value);
                setWordCount(words[0] === '' ? 0 : words.length);
            }
        };

        const toggleCheckbox = (questionNumber, optionValue) => {
            setSelectedValue(prev => ({
                ...prev,
                [questionNumber]: optionValue, // Store selected value with question number as key
            }));
        };

        const isOptionSelected = (questionNumber, optionValue) => selectedValue[questionNumber] === optionValue;



        const isTopicSelectedTeach = (itemValue) => {
            return selectedValue === itemValue; // Compare with the single selected value
        };

        const toggleQutionThree = (topic) => {
            setSelectedObjectives((prevSelected) => {
                if (prevSelected.includes(topic)) {

                    return prevSelected.filter(item => item !== topic);
                }

                return [...prevSelected, topic];
            });
        };

        const isTopicObjectives = (topic) => selectedObjectives.includes(topic);
        return (
            <>
                <ScrollView keyboardShouldPersistTaps="handled" scrollEnabled={true} style={{ flexGrow: 1 }}   >
                    <View style={[styles.tabContent,]}>
                        <View style={styles.materialsCon}>
                            <ScrollView
                                horizontal={true}
                                showsHorizontalScrollIndicator={false}
                            >
                                {menuItem.map((item, index) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        disabled={loading}
                                        onPress={() => { setMaterialItem(item?.value); handleMaterialQuestion(item?.text); setGetQuiz([]), setFormValues({}); setValue('moderate') }}
                                        style={[
                                            styles.cardCon,
                                            { backgroundColor: materialItem === item?.value ? colors.LightBlue : colors.White },
                                            { borderColor: materialItem === item?.value ? colors.LightPrimary : colors.White },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.cardText,
                                                { color: materialItem === item?.value ? colors.Primary : colors.Primary },
                                            ]}
                                        >
                                            {item.text}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%", zIndex: 6000 }}>
                            <View style={{ zIndex: 5000, width: "48%" }}>
                                <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 6, color: colors.DarkBlack, fontFamily: 'Manrope-Bold' }}>Difficulty</Text>
                                <DropDownPicker
                                    open={open}
                                    value={value}
                                    items={items}
                                    setOpen={setOpen}
                                    setValue={setValue}
                                    setItems={setItems}
                                    disabled={loading}
                                    disabledStyle={{ backgroundColor: '#f2f2f2', borderColor: colors.LightGray }}
                                    ArrowDownIconComponent={({ style }) => (
                                        <DropDownIcon style={[style, styles.icon]} />
                                    )}
                                    ArrowUpIconComponent={({ style }) => (
                                        <DropDownIcon style={[style, styles.icon]} />
                                    )}
                                    zIndex={4000}
                                    style={[styles.dropdownCon, { paddingTop: 11, paddingBottom: 13.5, borderWidth: 1, width: '100%', borderColor: colors.LightGray, borderRadius: 10, backgroundColor: colors.White }]}
                                    dropDownContainerStyle={{ borderWidth: 1, borderColor: colors.LightGray, width: "100%", borderColor: colors.LightGray, borderRadius: 10, backgroundColor: colors.White }}
                                    textStyle={{
                                        color: colors.Primary,
                                        fontSize: 16,
                                        marginLeft: 5,
                                        fontFamily: 'Manrope-Bold',
                                        textTransform: 'capitalize'
                                    }}
                                    placeholder={value}
                                    listItemContainerStyle={{ backgroundColor: 'white', borderRadius: 10, }}
                                />
                            </View>
                            <View style={{ width: "48%", marginTop: 28, marginRight: 2 }}>
                                <CustomButton
                                    ButtonText={isFirstTime ? "Generate new" : "Generate"}
                                    color={colors.White}
                                    height={50}
                                    disabled={loading}
                                    onPress={() => { handleRegenerateMaterialQuestion(materialItem, value), setOpen(false); setIsFirstTime(false) }}
                                    backgroundColor={colors.Orange}
                                    borderColor={colors.Orange}
                                />
                            </View>
                        </View>

                        {loading ?
                            <View style={{ height: 200, alignItems: "center", justifyContent: 'center' }}>
                                <ActivityIndicator size="large" color={colors.Primary} />
                            </View>
                            : <View  >
                                {getQuiz && getQuiz.length > 0 ? (
                                    materialItem === "Quiz" || materialItem === "Test" ? (
                                        <DynamicForm formData={getQuiz} formValues={formValues} setFormValues={setFormValues} />
                                    ) : materialItem === "Discussion" ? (
                                        <View style={styles.qSelect}>
                                            <Box>
                                                <Text style={styles.qExplaneText}>
                                                    Review the following discussion points and prepare to engage in a brief conversation or a focused debate about their content:
                                                </Text>
                                                <Box>
                                                    {getQuiz.map((item, index) => (
                                                        <Text key={index} style={styles.questionText}>
                                                            {`${item?.number}. ${item?.question}`}
                                                        </Text>
                                                    ))}
                                                </Box>
                                            </Box>
                                        </View>
                                    ) : materialItem === "Activity" ? (
                                        <View style={styles.qSelect}>
                                            <Box>
                                                <Text style={styles.qExplaneText}>
                                                    Vote for one of the 5 activities listed below:
                                                </Text>
                                                <Box>
                                                    {getQuiz.map((item, index) => (
                                                        <Text key={index} style={[styles.questionText, { color: colors.Orange }]}>
                                                            {`${index + 1}. ${item?.type}: `}
                                                            <Text style={styles.questionText}>{item?.description}</Text>
                                                        </Text>
                                                    ))}
                                                </Box>
                                            </Box>
                                        </View>
                                    ) : materialItem === "Homework" ? (
                                        <View style={styles.qSelect}>
                                            <Box>
                                                <Text style={styles.qExplaneText}>
                                                    Select two of the homework assignments listed below:
                                                </Text>
                                                <Box>
                                                    {getQuiz.map((item, index) => (
                                                        <Text key={index} style={styles.questionText}>
                                                            {item}
                                                        </Text>
                                                    ))}
                                                </Box>
                                            </Box>
                                        </View>
                                    ) : null
                                ) : (
                                    <View style={{ height: "100%", alignItems: "center", justifyContent: 'center' }}>

                                        <Text style={styles.noRew}>{`Select a difficulty level and hit the Generate button!`}</Text>
                                    </View>
                                )}
                            </View>}

                    </View>
                    {!loading && getQuiz && getQuiz.length > 0 && <View style={[styles.buttonCon,]}>
                        <View  >
                            <TouchableOpacity
                                style={[
                                    styles.secondButton,
                                    {

                                        backgroundColor: colors.Orange,
                                        borderColor: colors.Orange,
                                        // backgroundColor: selectedRoles.pdf ? colors.LightOrange : colors.White,
                                        // borderColor: selectedRoles.pdf ? colors.Orange : colors.White,
                                    },
                                ]}
                                onPress={() => handleDownload(materialItem)}
                            >
                                <Text
                                    style={[
                                        styles.buttonText,
                                        {
                                            color: selectedRoles.pdf ? colors.White : colors.White,
                                        },
                                    ]}
                                >
                                    Download in PDF
                                </Text>
                            </TouchableOpacity>


                            <TouchableOpacity
                                style={[
                                    styles.secondButton,
                                    {
                                        backgroundColor: colors.White,
                                        borderWidth: 0,
                                    },
                                ]}
                                onPress={() => handleRegenerateMaterialQuestion(materialItem, value)}
                            >
                                <Text
                                    style={[
                                        styles.buttonText,
                                        {
                                            color: selectedRoles.Regenerate ? colors.Orange : colors.Orange,
                                        },
                                    ]}
                                >
                                    Regenerate
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>}
                </ScrollView>
            </>
        );
    };

    const ReviewsTab = ({ getReview, handleSendComment, handleLikeReview, handleDislikeReview, handleReplayPost, getReviewReplay }) => {

        const [reply, setReply] = useState('');
        const [indexed, setIndex] = useState('');


        return (
            <>
                <ScrollView
                    keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} style={{ flexGrow: 1, paddingBottom: 180 }} contentContainerStyle={{ height: '100%', }}>
                    <View style={[styles.tabContent,]}>
                        <View style={{ height: "100%", }}  >
                            {Array.isArray(getReview) && getReview.length > 0 ? (
                                getReview.map((comment, index) => (
                                    <View key={index} style={styles.commentCon}>
                                        <View style={styles.commentTexthed}>
                                            <FastImage
                                                source={comment?.userInfo?.image ? { uri: comment?.userInfo?.image } : profile}
                                                style={styles.image}
                                            />
                                            <Text style={styles.commentText}>{comment.content}</Text>
                                        </View>

                                        <View style={styles.likeCons}>
                                            <View style={styles.likeCon}>
                                                <TouchableOpacity style={styles.likeCon} onPress={() => handleLikeReview(comment?._id)}>
                                                    {comment?.hasLiked ? (
                                                        <LikeFilled style={styles.icon} />
                                                    ) : (
                                                        <Like style={styles.icon} />
                                                    )}
                                                    <Text style={styles.commentNo}>{comment?.likesCount}</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.likeCon} onPress={() => handleDislikeReview(comment?._id)}>
                                                    {comment?.hasDisliked ? (
                                                        <DisLikeFilled style={styles.icon} />
                                                    ) : (
                                                        <DisLike style={styles.icon} />
                                                    )}
                                                    <Text style={styles.commentNo}>{comment?.dislikesCount}</Text>
                                                </TouchableOpacity>
                                            </View>

                                            <TouchableOpacity
                                                style={styles.replyarrow}
                                                onPress={() => {
                                                    setShowReplyBox(!showReplyBox);
                                                    setReplyCommentID(comment?._id);
                                                }}
                                            >
                                                <ShareArrowIcon style={styles.icon} />
                                                <Text style={styles.commentNo}>Reply</Text>
                                            </TouchableOpacity>
                                        </View>

                                        {/* Show View Replies Button if replyCount > 0 */}
                                        {comment.replyCount > 0 && (
                                            <TouchableOpacity
                                                style={styles.viewRepliesBtn}
                                                onPress={() => {
                                                    handleReviewReplyGet(comment?._id)
                                                    // Toggle showing replies for this comment
                                                    if (selectedReplyCommentId === comment._id) {
                                                        setSelectedReplyCommentId(null);
                                                    } else {
                                                        setSelectedReplyCommentId(comment._id);
                                                    }
                                                }}
                                            >
                                                <Text style={styles.viewRepliesText}>
                                                    {selectedReplyCommentId === comment._id ? "Hide Replies" : `View Replies (${comment.replyCount})`}
                                                </Text>
                                            </TouchableOpacity>
                                        )}

                                        {/* Replies List - shown only when selected */}
                                        {selectedReplyCommentId === comment._id && (
                                            <View style={styles.repliesContainer}>
                                                {getReviewReply?.map((reply, replyIndex) => (
                                                    <View key={replyIndex} style={styles.replyItem}>
                                                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                                                            <FastImage
                                                                source={reply?.user?.image ? { uri: reply?.user?.image } : profile}
                                                                style={styles.image}
                                                            />
                                                            <Text style={styles.commentText}>{reply.content}</Text>
                                                        </View>
                                                        <TouchableOpacity
                                                            style={styles.replyarrow}
                                                            onPress={() => {
                                                                setShowReplyBox(!showReplyBox);
                                                                setReplyCommentID(comment?._id);
                                                            }}
                                                        >
                                                            <ShareArrowIcon style={[styles.icon, { marginRight: 8, marginLeft: 20, }]} />
                                                            <Text style={styles.commentNo}>Reply</Text>
                                                        </TouchableOpacity>
                                                    </View>
                                                ))}
                                            </View>
                                        )}
                                    </View>

                                ))
                            ) : (
                                <View style={{ height: "80%", justifyContent: 'center', }}>
                                    <Text style={styles.noRew}>No reviews</Text>
                                </View>
                            )}
                        </View>
                    </View>

                </ScrollView>
            </>
        );
    };

    const isTopicSelected = (topicText) => selectedTopics.includes(topicText);


    const deselectAll = () => {
        if (!isSelectTeachingAll) {
            // Select all topics
            setIsSelectTeachingAll(true);
            setSelectedTopics(Shares.map(topic => topic.text));
        } else {
            // Deselect all topics
            setIsSelectTeachingAll(false);
            setSelectedTopics([]);
        }
    };

    const toggleSelection = (topicText) => {
        setSelectedTopics((prevSelected) => {
            if (prevSelected.includes(topicText)) {
                // Remove topic if already selected
                return prevSelected.filter(item => item !== topicText);
            } else {
                // Add topic if not selected
                return [...prevSelected, topicText];
            }
        });
    };

    const handleTranscript = (topic) => {
        if (transcript.includes(topic)) {
            setTranscript(transcript.filter(item => item !== topic));
        } else {
            setTranscript([...transcript, topic]);
        }
    };

    const isTranscript = (topic) => transcript.includes(topic);


    const toggleCheckbox = (itemName) => {
        if (selectedValues.includes(itemName)) {

            setSelectedValues(selectedValues.filter(item => item !== itemName));
        } else {

            setSelectedValues([...selectedValues, itemName]);
        }
    };

    const isTopicSelectedTeach = (itemName) => {
        return selectedValues.includes(itemName);
    };

    const copyUrl = () => {
        // Clipboard.setString(shareLink);
        // 67d0021d0843ace24bea1c4b
        Clipboard.setString(`https://gimmel.one/mainHome/${data?._id}/videodetails2`);

        CustomToast.showLong('Link copied!');

    };

    const formatNumber = (num) => {
        if (num >= 1000000) {
            return `${(num / 1000000).toFixed(1)}M`;
        } else if (num >= 1000) {
            return `${(num / 1000).toFixed(1)}K`;
        } else {
            return `${num}`;
        }
    };


    const onShare = async () => {
        try {
            const result = await Share.share({
                message: `Check out this amazing app! https://gimmel.one/mainHome/${data?._id}/videodetails2`,
            });

            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    console.log('Shared with activity type:', result.activityType);
                } else {
                    console.log('Shared successfully');
                }
            } else if (result.action === Share.dismissedAction) {
                console.log('Share dismissed');
            }
        } catch (error) {
            console.error('Error sharing:', error);
        }
    }

    const viewCount = data?.viewCount;
    const formattedViewCount = formatNumber(viewCount);


    const inputDate = data?.createdAt;

    const date = new Date(inputDate);

    const currentDate = new Date();

    const monthsDiff = currentDate.getMonth() - date.getMonth() + (12 * (currentDate.getFullYear() - date.getFullYear()));

    const daysDiff = Math.floor((currentDate - date) / (1000 * 3600 * 24));

    let timeAgo = '';
    if (monthsDiff > 0) {
        timeAgo = `${monthsDiff} month${monthsDiff > 1 ? 's' : ''} ago`;
    } else if (daysDiff > 0) {
        timeAgo = `${daysDiff} day${daysDiff > 1 ? 's' : ''} ago`;
    } else {
        timeAgo = 'Today';
    }

    const insets = useSafeAreaInsets();

    // Keyboard listeners for iOS manual positioning
    useEffect(() => {
        if (Platform.OS === 'ios') {
            const keyboardWillShowListener = Keyboard.addListener('keyboardWillShow', (e) => {
                setKeyboardHeight(e.endCoordinates.height);
            });
            const keyboardWillHideListener = Keyboard.addListener('keyboardWillHide', () => {
                setKeyboardHeight(0);
            });

            return () => {
                keyboardWillShowListener?.remove();
                keyboardWillHideListener?.remove();
            };
        }
    }, []);

    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <SafeAreaView style={{ flex: 1, backgroundColor: colors.White, paddingTop: insets.top }}>
                {/* <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={{ flex: 1 }}
                > */}

                <View style={styles.Container}>
                    <View style={styles.headerCon}>
                        <TouchableOpacity style={styles.backicon} onPress={handleNavigateGoBack}>
                            <BackIcon />
                        </TouchableOpacity>
                        <View style={styles.ShareiconCon}>
                            <TouchableOpacity onPress={() => setIsModalVisible(true)} style={{ marginRight: 16 }}>
                                <ShareIcon />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleNavigateSave(data?._id)} disabled={data?.isSaved}>
                                {data?.isSaved ? <SavedBlue style={styles.saveicon} /> : <SaveIcon style={styles.saveicon} />}
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.videoCon}>
                        <YoutubePlayer
                            height={Dimensions.get('window').width * 0.5625} // Maintain 16:9 aspect ratio
                            play={playing}

                            videoId={data?.videoId} // The YouTube video ID
                            onChangeState={(event) => console.log(`Player state: ${event}`)}
                        />
                    </View>
                    {/* <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                        style={{ flex: 1 }}
                        keyboardVerticalOffset={Platform.OS === 'ios' ? 50 : 30}
                    > */}


                    <View style={{ flex: 1 }}>
                        <View style={{ flex: 1 }}>
                            <AnimatedStickyScrollView
                                headerHeight={180}
                                disableScale={true}
                                contentContainerStyle={{ paddingBottom: activeTab !== "Material" ? 150 : 20 }}
                                HeaderComponent={

                                    <View style={{
                                        width: "100%", height: "100%", backgroundColor: colors.White, marginTop: 10
                                    }} >
                                        <View style={{ paddingHorizontal: 15, }}>
                                            <View style={styles.videoText}>
                                                <Text numberOfLines={2} style={styles.videoTitleText}>{data?.title}</Text>

                                                <TouchableOpacity onPress={() => setModalVisible(true)} >
                                                    <MenuIcon style={styles.doteicon} />
                                                </TouchableOpacity>
                                            </View>
                                            <View style={styles.ratingCon}>
                                                <View style={[styles.flex, { marginRight: 20 }]}>
                                                    <SettingIcon style={styles.ratingIcon} />
                                                    <Text style={styles.ratingNumText}>{data?.engagement}/10</Text>
                                                    <Text style={styles.ratingEng}>Rating</Text>
                                                </View>
                                                <View style={[styles.flex, { marginRight: 20 }]}>
                                                    <View style={{ marginTop: 3 }}>
                                                        {/* <Eye style={styles.ratingIcon} /> */}
                                                    </View>
                                                    <Text style={styles.viewText}>{formattedViewCount}</Text>
                                                    <Text style={styles.ratingEng}>views</Text>
                                                </View>
                                                <View style={[styles.flex, { alignItems: 'center' }]}>
                                                    <Time style={[styles.ratingIcon, { marginTop: 2 }]} />
                                                    <Text numberOfLines={1} style={[styles.viewText, { width: 80, letterSpacing: -1, textAlign: 'center' }]}>{calculateMonthsAgo(data?.createdAt)}</Text>

                                                </View>
                                            </View>
                                            <View style={styles.shareSaveIcon}>
                                                <TouchableOpacity style={styles.shareIconCon} onPress={() => { setIsModalVisible(true) }}>
                                                    <SmallShareIcon style={styles.smallShareIcon} />
                                                    <Text style={styles.shareIconText}>Share</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.shareIconCon} disabled={data?.isSaved} onPress={() => handleNavigateSave(data)}>
                                                    <SmaillSaveIcon style={styles.saveIcon} />
                                                    <Text style={styles.shareIconText}>{data?.isSaved ? 'Saved' : 'Save'}</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.shareIconCon} onPress={() => setFullSummaryModel(true)}>
                                                    <SummaryIcon />
                                                    <Text style={styles.shareIconText}>Summary</Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                        <View style={[styles.tabContainer,]}>
                                            <TouchableOpacity
                                                style={[styles.tabButton, activeTab === "Material" && styles.activeTab]}
                                                onPress={() => { setActiveTab("Material"); setReviewDetailShow(false) }}
                                            >
                                                <Text style={[styles.tabText, activeTab === "Material" && styles.activeText]}>Materials</Text>
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                style={[styles.tabButton, activeTab === "Review" && styles.activeTab,]}
                                                onPress={() => setActiveTab("Review")}
                                            >
                                                <Text style={[styles.tabText, activeTab === "Review" && styles.activeText]}>Reviews <Text style={{ fontWeight: '900' }}>{getReview.length || ""}</Text></Text>
                                            </TouchableOpacity>
                                        </View>

                                    </View>}
                                StickyTabComponent={<View style={[styles.tabContainer,]}>
                                    <TouchableOpacity
                                        style={[styles.tabButton, activeTab === "Material" && styles.activeTab]}
                                        onPress={() => { setActiveTab("Material"); setReviewDetailShow(false) }}
                                    >
                                        <Text style={[styles.tabText, activeTab === "Material" && styles.activeText]}>Materials</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[styles.tabButton, activeTab === "Review" && styles.activeTab]}
                                        onPress={() => setActiveTab("Review")}
                                    >
                                        <Text style={[styles.tabText, activeTab === "Review" && styles.activeText]}>{`Review ${getReview.length || ""}`}</Text>
                                    </TouchableOpacity>
                                </View>}
                            >
                                <View style={[styles.contantCon,]}>
                                    <View style={[styles.content,]}>
                                        {activeTab === "Material" ? <MaterialsTab getQuiz={getQuiz} /> : <ReviewsTab getReview={getReview} handleSendComment={handleSendComment} handleLikeReview={handleLikeReview} handleDislikeReview={handleDislikeReview} handleReplayPost={handleReplayPost} getReviewReplay={getReviewReplay} />}
                                    </View>
                                </View>
                            </AnimatedStickyScrollView>


                        </View>

                        {activeTab !== "Material" &&
                            <View style={[
                                styles.inputContainerWrapper,
                                Platform.OS === 'ios' && {
                                    bottom: keyboardHeight > 0 ? keyboardHeight - 35 : 0,
                                    paddingBottom: keyboardHeight > 0 ? 0 : -20
                                }

                            ]}>
                                <View style={styles.line} />
                                <View style={styles.inputWrapper}>
                                    <View style={styles.inputContainer}>
                                        <FastImage source={profileInfo?.image ? { uri: profileInfo?.image } : profile} style={[styles.image, { marginRight: 12 }]} />

                                        <VStack w="100%" alignItems="center">
                                            <Input
                                                h={9}
                                                w="85%"
                                                editable={true}
                                                alignSelf="flex-start"
                                                borderRadius={6}
                                                keyboardType="default"
                                                autoCorrect={false}
                                                blurOnSubmit={true}
                                                borderColor={colors.LightPrimary}
                                                placeholder={showReplyBox ? "Write a reply..." : "Write a comment ..."}
                                                placeholderTextColor={colors.LightPrimary}
                                                value={commentText}
                                                onFocus={() => {
                                                    setReviewDetailShow(true);
                                                }}

                                                onBlur={() => setReviewDetailShow(false)}
                                                onChangeText={handleTextChange}
                                                returnKeyType="done"
                                                onSubmitEditing={() => {
                                                    if (showReplyBox) {
                                                        setCommentText('');
                                                        handleReplay(replyCommentID, commentText);
                                                        // setShowReplyBox(false);

                                                    }
                                                    else { handleSendComment(commentText, getReview[0]?._id); setCommentText('') };

                                                }

                                                }
                                            />
                                        </VStack>
                                    </View>
                                </View>
                            </View>
                        }
                    </View>

                    <Modal
                        isOpen={fullSummaryModel}
                        size="full"
                        backgroundColor="rgba(0, 0, 0, 0.5)"
                        onClose={() => setFullSummaryModel(false)}
                        closeOnOverlayClick={true}
                    >
                        <Modal.Content style={styles.modalContent} maxH="85%">
                            <ScrollView
                                onScrollEndDrag={(e) => {
                                    const offsetY = e.nativeEvent.contentOffset.y;
                                    if (offsetY < -50) {
                                        // Swiped down
                                        setFullSummaryModel(false);
                                    }
                                }}
                                scrollEventThrottle={16}
                                contentContainerStyle={{ flexGrow: 1 }}
                            >
                                <TouchableOpacity style={styles.wrapperCon}>
                                    <IndicatorIcon />
                                </TouchableOpacity>
                                <Modal.Body>
                                    <View style={styles.modalCon}>
                                        <Text style={styles.modalText}>{data?.description}</Text>
                                    </View>
                                </Modal.Body>
                            </ScrollView>
                        </Modal.Content>
                    </Modal>
                    <Modal
                        isOpen={modalVisible}
                        size="full"
                        backgroundColor="rgba(0, 0, 0, 0.5)"
                        onClose={() => setModalVisible(false)}
                        closeOnOverlayClick={true}
                    >
                        <Modal.Content style={styles.modalContent}>
                            <ScrollView
                                onScrollEndDrag={(e) => {
                                    const offsetY = e.nativeEvent.contentOffset.y;
                                    if (offsetY < -50) {
                                        // Swiped down
                                        setIsModalVisible(false);
                                    }
                                }}
                                scrollEventThrottle={16}
                                contentContainerStyle={{ flexGrow: 1 }}
                            >
                                <TouchableOpacity style={[styles.wrapperCon, { marginBottom: 32 }]}>
                                    <IndicatorIcon />
                                </TouchableOpacity>
                                {/* <View style={styles.modalLine} /> */}
                                <Modal.Body>
                                    <TouchableOpacity style={[styles.modalCon, { marginLeft: 2 }]} disabled={data?.isSaved} onPress={() => { setModalVisible(false); handleNavigateSave(data?._id); }}>
                                        {data?.isSaved ? <Saved width={30} height={30} /> : <SaveIcon width={25} height={25} />}
                                        <Text style={[styles.modalText, { color: data?.isSaved ? colors.Orange : colors.Primary, }]}>{data?.isSaved ? 'Saved' : 'Save'}</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.modalCon} onPress={() => { setModalVisible(false); onShare() }}>
                                        <ShareIcon width={30} height={30} />
                                        <Text style={styles.modalText}>Share</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.modalCon} onPress={() => { setModalVisible(false); setFullSummaryModel(true); }}>
                                        <SummaryIcons width={30} height={30} />
                                        <Text style={styles.modalText}>Summary</Text>
                                    </TouchableOpacity>
                                    <View style={styles.modalCon}>
                                        <Details width={30} height={30} />
                                        <TouchableOpacity onPress={() => { setDetailsModel(true); setModalVisible(false); }} >
                                            <Text style={styles.modalText}>Details</Text>
                                        </TouchableOpacity>
                                    </View>


                                    <View style={[styles.modalLine, { marginTop: 0 }]} />
                                    <View style={[styles.notInt]}>
                                        <TouchableOpacity style={[styles.modalCon, { marginBottom: 10 }]} onPress={() => { setReportModel(true); setModalVisible(false); }}>
                                            <ReportIcon />
                                            <Text style={styles.modalText}>Report</Text>
                                        </TouchableOpacity>
                                    </View>
                                </Modal.Body>
                            </ScrollView>
                        </Modal.Content>
                    </Modal>
                    <Modal
                        isOpen={isModalVisible}
                        size="full"
                        backgroundColor="rgba(0, 0, 0, 0.5)"
                        onClose={() => setIsModalVisible(false)}
                        closeOnOverlayClick={true}

                    >
                        <Modal.Content style={styles.modalContent}>
                            <ScrollView
                                onScrollEndDrag={(e) => {
                                    const offsetY = e.nativeEvent.contentOffset.y;
                                    if (offsetY < -50) {
                                        // Swiped down
                                        setIsModalVisible(false);
                                    }
                                }}
                                scrollEventThrottle={16}
                                contentContainerStyle={{ flexGrow: 1 }}
                            >
                                <TouchableOpacity
                                    onPress={() => setIsModalVisible(false)}
                                    style={styles.wrapperCon}
                                >
                                    <IndicatorIcon />
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.ShareHeader} onPress={() => onShare()} >
                                    <ShareIcon style={styles.shareIcons} />
                                    <Text style={styles.useMoadlText}>Share</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.copyfooter} onPress={copyUrl}>
                                    <CopyIcon style={styles.shareIcon} />
                                    <Text style={styles.useMoadlText}>Copy link</Text>
                                </TouchableOpacity>
                            </ScrollView>
                        </Modal.Content>
                    </Modal>

                    <Modal
                        isOpen={detailsModel}
                        size="full"
                        backgroundColor="rgba(0, 0, 0, 0.5)"
                        onClose={() => setDetailsModel(false)}
                        closeOnOverlayClick={true}
                    >
                        <Modal.Content style={[styles.modalContent, { paddingHorizontal: 0 }]} maxH="90%">
                            <ScrollView
                                onScrollEndDrag={(e) => {
                                    const offsetY = e.nativeEvent.contentOffset.y;
                                    if (offsetY < -50) {
                                        // Swiped down
                                        setDetailsModel(false);
                                    }
                                }}
                                keyboardShouldPersistTaps="handled"
                                scrollEventThrottle={16}
                                contentContainerStyle={{ flexGrow: 1 }}
                            >
                                {/* <TouchableOpacity style={styles.wrapperCon}>
                                <IndicatorIcon />
                            </TouchableOpacity> */}
                                <View style={styles.detailsHeader}>
                                    <Text style={styles.detailsText}>Details</Text>
                                    <TouchableOpacity style={styles.wrapperCon} onPress={() => setDetailsModel(false)}>
                                        <IconX />
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.secondModalLine} />

                                <Modal.Body>
                                    <KeyboardAwareScrollView style={styles.keyboard} keyboardShouldPersistTaps="handled">
                                        <><View
                                            style={[styles.textCon, { marginTop: 0 }]}>
                                            <Text style={styles.detailsHead}>Summary</Text>
                                            <Text style={{ ...styles.details, fontWeight: '400' }}>{data?.summary || "N/A"}</Text>
                                        </View><View style={styles.Detailsline} /></>


                                        <View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Source</Text>
                                            <Text style={styles.details}>{data?.source || "N/A"}</Text>
                                        </View>
                                        <View style={styles.Detailsline} />
                                        <View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Creator</Text>
                                            <View style={{ flexDirection: 'row', alignItems: "center", }}>
                                                {data?.channelProfile &&
                                                    <FastImage source={{ uri: data?.channelProfile }} style={[styles.image, { marginRight: 10 }]} resizeMode={FastImage.resizeMode.stretch} />
                                                }
                                                <Text style={styles.details}>{data?.channelName || "N/A"}</Text>
                                            </View>
                                        </View>
                                        <View style={styles.Detailsline} />
                                        <View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Verified</Text>
                                            <Text style={styles.details}>{data?.isActive ? 'true' : 'false'}</Text>
                                        </View>
                                        <View style={styles.Detailsline} />
                                        <View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Published/Uploaded</Text>
                                            <Text style={styles.details}>{formatISODate(data?.createdAt) || "N/A"}</Text>
                                        </View>
                                        <View style={styles.Detailsline} />
                                        <View style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Targeted audience</Text>
                                            {data?.targetedAudience
                                                ? Array.isArray(data.targetedAudience) && data.targetedAudience.length > 0 ? (
                                                    data.targetedAudience.map((item, index) => (
                                                        <Text key={index} style={styles.details}>{item}</Text>
                                                    ))
                                                ) : typeof data.targetedAudience === 'string' ? (
                                                    <Text style={styles.details}>{data.targetedAudience}</Text>
                                                ) : (
                                                    <Text style={styles.details}>N/A</Text>
                                                )
                                                : (
                                                    <Text style={styles.details}>N/A</Text>
                                                )}

                                        </View>
                                        <View style={styles.Detailsline} />
                                        <View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Age group</Text>
                                            <Text style={styles.details}>{data?.ageRange || "N/A"}</Text>
                                        </View>
                                        <View style={styles.Detailsline} />
                                        <View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Content type</Text>
                                            {data?.topic
                                                ? Array.isArray(data.topic) && data.topic.length > 0 ? (
                                                    data.topic.map((item, index) => (
                                                        <Text key={index} style={styles.details}>{item}</Text>
                                                    ))
                                                ) : typeof data.topic === 'string' ? (
                                                    <Text style={styles.details}>{data.topic}</Text>
                                                ) : (
                                                    <Text style={styles.details}>N/A</Text>
                                                )
                                                : (
                                                    <Text style={styles.details}>N/A</Text>
                                                )}
                                        </View>
                                        <View style={styles.Detailsline} />
                                        {data?.subjectArea && <><View
                                            style={styles.textCon}>
                                            <Text style={styles.detailsHead}>Subject area</Text>
                                            <Text style={styles.details}>{data?.subjectArea || "N/A"}</Text>
                                        </View><View style={styles.Detailsline} /></>
                                        }

                                        <View
                                            style={[styles.textCon, { borderBottomWidth: 0 }]}>
                                            <Text style={styles.detailsHead}>Duration</Text>
                                            <Text style={styles.details}>{data?.duration || "N/A"}</Text>
                                        </View>
                                    </KeyboardAwareScrollView>
                                </Modal.Body>
                            </ScrollView>
                        </Modal.Content>
                    </Modal>

                    <Modal
                        isOpen={reportModel}
                        size="full"
                        backgroundColor="rgba(0, 0, 0, 0.5)"
                        onClose={() => setReportModel(false)}
                        closeOnOverlayClick={true}

                    >
                        <Modal.Content style={[styles.modalContent, { paddingHorizontal: 0 }]} h="85%">


                            <TouchableOpacity style={styles.reportHeader} >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    {/* <ReportModelIcon /> */}
                                    <Text style={[styles.useMoadlText, { marginLeft: 10 }]}>Report material</Text>
                                </View>
                                <TouchableOpacity
                                    onPress={() => setReportModel(false)}
                                    style={styles.wrapperCon}
                                >
                                    <IconX />
                                </TouchableOpacity>
                            </TouchableOpacity>

                            <View style={styles.secondModalLine} />
                            <Modal.Body >
                                <KeyboardAwareScrollView style={{ paddingHorizontal: 10 }} enableOnAndroid={true} extraScrollHeight={200}>
                                    <View style={{ alignItems: 'center', marginBottom: 42, marginRight: 20 }}>
                                        <ReportModelImg />
                                    </View>
                                    <Text style={styles.reportText}>Provide us more detail about the reason you reporting this material.</Text>
                                    <View>
                                        {Report.map((item, index) => (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => toggleCheckbox(item.name)}
                                                style={[styles.selectCon, styles.radioContainer]}
                                            >

                                                <View style={[styles.radioButton, isTopicSelectedTeach(item.name) && styles.radioButtonSelected]}>
                                                    {isTopicSelectedTeach(item.name) && <View style={styles.radioButtonInner} />}
                                                </View>


                                                <Text style={[styles.selectText, {
                                                    color: isTopicSelectedTeach(item.name) ? colors.Orange : colors.Primary,
                                                }]}>
                                                    {item.name}
                                                </Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                    <Box w="100%">
                                        <TextArea h={20} w="100%" maxW="400" mt={3} borderRadius={10} borderColor={colors.Primary}
                                            defaultValue={reportDiscription}
                                            onChangeText={(value) => {
                                                const words = value.trim().split(/\s+/);
                                                if (words.length <= 60) {
                                                    setReportDiscription(value);
                                                }
                                            }}
                                        />
                                        <Text fontSize="xs" style={{ marginTop: 5, color: reportDiscription?.trim().split(/\s+/).length >= 60 ? "red.500" : colors.Primary }} >
                                            {reportDiscription?.trim() ? reportDiscription.trim().split(/\s+/).length : 0}/60
                                        </Text>
                                    </Box>
                                    <CustomButton
                                        ButtonText={'Send Report'}
                                        marginVertical={20}
                                        marginBottom={0}
                                        backgroundColor={
                                            reportDiscription && selectedValues.length > 0
                                                ? colors.Orange
                                                : colors.DeepGary
                                        }
                                        borderColor={
                                            reportDiscription && selectedValues.length > 0
                                                ? colors.Orange
                                                : colors.DeepGary
                                        }
                                        onPress={() => {
                                            handleReportPost(reportDiscription, selectedValues, data?._id);
                                            setReportModel(false);
                                        }}
                                        disabled={!reportDiscription || selectedValues.length === 0}
                                    />
                                </KeyboardAwareScrollView>
                            </Modal.Body>
                        </Modal.Content>
                    </Modal>
                </View >
            </SafeAreaView >
        </>
    );
};

export default WatchScreen;
