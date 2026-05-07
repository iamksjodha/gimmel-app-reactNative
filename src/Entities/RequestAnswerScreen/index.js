import React, { useState } from 'react'
import { Platform, SafeAreaView } from 'react-native';
import { View, Text, TouchableOpacity } from 'react-native'
import { Stack, Input, Box, TextArea, Modal } from 'native-base';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';


import styles from './style';
import { FlatList } from 'native-base';
import colors from '../../CommonStyleSheet/Color';
import VideoCard from '../../CustomComponent/VideoCard';
import MenuIcon from '../../Assets/Images/ThreeDote.svg';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import FastImage from 'react-native-fast-image';
import SelectIcon from '../../Assets/Images/Select-Icon.svg';
import UnSelectIcon from '../../Assets/Images/UnSelect-Icon.svg';
import FeedBackImg from "../../Assets/Images/feedback.svg"
import RemoveIcon from '../../Assets/Images/Input-Remove.svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const RequestAnswerScreen = ({ getVideo, handleNavigateGOBack, data, handleSaveVideos, handleNavigateVideo }) => {

    const [selectedItem, setSelectedItem] = useState(null);
    const [videoModel, setVideoModel] = useState(false)
    const [selectedRoleValue, setSelectedRoleValue] = useState('');
    const [selectedTopics, setSelectedTopics] = useState([]);
    const [feedbackModel, setfeedBackModel] = useState(false)
    const [feedbackDiscription, setFeedbackDiscription] = useState("")
    const [selectedItems, setSelectedItems] = useState([]);
    const [selectedRoles, setSelectedRoles] = useState({
        pdg: false,
        Regenerate: false,
    });

    const isTopicSelected = (topic) => selectedTopics.includes(topic);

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

    const toggleDropdown = (id) => {
        setSelectedItem(selectedItem === id ? null : id);
    };

    const handleItemId = (item) => {
        setSelectedItem(item?._id);
    };

    const toggleSelection = (topic) => {
        if (selectedTopics.includes(topic)) {
            setSelectedTopics(selectedTopics.filter(item => item !== topic));
        } else {
            setSelectedTopics([...selectedTopics, topic]);
        }
    };

    const toggleSelectionItem = (id) => {
        if (isTopicSelected(id)) {
            // Remove item if it's already selected
            setSelectedItems(selectedItems.filter(item => item !== id));
        } else {
            // Add item to the selected array
            setSelectedItems([...selectedItems, id]);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.videoListCon}>
            <View>
                <FastImage source={{ uri: item?.thumbnailUrl }} style={styles.image} />
            </View>
            <View style={styles.videoTextCon}>
                <TouchableOpacity
                    onPress={() => { toggleSelection(item.title), toggleSelectionItem(item?._id) }}
                    style={styles.selectCon}
                >
                    <Text style={[styles.videoTextHed, {
                        color: !isTopicSelected(item.title) ? colors.Primary : colors.Orange,
                    }]}>
                        {item?.title}
                    </Text>
                </TouchableOpacity>
                <Text style={styles.secondText}>{item.channelName}</Text>
            </View>
            <TouchableOpacity
                style={styles.checkbox}
                onPress={() => {
                    toggleSelection(item.title);
                    toggleSelectionItem(item?._id);
                }}
            >
                {!isTopicSelected(item.title) ? <SelectIcon /> : <UnSelectIcon />}
            </TouchableOpacity>
        </View>
    );

    const inputDate = getVideo?.request?.createdAt;

    const date = new Date(inputDate);

    // Check if the date is valid before formatting
    const isValidDate = !isNaN(date.getTime()) && inputDate;

    const formattedDate = isValidDate
        ? `${String(date.getMonth() + 1).padStart(2, '0')}. ${String(date.getDate()).padStart(2, '0')}. ${date.getFullYear()}`
        : "";

    const insets = useSafeAreaInsets()

    return (
        <>
            <SafeAreaView style={{ flex: 1, backgroundColor: colors.White, paddingTop: insets.top }} edges={["top", "bottom"]}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleNavigateGOBack}>
                        <BackIcon style={styles.arrowIcon} />
                    </TouchableOpacity>
                    <View style={{ paddingHorizontal: 10, width: "95%" }}>
                        <Text numberOfLines={2} style={styles.headerText}>{data?.title}</Text>
                    </View>

                </View>
                <View style={styles.line} />
                <KeyboardAvoidingScrollView>

                    <View style={styles.safeArea}>
                        <View style={styles.container}>


                            <View>
                                <View style={{ marginVertical: 5 }}>
                                    {getVideo?.data?.length >= 1 ? (
                                        <FlatList
                                            data={getVideo?.data}
                                            keyExtractor={(item) => item.id}
                                            renderItem={({ item, index }) => (
                                                <VideoCard
                                                    item={item}
                                                    index={index}
                                                    toggleDropdown={toggleDropdown}
                                                    selectedItem={selectedItem}
                                                    MenuOnPress={() => setfeedBackModel(true)}
                                                    onPress={() => handleItemId(item)}
                                                    handleNavigateVideo={() => handleNavigateVideo(item)}
                                                />
                                            )} />
                                    ) : (
                                        ''
                                    )}
                                </View>
                            </View>
                            <View style={styles.requestCon}>
                                <Stack w="100%" maxW="100%" mx="auto">
                                    <Text style={styles.lable}>Date posted</Text>
                                    <Input
                                        borderRadius={8}
                                        backgroundColor={colors.White}
                                        borderColor={colors.DeepGary}
                                        py={Platform.OS === "ios" ? 3.5 : 2}
                                        focusOutlineColor={colors.Primary}
                                        name="yourRequest"
                                        value={formattedDate || ""}
                                        style={styles.inputText}
                                        editable={false} />
                                </Stack>
                                <View style={styles.inputCon}>
                                    <View style={styles.modalFlex}>
                                        <Text style={styles.lable}>Title of your request</Text>
                                    </View>
                                    <Box alignItems="center" w="100%">
                                        <TextArea h={20} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                                            isReadOnly={true}
                                            value={getVideo?.request?.title}
                                            style={styles.inputText} />
                                    </Box>
                                </View>
                                <View style={styles.inputCon}>
                                    <View style={styles.modalFlex}>
                                        <Text style={styles.lable}>Material description</Text>
                                    </View>
                                    <Box alignItems="center" w="100%">
                                        <TextArea h={40} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                                            isReadOnly={true}
                                            value={getVideo?.request?.description}
                                            style={styles.inputText} />
                                    </Box>
                                </View>
                                <View style={styles.inputCon}>
                                    <View style={styles.modalFlex}>
                                        <Text style={styles.lable}>What should be avoided?</Text>
                                    </View>
                                    <Box alignItems="center" w="100%">
                                        <TextArea h={40} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                                            isReadOnly={true}
                                            value={getVideo?.request?.avoidedDetails}
                                            style={styles.inputText} />
                                    </Box>
                                </View>

                                <View style={styles.inputCon}>
                                    <View style={styles.modalFlex}>
                                        <Text style={styles.lable}>Additional details</Text>
                                    </View>
                                    <Box alignItems="center" w="100%">
                                        <TextArea h={40} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                                            isReadOnly={true}
                                            value={getVideo?.request?.addDetails}
                                            style={styles.inputText} />
                                    </Box>
                                </View>

                            </View>

                        </View>
                    </View>
                </KeyboardAvoidingScrollView>
                <View style={styles.button}>
                    <TouchableOpacity style={styles.buttonCOnfirm} onPress={() => setVideoModel(true)}>
                        <Text style={styles.confirmText}>Send Confirmed Material</Text>
                    </TouchableOpacity>

                </View>
            </SafeAreaView>
            <Modal
                isOpen={videoModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setVideoModel(false)}
                closeOnOverlayClick={true}
            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        onPress={() => setVideoModel(false)}
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <Modal.Body>
                        <View style={styles.ModelBodyCon}>
                            <View>
                                <FlatList
                                    data={getVideo?.data}
                                    renderItem={renderItem}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={item => item.id}
                                />
                            </View>
                            <View style={styles.buttonCon}>
                                <View style={styles.cardCons}>
                                    <TouchableOpacity onPress={() => { handleSaveVideos(selectedItems), setVideoModel(false) }}
                                        style={[
                                            styles.secondButton,
                                            {
                                                backgroundColor: selectedItems.length > 0 ? colors.Orange : colors.DeepGary,
                                                borderColor: selectedItems.length > 0 ? colors.Orange : colors.DeepGary,
                                            },
                                        ]}
                                        disabled={selectedItems.length === 0}
                                    >
                                        <Text
                                            style={[
                                                styles.buttonText,
                                                {
                                                    color: selectedItems.length > 0 ? colors.White : colors.White,
                                                },
                                            ]}
                                        >
                                            Send Selected
                                        </Text>
                                    </TouchableOpacity>


                                    <TouchableOpacity
                                        style={[
                                            styles.secondButton,
                                            {
                                                borderColor: colors.White,
                                            },
                                        ]}
                                        onPress={() => setVideoModel(false)}
                                    >
                                        <Text
                                            style={[
                                                styles.buttonText,
                                                {
                                                    color: colors.Primary,
                                                },
                                            ]}
                                        >
                                            None of these
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </Modal.Body>
                </Modal.Content>
            </Modal>

            <Modal
                isOpen={feedbackModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setfeedBackModel(false)}
                closeOnOverlayClick={true}

            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        onPress={() => setfeedBackModel(false)}
                        style={styles.wrapperCon}
                    >
                        <IndicatorIcon />
                    </TouchableOpacity>

                    <View style={styles.reportHeader} >
                        <Text style={styles.useMoadlText}>How's your experience so far?</Text>
                        <TouchableOpacity onPress={() => setfeedBackModel(false)} >
                            <RemoveIcon style={styles.removeIcon} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.secondModalLine} />
                    <Modal.Body>
                        <KeyboardAwareScrollView keyboardShouldPersistTaps="handled" enableOnAndroid={true} extraScrollHeight={300}>
                            <View style={{ alignItems: 'center', marginRight: 30 }} >
                                <FeedBackImg width={160} height={143} />
                            </View>
                            <Text style={styles.reportText}>We’d love to hear your thoughts! What’s working well, and what would you improve?</Text>
                            <Box alignItems="center" w="100%">
                                <TextArea h={20} w="100%" maxW="400" borderRadius={10} borderColor={colors.Primary}
                                    defaultValue={feedbackDiscription}
                                    onChangeText={(value) => setFeedbackDiscription(value)}
                                />
                            </Box>
                            <CustomButton
                                ButtonText={'Send Feedback'}
                                marginVertical={20}
                                backgroundColor={colors.Orange}
                                borderColor={colors.Orange}
                            // onPress={() => { handleReportPost(reportDiscription, selectedValues, data?._id); setReportModel(false) }}
                            // disable={disable}
                            />
                        </KeyboardAwareScrollView>
                    </Modal.Body>
                </Modal.Content>
            </Modal>
        </>


    )
}

export default RequestAnswerScreen;