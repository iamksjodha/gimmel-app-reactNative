/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, StatusBar, ScrollView } from 'react-native';
import React, { useState } from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import VideoImg from '../../Assets/Images/VideoImg.svg';
import styles from './style';
import AddIcon from '../../Assets/Images/AddIcon.svg';
import SearchIcon from '../../Assets/Images/Search-Icon.svg';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import colors from '../../CommonStyleSheet/Color';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuIcon from '../../Assets/Images/MenuDot-Icon.svg';
import { FlatList, Modal, Input, Stack } from 'native-base';
import DropDownIcon from '../../Assets/Images/DropDownIcon.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import FolderIcon from '../../Assets/Images/FolderIcon.svg';
import FastImage from 'react-native-fast-image';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import RemoveIcon from '../../Assets/Images/Input-Remove.svg';
import { calculateMonthsAgo } from '../../helper/calculateMonthAgo';



const SaveVideosScreen = ({ loading, handleNavigateGoBack, handleLoadMore, item, getSaveVideo, getFolder, handleCreateFolder, handleDeleteFolder, setRename, rename, handleRenameFolder, handleNavigateSubFolderSaveVideo, setSelectedFolderId, selectedFolderId, handleSaveSubFolderVideo, handleNavigateVideoScreen, postId, setValue, value }) => {
    const [open, setOpen] = useState(false);
    const [folderModel, setFolderModel] = useState(false);
    const [addnewFolder, setAddNewFolder] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [deleteModel, setDeleteModel] = useState(false);
    const [renameModel, setRenameModel] = useState(false);
    const [addFolderError, setAddFolderError] = useState('');
    const [renameError, setRenameError] = useState('');

    const [items, setItems] = useState([
        { label: 'Newest', value: 'newest' },
        { label: 'Oldest', value: 'oldest' },
        { label: 'Name', value: 'name' },
    ]);

    const handleNavigateSave = (folderId) => {
        setSelectedFolderId(folderId);
    };


    const renderItem = ({ item }) => {

        return (
            <TouchableOpacity style={styles.videoListCon} onPress={() => handleNavigateVideoScreen(item)}>
                <View>
                    <FastImage source={{ uri: item?.thumbnailUrl }} style={styles.image} />
                </View>
                <View style={styles.videoTextCon}>
                    <Text numberOfLines={2} style={styles.videoTextHed}>{item?.title}</Text>
                    <Text numberOfLines={1} style={styles.secondText}>{item.channelName}</Text>
                    <Text style={styles.thirdText}>{calculateMonthsAgo(item?.createdAt)}</Text>

                </View>

                {/* comment due to no further process */}
                {/* <TouchableOpacity onPress={handleNavigateWatchHstory}>
                    <MenuIcon style={styles.menuIcon} />
                </TouchableOpacity> */}
            </TouchableOpacity>
        )
    };


    const renderFolder = ({ item }) => (
        <TouchableOpacity style={styles.folder}
            onPress={() => { postId ? handleNavigateSave(item?._id) : handleNavigateSubFolderSaveVideo(item) }}
        >
            <TouchableOpacity style={styles.folderName} onPress={() => handleNavigateSave(item?._id)}>
                <FolderIcon />
                <Text
                    style={[
                        styles.folderText,
                        item._id === selectedFolderId && styles.selectedFolderText,
                    ]}
                >
                    {item?.name}
                </Text>

            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
                setSelectedItem(item);
                setDeleteModel(true);
            }}>
                <MenuIcon />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    const showAlert = (item) => {
        Alert.alert(
            'Delete',
            'Are you sure you want to delete this folder',
            [
                { text: 'Delete', onPress: () => handleDeleteFolder(item), style: 'destructive' },
                { text: 'Cancel', style: 'cancel' },
            ],
            { cancelable: true }
        );

    };



    return (

        <>
            <SafeAreaView style={[styles.safeArea, { paddingTop: 0 }]}>
                <StatusBar
                    translucent={true}
                    backgroundColor="transparent"
                    barStyle="dark-content"
                />
                <View style={styles.container}>
                    <View style={styles.header}>
                        <View style={styles.backIcon}>
                            <TouchableOpacity onPress={handleNavigateGoBack}>
                                <BackIcon />
                            </TouchableOpacity>
                            <Text numberOfLines={2} style={[styles.headerText, {
                                marginTop: 4,
                                marginLeft: 7, width: "80%", minHeight: 30,
                            }]}>{item?.name}</Text>
                        </View>
                        <View style={styles.addIcon}>
                            <TouchableOpacity onPress={() => setFolderModel(true)} style={styles.buttonCon}>
                                <Text style={[styles.headerText,]}>New Folder</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.line} />
                    <View style={{ paddingHorizontal: 15, backgroundColor: colors.RequirdBg, height: '94%' }}>
                        <View style={[styles.dropDownCon, { zIndex: 6000 }]}>
                            <View style={styles.dropdownCon}>
                                <Text style={styles.shortBy}>Sort by</Text>
                                <DropDownPicker
                                    open={open}
                                    value={value}
                                    items={items}
                                    placeholder='Relevancy'
                                    zIndex={5000}
                                    setOpen={setOpen}
                                    setValue={setValue}
                                    setItems={setItems}
                                    ArrowDownIconComponent={({ style }) => (
                                        <DropDownIcon style={[style, styles.icon]} />
                                    )}
                                    ArrowUpIconComponent={({ style }) => (
                                        <DropDownIcon style={[style, styles.icon]} />
                                    )}
                                    style={[styles.dropdownCon, { borderWidth: 0, width: '42%' }]}
                                    dropDownContainerStyle={{ borderWidth: 0, width: '40%', }}
                                    textStyle={{
                                        color: colors.Primary,
                                        fontSize: 16,
                                        marginLeft: 5,
                                        fontFamily: 'Manrope-Bold',
                                    }} />
                            </View>
                        </View>
                        {!loading && (
                            (!getFolder || getFolder.length === 0) && (!getSaveVideo || getSaveVideo.length === 0) ? (
                                <View style={{ justifyContent: 'center', alignItems: 'center', height: "100%" }}>
                                    <Text style={styles.nodata}>No Data Available</Text>
                                </View>
                            ) : (
                                <ScrollView
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={{ paddingBottom: 200 }}
                                >
                                    {/* Folder List */}
                                    {getFolder?.length > 0 && getFolder.map((item) => renderFolder({ item }))}

                                    {/* Saved Videos */}
                                    {getSaveVideo?.length > 0 && getSaveVideo.map((item) => renderItem({ item }))}
                                </ScrollView>
                            )
                        )}

                    </View>
                </View>
                <View style={styles.line} />

                {postId && <View style={styles.ButtonCon}>
                    <CustomButton
                        ButtonText={'Save here'}
                        backgroundColor={colors.Orange}
                        borderColor={colors.Orange}
                        onPress={() => handleSaveSubFolderVideo(selectedFolderId)}
                    />
                </View>}

            </SafeAreaView>


            <Modal
                isOpen={folderModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => { setFolderModel(false); setAddNewFolder(''); setAddFolderError(''); }}
                closeOnOverlayClick={true}
            // avoidKeyboard={true}
            >
                <KeyboardAwareScrollView
                    enableOnAndroid={true}
                    // extraScrollHeight={20}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{
                        flexGrow: 1, justifyContent: 'flex-end', width: '100%'
                    }}
                >
                    <Modal.Content style={styles.modalContent}>
                        <TouchableOpacity style={styles.wrapperCon}>
                            <IndicatorIcon />
                        </TouchableOpacity>
                        <View style={styles.folderIconCon}>
                            <Text style={styles.modalText}>New Folder</Text>
                            <TouchableOpacity onPress={() => { setFolderModel(false); setAddNewFolder(''); setAddFolderError(''); }}>
                                <RemoveIcon style={styles.removeIcon} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.line} />
                        <Modal.Body >

                            <View>
                                <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                                    <Text style={styles.lable}>Folder Name</Text>
                                    <Input
                                        borderRadius={8}
                                        backgroundColor={colors.White}
                                        borderColor={colors.Primary}
                                        py={Platform.OS === "ios" ? 3.5 : 2}
                                        focusOutlineColor={colors.Primary}
                                        name="folderName"
                                        keyboardType="text"
                                        maxLength={26}
                                        value={addnewFolder}
                                        style={styles.input}
                                        onChangeText={(text) => {
                                            // const trimmedText = text.trim();
                                            if (text.length > 25) {
                                                setAddFolderError('Folder name cannot exceed 25 characters');
                                            } else {
                                                setAddFolderError('');
                                                setAddNewFolder(text);
                                            }
                                        }}
                                    />
                                    {addFolderError ? (
                                        <Text style={{ color: 'red', marginTop: 4, fontSize: 12 }}>{addFolderError}</Text>
                                    ) : null}
                                </Stack>
                            </View>

                            <CustomButton
                                ButtonText={'Create folder'}
                                backgroundColor={!addnewFolder || !!addFolderError ? colors.LightGray : colors.Orange}
                                borderColor={!addnewFolder || !!addFolderError ? colors.LightGray : colors.Orange}
                                disabled={!addnewFolder || !!addFolderError}
                                onPress={() => {
                                    handleCreateFolder(addnewFolder);
                                    setFolderModel(false);
                                    setAddNewFolder('');
                                    setAddFolderError('');
                                }}
                            />
                        </Modal.Body>
                    </Modal.Content>
                </KeyboardAwareScrollView>
            </Modal>

            <Modal
                isOpen={deleteModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => setDeleteModel(false)}
                closeOnOverlayClick={true}
            >
                <Modal.Content style={[styles.modalContent, { marginTop: "auto", marginBottom: 0 }]}>
                    <TouchableOpacity
                        onPress={() => setDeleteModel(false)}
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <Modal.Body>
                        <TouchableOpacity style={styles.modalCon} onPress={() => {
                            showAlert(selectedItem);
                            setDeleteModel(false);
                        }}>
                            {/* <SaveIcon /> */}
                            <Text style={styles.modalText}>Delete</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.modalCons} onPress={() => { setRenameModel(true); setDeleteModel(false) }}>
                            {/* <SaveIcon /> */}
                            <Text style={styles.modalText}>Rename</Text>
                        </TouchableOpacity>
                    </Modal.Body>
                </Modal.Content>
            </Modal>

            <Modal
                isOpen={renameModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => { setRenameModel(false); setRenameError(''); }}
                closeOnOverlayClick={true}
            // width={'full'}
            // avoidKeyboard={true}
            >
                <View style={{ flex: 1, width: "100%" }}>
                    <KeyboardAwareScrollView
                        enableOnAndroid={true}
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{
                            flexGrow: 1, justifyContent: 'flex-end', width: '100%'
                        }}
                    >
                        <Modal.Content style={styles.modalContent}>
                            <View style={styles.folderIconCon}>
                                <Text style={styles.modalText}>Rename Folder</Text>
                                <TouchableOpacity onPress={() => { setRenameModel(false); setRenameError(''); }}>
                                    <RemoveIcon style={styles.removeIcon} />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.line} />
                            <Modal.Body >

                                <View >
                                    <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                                        <Text style={styles.lable}>Folder Rename</Text>
                                        <Input
                                            borderRadius={8}
                                            backgroundColor={colors.White}
                                            borderColor={colors.Primary}
                                            py={Platform.OS === "ios" ? 3.5 : 2}
                                            focusOutlineColor={colors.Primary}
                                            placeholder={selectedItem?.name}
                                            style={{
                                                fontFamily: "Manrope-Bold",
                                                fontSize: 14,
                                                fontWeight: "600",
                                                color: colors.Primary
                                            }}
                                            name="folderName"
                                            keyboardType="text"
                                            maxLength={26}
                                            defaultValue={rename}
                                            onChangeText={(text) => {
                                                if (text.length > 25) {
                                                    setRenameError('Folder name cannot exceed 25 characters');
                                                } else {
                                                    setRenameError('');
                                                    setRename(text);
                                                }
                                            }}
                                        />
                                        {renameError ? (
                                            <Text style={{ color: 'red', marginTop: 4, fontSize: 12 }}>{renameError}</Text>
                                        ) : null}
                                    </Stack>
                                </View>

                                <CustomButton
                                    ButtonText={'Rename folder'}
                                    backgroundColor={!rename || !!renameError ? colors.LightGray : colors.Orange}
                                    borderColor={!rename || !!renameError ? colors.LightGray : colors.Orange}
                                    disabled={!rename || !!renameError}
                                    onPress={() => {
                                        handleRenameFolder(rename, selectedItem);
                                        setRenameModel(false);
                                        setRename('')
                                        setRenameError('');
                                    }}
                                />
                            </Modal.Body>
                        </Modal.Content>
                    </KeyboardAwareScrollView>
                </View>
            </Modal>



        </>
    );
};

export default SaveVideosScreen;
