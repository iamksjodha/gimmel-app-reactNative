import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from 'native-base';
import FastImage from 'react-native-fast-image';
import SettingIcon from '../../Assets/Images/engamentNew.svg';
import MenuIcon from '../../Assets/Images/MenuDot-Icon.svg';
import DwonIcon from '../../Assets/Images/Dropdwon-Icon.svg';
import UpIcon from '../../Assets/Images/DropUp-Icon.svg';

import styles from './style';
import { formatTime } from '../../helper/calculateMonthAgo';
const VideoCard = ({
    item,
    index,
    toggleDropdown,
    selectedItem,
    MenuOnPress,
    onPress,
    handleNavigateVideo,
    setFullSummaryModel,
    seeMore
}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleDropdowns = () => {
        setIsExpanded((prev) => !prev);
    };
    const limitCharacters = (text, charLimit) =>
        text?.length > charLimit ? text.slice(0, text.slice(0, charLimit).lastIndexOf(" ")) + "..." : text;

    return (
        <View style={styles.safe}>
            <View key={index} style={styles.cardMainCon}>
                <TouchableOpacity onPress={handleNavigateVideo} >
                    <View style={styles.imageCon}>
                        <FastImage source={{ uri: item?.thumbnail || item?.thumbnailUrl }} style={styles.image} />
                        <View style={styles.timeOverlay}>
                            <Text style={styles.timeTexts}>{formatTime(item?.duration)}</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                <View style={styles.flex}>
                    <SettingIcon style={styles.ratingIcon} />
                    <Text style={styles.ratingNumText}>{item?.engagement}/</Text>
                    <Text style={styles.ratingNumText}>10</Text>
                    <Text style={styles.ratingEng}>Engagement Rating</Text>
                </View>
                <View style={styles.justFlex}>
                    <TouchableOpacity style={{ width: "90%" }} onPress={handleNavigateVideo}>
                        <Text numberOfLines={3} style={styles.trackText}>{item.title}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => { MenuOnPress(); onPress(item) }}>
                        <MenuIcon />
                    </TouchableOpacity>
                </View>
                {/* {selectedItem === item._id ? (
                    <TouchableOpacity
                        style={styles.justFlex}
                        onPress={() => toggleDropdown(item._id)}
                    >
                        <Text style={[styles.addText, { width: item.time ? '80%' : '90%' }]}>
                            {item.description}
                        </Text>
                        <TouchableOpacity style={styles.flexCon} onPress={() => toggleDropdown(item._id)}>
                            {item.time && <Text style={styles.timeText}>{item.time}</Text>}
                            <DwonIcon style={styles.dwonIcon} />
                        </TouchableOpacity>
                    </TouchableOpacity>
                 ) : (  */}
                <TouchableOpacity
                    // onPress={toggleDropdowns}
                    onPress={toggleDropdowns}
                    style={styles.justFlex}
                >
                    <Text
                        style={[styles.addText, { width: item.time ? '80%' : '90%' }]}
                        numberOfLines={isExpanded ? null : 1}
                    >
                        {limitCharacters(item?.summary, 300)}

                    </Text>

                    {item?.summary && <TouchableOpacity style={styles.flexCon} onPress={toggleDropdowns}>
                        {item.time && <Text style={styles.timeText}>{item.time}</Text>}
                        {isExpanded ? <UpIcon width={20} height={20} style={styles.dwonIcon} /> : <DwonIcon style={styles.dwonIcon} />}
                    </TouchableOpacity>}
                </TouchableOpacity>
                {/* )}  */}
                {isExpanded && seeMore &&
                    <TouchableOpacity onPress={() => { setFullSummaryModel(true); onPress(item) }}>
                        <Text style={[styles.ratingNumText, { paddingLeft: 5, marginBottom: 5 }]}> see more</Text>
                    </TouchableOpacity>
                }
            </View>
        </View>
    );
};

export default VideoCard;
