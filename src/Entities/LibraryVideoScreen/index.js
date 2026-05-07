import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

import styles from './style'
import SearchIcon from "../../Assets/Images/Search-Icon.svg";
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuIcon from '../../Assets/Images/ThreeDote.svg';
import FilterIcon from "../../Assets/Images/FilterIcon.svg"
import { FlatList, ScrollView } from 'native-base';
import FastImage from 'react-native-fast-image';
import { calculateMonthsAgo } from '../../helper/calculateMonthAgo';
import { HistorySkelton } from '../../CustomComponent/Skelton/HistorySkelton';



const LibraryVideoScreen = ({ handleNavigateGoBack, libraryVideo, handleNavigateVideo, loading }) => {

    const renderItem = ({ item }) => {

        return (
            <View style={styles.videoListCon}>
                <TouchableOpacity onPress={() => handleNavigateVideo(item)}>
                    <FastImage source={{ uri: item?.thumbnailUrl }} style={styles.image} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.videoTextCon} onPress={() => handleNavigateVideo(item)}>
                    <Text numberOfLines={2} style={styles.videoTextHed}>{item?.title}</Text>
                    <Text numberOfLines={1} style={styles.secondText}>{item?.channelName}</Text>
                    <Text style={styles.thirdText}>{calculateMonthsAgo(item?.createdAt)}</Text>
                </TouchableOpacity>
                <View>
                    {/* <MenuIcon style={styles.menuIcon} /> */}
                </View>
            </View>
        )
    };

    return (
        <SafeAreaView style={styles.safeArea} >

            <View style={styles.container}>
                <View style={styles.header}>
                    <View style={styles.backIcon}>
                        <TouchableOpacity onPress={handleNavigateGoBack}>
                            <BackIcon />
                        </TouchableOpacity>
                        <Text style={styles.headerText}>My Library</Text>
                    </View>
                    <View style={styles.addIcon}>
                        {/* <SearchIcon style={styles.searchicon} /> */}
                        {/* <FilterIcon style={styles.filterIcon} /> */}
                    </View>
                </View>
                <View style={styles.line} />
                {loading ?
                    <View style={{ paddingHorizontal: 15 }}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(item => (
                            <HistorySkelton
                                key={item}
                                style={{ width: '100%', margin: '2%', height: 75, }}
                            />
                        ))}
                    </View>
                    :
                    <View style={{ paddingHorizontal: 15 }}>
                        {(!libraryVideo || libraryVideo.length === 0) ? (
                            <View style={{ minHeight: '90%', justifyContent: 'center', alignItems: 'center', }}>
                                <Text style={{ color: '#888', fontSize: 16 }}>No Data</Text>
                            </View>
                        ) : (
                            <FlatList
                                data={libraryVideo}
                                renderItem={renderItem}
                                contentContainerStyle={{ paddingBottom: "20%" }}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={item => item.id}
                            />
                        )}
                    </View>}

            </View>
        </SafeAreaView>
    )
}

export default LibraryVideoScreen