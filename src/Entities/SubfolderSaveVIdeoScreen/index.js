import React, { useState } from 'react'
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DropDownPicker from 'react-native-dropdown-picker';
import { FlatList, Modal, Input, Stack } from 'native-base';
import FastImage from 'react-native-fast-image';

import styles from './style';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import AddIcon from '../../Assets/Images/AddIcon.svg';
import MenuIcon from '../../Assets/Images/ThreeDote.svg';
import colors from '../../CommonStyleSheet/Color';

const SubFolderSaveVideoScreen = ({ loading, handleNavigateGoBack, getSaveVideo, handleNavigateVideo, data, from }) => {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);

    const renderItem = ({ item }) => (
        <View style={styles.videoListCon}>
            <TouchableOpacity onPress={() => handleNavigateVideo(item)} disabled={from === "SaveVideo"}>
                <FastImage source={{ uri: item?.thumbnailUrl }} style={styles.image} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.videoTextCon} onPress={() => handleNavigateVideo(item)}>
                <Text numberOfLines={2} style={styles.videoTextHed}>{item?.title}</Text>
                <Text numberOfLines={1} style={styles.secondText}>{item.channelName}</Text>
                <Text style={styles.thirdText}>{item?.createdAt}</Text>
            </TouchableOpacity>
            <TouchableOpacity>
                {/* <MenuIcon style={styles.menuIcon} /> */}
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <View style={styles.backIcon}>
                        <TouchableOpacity onPress={handleNavigateGoBack}>
                            <BackIcon />
                        </TouchableOpacity>
                        <Text style={styles.headerText}>{data?.name}</Text>
                    </View>
                    <View style={styles.addIcon}>
                    </View>
                </View>
                <View style={styles.line} />
                <View style={{ paddingHorizontal: 15, backgroundColor: colors.RequirdBg, height: '94%' }}>
                    <View style={{ paddingBottom: '30%' }}>
                        {!loading && (
                            getSaveVideo && getSaveVideo.length !== 0 ? (
                                <FlatList
                                    data={getSaveVideo}
                                    renderItem={renderItem}
                                    contentContainerStyle={{ paddingBottom: 200 }}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={item => item.id?.toString()}
                                />
                            ) : (
                                <View style={{ justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                    <Text style={styles.nodata}>No Data Available</Text>
                                </View>
                            )
                        )}

                    </View>
                </View>
            </View>
            <View style={styles.line} />
        </SafeAreaView>
    )
}

export default SubFolderSaveVideoScreen