import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import DropDownPicker from 'react-native-dropdown-picker';

import VideoImg from "../../Assets/Images/VideoImg.svg"
import styles from './style'
import AddIcon from "../../Assets/Images/AddIcon.svg";
import SearchIcon from "../../Assets/Images/Search-Icon.svg";
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import colors from '../../CommonStyleSheet/Color';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuIcon from '../../Assets/Images/ThreeDote.svg';
import FilterIcon from "../../Assets/Images/FilterIcon.svg"
import { FlatList, ScrollView } from 'native-base';
import FastImage from 'react-native-fast-image';
import { calculateMonthsAgo } from '../../helper/calculateMonthAgo';
import { HistorySkelton } from '../../CustomComponent/Skelton/HistorySkelton';


const WatchHistoryScreen = ({ handleNavigateGoBack, loading, watchHistoryData, handleNavigateVideo }) => {

    const renderItem = ({ item }) => {

        return (
            <View style={styles.videoListCon}>
                <TouchableOpacity onPress={() => handleNavigateVideo(item)}>
                    <FastImage source={{ uri: item?.thumbnail }} style={styles.image} />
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
        );
    };


    return (

        <SafeAreaView style={styles.safeArea} >

            <View style={styles.container}>
                <View style={styles.header}>
                    <View style={styles.backIcon}>
                        <TouchableOpacity onPress={handleNavigateGoBack}>
                            <BackIcon />
                        </TouchableOpacity>
                        <Text style={styles.headerText}>Watch history</Text>
                    </View>
                    <View style={styles.addIcon}>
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
                    : (
                        <View style={{ paddingHorizontal: 15 }}>
                            {(!watchHistoryData || watchHistoryData.length === 0) ? (
                                <View style={{ minHeight: '90%', justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={{ color: '#888', fontSize: 16 }}>No Data</Text>
                                </View>
                            ) : (
                                <FlatList
                                    data={watchHistoryData}
                                    renderItem={renderItem}
                                    contentContainerStyle={{ paddingBottom: "20%" }}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={item => item.id}
                                />
                            )}
                        </View>
                    )}
            </View>
        </SafeAreaView>
    )
}

export default WatchHistoryScreen