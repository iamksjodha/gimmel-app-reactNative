import React, { useState } from 'react';
import { FlatList, Text, View, Modal, Input, Stack, ScrollView } from 'native-base';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import DropDownPicker from 'react-native-dropdown-picker';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import AddIcon from '../../Assets/Images/AddIcon.svg';
import { Alert, Platform, TouchableOpacity } from 'react-native';
import FolderIcon from '../../Assets/Images/FolderIcon.svg';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import MenuIcon from '../../Assets/Images/MenuDot-Icon.svg';
import SmallAddIcon from '../../Assets/Images/SmallAddIcon.svg';
import IndicatorIcon from '../../Assets/Images/Indicator-Icon.svg';
import CustomButton from '../../CustomComponent/CustomButton';
import RemoveIcon from '../../Assets/Images/Input-Remove.svg';
import DropDownIcon from "../../Assets/Images/DropDownIcon.svg"
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FastImage from 'react-native-fast-image';
import { calculateMonthsAgo } from '../../helper/calculateMonthAgo';




function SaveLibraryScreen({ loading, handleNavigateSaveVideo, getSaveVideo, handleLoadMore, handleCreateFolder, getFolder, handleDeleteFolder, handleRename, setRename, rename, setSelectedFolderId, selectedFolderId, handleSaveVideo, postId, setValue, value, handleNavigateBack }) {

    const [folderModel, setFolderModel] = useState(false);
    const [addnewFolder, setAddNewFolder] = useState('');

    const [deleteModel, setDeleteModel] = useState(false)
    const [selectedItem, setSelectedItem] = useState(null);
    const [renameModel, setRenameModel] = useState(false);
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState([
        { label: 'Newest', value: 'newest' },
        { label: 'Oldest', value: 'oldest' },
        { label: 'Name', value: 'name' },
    ]);
    const [addFolderError, setAddFolderError] = useState('');
    const [renameError, setRenameError] = useState('');
    const insets = useSafeAreaInsets();

    const handleNavigateSave = (folderId) => {
        setSelectedFolderId(folderId);
    };
    console.log("getSaveVideo", getSaveVideo.length)
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.folder} onPress={() => handleNavigateSaveVideo(item)}>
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
                { text: 'Delete', onPress: () => handleDeleteFolder(item._id), style: 'destructive' },
                { text: 'Cancel', style: 'cancel' },
            ],
            { cancelable: true }
        );

    };



    return (
        <>
            <View style={[styles.safeArea, { zIndex: 9000, }]}>
                <View style={[styles.container, { zIndex: 8000, height: '100%' }]}>
                    <View style={[styles.header, { paddingTop: insets.top }]}>

                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <TouchableOpacity onPress={handleNavigateBack}>
                                <BackIcon />
                            </TouchableOpacity>
                            <Text style={styles.headerText}>Save to My Library</Text>
                        </View>
                        <View style={styles.addIcon}>
                            <TouchableOpacity onPress={() => setFolderModel(true)} style={styles.buttonCon}>
                                <Text style={styles.headerText}>New Folder</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={[styles.line, { zIndex: 7000 }]} />

                    <View style={{ marginHorizontal: 15, zIndex: 6000, height: '90%', }}>
                        <View style={styles.dropdownCon} zIndex={5000}>
                            <Text style={styles.shortBy}>Sort by</Text>
                            <DropDownPicker
                                open={open}
                                value={value}
                                placeholder='Relevancy'
                                placeholderStyle={{ fontFamily: 'Manrope-Bold', fontSize: 16 }}
                                items={items}
                                zIndex={4000}
                                setOpen={setOpen}
                                setValue={setValue}
                                setItems={setItems}
                                ArrowDownIconComponent={({ style }) => (
                                    <DropDownIcon style={[style, styles.icon]} />
                                )}
                                ArrowUpIconComponent={({ style }) => (
                                    <DropDownIcon style={[style, styles.icon]} />
                                )}
                                style={[styles.dropdownCon, { borderWidth: 0, width: "42%", }]}
                                dropDownContainerStyle={{ borderWidth: 0, width: "40%", }}
                                textStyle={{
                                    color: colors.Primary,
                                    fontSize: 16,
                                    marginLeft: 5,
                                    fontFamily: 'Manrope-Bold',
                                }}
                            />
                        </View>
                        {!loading && <View style={[styles.scrollContainer,]}>
                            {(getFolder?.length > 0 || getSaveVideo?.length > 0) ? (
                                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 200 }}>
                                    {/* Folder List */}
                                    {getFolder?.length > 0 && getFolder.map((item) => renderItem({ item }))}

                                    {/* Saved Videos */}
                                    {getSaveVideo?.length > 0 && getSaveVideo.map((item) => (
                                        <TouchableOpacity key={item._id || item.id} style={styles.videoListCon} onPress={() => handleNavigateSaveVideo(item)}>
                                            <View>
                                                <FastImage source={{ uri: item?.thumbnailUrl }} style={styles.image} />
                                            </View>
                                            <View style={styles.videoTextCon}>
                                                <Text numberOfLines={2} style={styles.videoTextHed}>{item?.title}</Text>
                                                <Text numberOfLines={1} style={styles.secondText}>{item.channelName}</Text>
                                                <Text style={styles.thirdText}>{calculateMonthsAgo(item?.createdAt)}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    ))}

                                    {/* Add new folder button at the end */}
                                    <View style={[styles.add,]}>
                                        <TouchableOpacity style={styles.addFolder} onPress={() => { setFolderModel(true), console.log("add new folder ---") }}>
                                            <SmallAddIcon style={styles.pluseIcon} />
                                            <Text style={styles.addFolderText}>Add new folder</Text>
                                        </TouchableOpacity>
                                    </View>
                                </ScrollView>
                            ) : (
                                <View style={{ justifyContent: 'center', alignItems: 'center', height: "100%" }}>
                                    <Text style={styles.nodata}>{`Welcome to your library! \nYour saved videos will appear here. \nYou can  create folders anytime to stay organized.`}</Text>
                                </View>
                            )}
                        </View>}

                    </View>

                </View>

            </View>
            {postId &&
                <><View style={styles.ButtonCon}>
                    <CustomButton
                        ButtonText={'Save here'}
                        backgroundColor={colors.Orange}
                        borderColor={colors.Orange}
                        onPress={handleSaveVideo}
                    />
                </View>

                </>
            }

            <Modal
                isOpen={folderModel}
                size="full"
                backgroundColor="rgba(0, 0, 0, 0.5)"
                onClose={() => { setFolderModel(false); setAddNewFolder(''); setAddFolderError(''); }}
                closeOnOverlayClick={true}
                avoidKeyboard={Platform.OS === 'ios' ? false : true}
            >
                <KeyboardAwareScrollView enableOnAndroid={true} contentContainerStyle={{
                    flexGrow: 1, justifyContent: 'flex-end', width: '100%'
                }}>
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
                                        style={styles.inputNew}
                                        onChangeText={(text) => {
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
                avoidKeyboard={Platform.OS === 'ios' ? false : true}
            >
                <KeyboardAwareScrollView enableOnAndroid={true} contentContainerStyle={{
                    flexGrow: 1, justifyContent: 'flex-end', width: '100%'
                }}>
                    <Modal.Content style={styles.modalContent}>
                        <View style={styles.folderIconCon}>
                            <Text style={styles.modalText}>Rename Folder</Text>
                            <TouchableOpacity onPress={() => { setRenameModel(false); setRenameError(''); }}>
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
                                        name="folderName"
                                        keyboardType="text"
                                        placeholder={selectedItem?.name}
                                        value={rename}
                                        maxLength={26}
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
                                    setRename('')
                                    setRenameModel(false);
                                    setRenameError('');
                                }}
                            />

                        </Modal.Body>
                    </Modal.Content>
                </KeyboardAwareScrollView>
            </Modal>

        </>
    );
}

export default SaveLibraryScreen;
