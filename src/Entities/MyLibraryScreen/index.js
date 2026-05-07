import React, { useState } from 'react';
import { FlatList, Text, View, Modal, Input, Stack } from 'native-base';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { StatusBar } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import AddIcon from '../../Assets/Images/AddIcon.svg';
import SearchIcon from '../../Assets/Images/Search-Icon.svg';
import { Alert, Platform, TouchableOpacity, KeyboardAvoidingView, ScrollView } from 'react-native';
import FolderIcon from '../../Assets/Images/FolderIcon.svg';
import MenuIcon from '../../Assets/Images/MenuDot-Icon.svg';
import SmallAddIcon from '../../Assets/Images/SmallAddIcon.svg';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import RemoveIcon from '../../Assets/Images/Input-Remove.svg';
import DropDownIcon from "../../Assets/Images/DropDownIcon.svg"
import FastImage from 'react-native-fast-image';
import { calculateMonthsAgo } from '../../helper/calculateMonthAgo';




function MyLibraryScreen({ loading, handleNavigateSaveVideo, page, handleNavigateVideoScreen, getSaveVideo, setPage, handleGetFolder, handleLoadMore, handleCreateFolder, getFolder, handleDeleteFolder, handleRename, setRename, rename, setSelectedFolderId, selectedFolderId, handleSaveVideo, postId, setValue, value }) {
    const [relevancy, setRelevancy] = useState([]);
    const [folderModel, setFolderModel] = useState(false);
    const [addnewFolder, setAddNewFolder] = useState('');
    const [open, setOpen] = useState(false);
    const [deleteModel, setDeleteModel] = useState(false)
    const [selectedItem, setSelectedItem] = useState(null);
    const [renameModel, setRenameModel] = useState(false);
    const [folderName, setFolderName] = useState("")
    const [refreshing, setRefreshing] = useState(false);
    const [renameError, setRenameError] = useState('');

    const [items, setItems] = useState([
        { label: 'Newest', value: 'newest' },
        { label: 'Oldest', value: 'oldest' },
        { label: 'Name', value: 'name' },
    ]);

    const handleNavigateSave = (folderId) => {
        setSelectedFolderId(folderId);
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.folder} onPress={() => { handleNavigateSaveVideo(item), setOpen(false) }}>
            <TouchableOpacity style={styles.folderName} onPress={() => { handleNavigateSaveVideo(item), setOpen(false) }}>
                <FolderIcon />
                <Text
                    style={[
                        styles.folderText,
                        // item._id === selectedFolderId && styles.selectedFolderText,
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
                { text: 'Delete', onPress: () => handleDeleteFolder(item._id), style: 'destructive' },
                { text: 'Cancel', style: 'cancel' },
            ],
            { cancelable: true }
        );

    };

    const onRefresh = async () => {
        setRefreshing(true);
        if (page > 1) {
            setPage(1)
        } else {
            await handleGetFolder("", 1)
        }
        setRefreshing(false);
    };

    const renderVideoItem = ({ item }) => {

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

    return (
        <>
            <View style={[styles.safeArea, { zIndex: 9000 }]}>
                <View style={[styles.container, { zIndex: 8000 }]}>
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.headerText}>My Library</Text>
                        </View>
                        <View style={styles.addIcon}>
                            <TouchableOpacity onPress={() => setFolderModel(true)} style={styles.buttonCon}>
                                <Text style={styles.headerText}> New Folder</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={[styles.line, { zIndex: 7000 }]} />

                    <View style={{ marginHorizontal: 15, zIndex: 6000, flex: 1 }}>
                        <View style={styles.dropdownCon} zIndex={5000}>
                            <Text style={styles.shortBy}>Sort by</Text>
                            <DropDownPicker
                                open={open}
                                value={value}
                                items={items}
                                zIndex={4000}

                                placeholder='Relevancy'
                                setOpen={setOpen}
                                setValue={setValue}
                                setItems={setItems}

                                ArrowDownIconComponent={({ style }) => (
                                    <DropDownIcon style={[style, styles.icon]} />
                                )}
                                ArrowUpIconComponent={({ style }) => (
                                    <DropDownIcon style={[style, styles.icon]} />
                                )}
                                style={[styles.dropdownCon, { borderWidth: 0, width: "42%" }]}
                                dropDownContainerStyle={{ borderWidth: 0, width: "40%" }}
                                textStyle={{
                                    color: colors.Primary,
                                    fontSize: 16,
                                    marginLeft: 5,
                                    fontFamily: 'Manrope-Bold',
                                }}
                            />
                        </View>
                        <View
                            style={[styles.scrollContainer,]}
                        >
                            {!loading && (
                                getFolder?.length > 0 || getSaveVideo?.length > 0 ? (
                                    <ScrollView
                                        showsVerticalScrollIndicator={false}
                                        contentContainerStyle={{ paddingBottom: 200 }}
                                    >
                                        {/* Folder List */}
                                        {getFolder?.length > 0 && getFolder.map((item) => renderItem({ item }))}

                                        {/* Saved Videos */}
                                        {getSaveVideo?.length > 0 && getSaveVideo.map((item) => renderVideoItem({ item }))}

                                        {/* Add Folder Button */}
                                        <View style={styles.add}>
                                            <TouchableOpacity
                                                style={styles.addFolder}
                                                onPress={() => {
                                                    setFolderModel(true);
                                                    console.log("add new folder ---");
                                                }}
                                            >
                                                <SmallAddIcon style={styles.pluseIcon} />
                                                <Text style={styles.addFolderText}>Add new folder</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </ScrollView>
                                ) : (
                                    <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: "70%" }}>
                                        <Text style={styles.nodata}>No saved videos</Text>
                                    </View>
                                )
                            )}

                        </View>

                    </View>

                </View>

            </View>


            <Modal
                isOpen={folderModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => { setFolderModel(false), setAddNewFolder(''); setRenameError(''); }}
                closeOnOverlayClick={true}
            // avoidKeyboard={true}
            >
                <KeyboardAwareScrollView
                    enableOnAndroid={true}
                    // extraScrollHeight={20}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{
                        flexGrow: 1, justifyContent: 'flex-end', width: '100%'
                    }}>
                    <Modal.Content style={styles.modalContent}>
                        <TouchableOpacity style={styles.wrapperCon} >
                            <IndicatorIcon />
                        </TouchableOpacity>
                        <View style={styles.folderIconCon}>
                            <Text style={styles.modalText}>New Folder</Text>
                            <TouchableOpacity onPress={() => { setFolderModel(false), setAddNewFolder(""); setRenameError(''); }}>
                                <RemoveIcon style={styles.removeIcon} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.line} />
                        <Modal.Body>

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
                                        style={styles.inputfield}
                                        onChangeText={(text) => {
                                            if (text.length > 25) {
                                                setRenameError('Folder name cannot exceed 25 characters');
                                            } else {
                                                setRenameError('');
                                                setAddNewFolder(text);
                                            }

                                        }}
                                    />
                                    {renameError ? (
                                        <Text style={{ color: 'red', marginTop: 4, fontSize: 12 }}>{renameError}</Text>
                                    ) : null}
                                </Stack>
                            </View>

                            <CustomButton
                                ButtonText={'Create folder'}
                                backgroundColor={!addnewFolder || !!renameError ? colors.LightGray : colors.Orange}
                                borderColor={!addnewFolder || !!renameError ? colors.LightGray : colors.Orange}
                                disabled={!addnewFolder || !!renameError}
                                onPress={() => {
                                    handleCreateFolder(addnewFolder);
                                    setFolderModel(false);
                                    setAddNewFolder('');
                                    setRenameError('');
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
                style={{ flex: 1, justifyContent: 'flex-end' }}
            >
                <Modal.Content style={styles.modalContent}>
                    <TouchableOpacity
                        onPress={() => setDeleteModel(false)}
                        style={styles.wrapperCon}>
                        <IndicatorIcon />
                    </TouchableOpacity>
                    <Modal.Body>
                        <TouchableOpacity style={styles.modalCon} onPress={() => {
                            setDeleteModel(false);
                            showAlert(selectedItem);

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
                onClose={() => setRenameModel(false)}
                closeOnOverlayClick={true}
                avoidKeyboard={Platform.OS === 'ios' ? false : true}
            >
                <KeyboardAwareScrollView
                    enableOnAndroid={true}
                    // extraHeight={150}
                    // extraScrollHeight={140}
                    contentContainerStyle={{
                        flexGrow: 1, justifyContent: 'flex-end', width: '100%'
                    }}>
                    <Modal.Content style={styles.modalContent}>
                        <View style={styles.folderIconCon}>
                            <Text style={styles.modalText}>Rename Folder</Text>
                            <TouchableOpacity onPress={() => setRenameModel(false)}>
                                <RemoveIcon style={styles.removeIcon} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.line} />
                        <Modal.Body >

                            <View>
                                <Stack w="100%" maxW="100%" mx="auto" mb={5}>
                                    <Text style={styles.lable}>Folder Rename</Text>
                                    <Input
                                        borderRadius={8}
                                        backgroundColor={colors.White}
                                        borderColor={colors.Primary}
                                        py={Platform.OS === "ios" ? 3.5 : 2}
                                        focusOutlineColor={colors.Primary}
                                        placeholderTextColor={colors.LightGray}
                                        name="folderName"
                                        keyboardType="text"
                                        maxLength={26}
                                        placeholder={selectedItem?.name}
                                        value={rename}
                                        style={styles.inputfield}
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
                                    handleRename(rename, selectedItem?._id);
                                    setRenameModel(false);
                                    setRename('')
                                }}
                            />

                        </Modal.Body>
                    </Modal.Content>
                </KeyboardAwareScrollView>
            </Modal>

        </>
    );
}

export default MyLibraryScreen;
