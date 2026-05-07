import React, { useState } from 'react'
import { TouchableOpacity, StatusBar } from 'react-native';
import { FlatList, Modal, ScrollView, Text, View } from 'native-base';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import styles from './style'
import colors from '../../CommonStyleSheet/Color';
import CustomHeader from '../../CustomComponent/CustomHeader';
import VideoCard from '../../CustomComponent/VideoCard';
import Image1 from '../../Assets/Images/SearchCard1-Image.png';
import Image2 from '../../Assets/Images/SearchCard2-Image.png';
import Image3 from '../../Assets/Images/SearchCard3-Image.png';
import Image4 from '../../Assets/Images/SearchCard4-Image.png';
import NotIcon from '../../Assets/Images/Search-Menu.svg';
import FilterIcon from '../../Assets/Images/Menu-Filter-Icon.svg';
import SettingIcon from '../../Assets/Images/Setting-Icon.svg';
import MenuIcon from '../../Assets/Images/MenuDot-Icon.svg';
import DwonIcon from '../../Assets/Images/Dropdwon-Icon.svg';

const menuItem = [
    { id: 1, text: 'up to 10 min' },
    { id: 2, text: '7+ engagement rating' },
    { id: 3, text: 'alcohol prevention' },
    { id: 4, text: 'Ages 12-18' },
];

const cardData = [
    {
        id: 1,
        image: Image1,
        rating: '9/10',
        ratingText: 'Engagement Rating',
        settingIcon: SettingIcon,
        menuIcon: MenuIcon,
        dwonIcon: DwonIcon,
        time: '8:24',
        title: 'Teen Substance Use & Abuse (Alcohol, Tobacco, Vaping, Marijuana, and More)',
        description: '"...Substance use in teens is not just a pha..."',
        expandedDescription: '"...Substance use in teens is not just a phase; it can lead to lifelong consequences if not addressed..."',
    },
    {
        id: 2,
        image: Image2,
        rating: '8/10',
        ratingText: 'Engagement Rating',
        settingIcon: SettingIcon,
        menuIcon: MenuIcon,
        dwonIcon: DwonIcon,
        time: '12:37',
        title: 'Teen Substance Use & Abuse (Alcohol, Tobacco, Vaping, Marijuana, and More)',
        description: '"...Substance use in teens is not just a pha..."',
        expandedDescription: '"...Substance use in teens is not just a phase; it can lead to lifelong consequences if not addressed..."',
    },
    {
        id: 3,
        image: Image3,
        rating: '5/10',
        ratingText: 'Engagement Rating',
        settingIcon: SettingIcon,
        menuIcon: MenuIcon,
        dwonIcon: DwonIcon,
        time: '2:33',
        title: 'Alcohol, health and well-being',
        description: '"...Even small amounts of alcohol can imp..."',
        expandedDescription: '"...Even small amounts of alcohol can impact your health, affecting everything from your heart to your immune system..."',
    },
    {
        id: 4,
        image: Image4,
        rating: '5/10',
        ratingText: 'Engagement Rating',
        settingIcon: SettingIcon,
        menuIcon: MenuIcon,
        dwonIcon: DwonIcon,
        time: '24:19',
        title: 'How Alcohol Affects Your Developing Cerebral Cortex',
        description: '"...Alcohol alters brain development, part..."',
        expandedDescription: '"...Alcohol alters brain development, particularly in the cerebral cortex, which is crucial for decision-making..."',
    },

];


const SearchScreen = () => {
    const [selectedItem, setSelectedItem] = useState(null);
    const [isModelVisible, setIsModalVisible] = useState(false)

    const toggleDropdown = (id) => {
        setSelectedItem(selectedItem === id ? null : id);
    };

    return (
        <>
            {/* Removed StatusBar, rely on global StatusBar in App.tsx */}
            <CustomHeader
                Icon={true}
                showSearch={true}
                placeholderText={'Search'}
                ShareIcon={NotIcon}
            />
            <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                style={styles.safeArea}>
                <ScrollView
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    style={styles.scroll}
                >
                    {menuItem.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.cardCon}
                        // onPress={() => handleItemPress(item.text)}
                        >
                            <Text style={styles.cardText}>{item.text}</Text>
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity style={styles.secondCardCon}>
                        <FilterIcon style={styles.icon} />
                        <Text style={styles.secondCardText}>See all filters</Text>
                    </TouchableOpacity>
                </ScrollView>
                <View style={styles.line} />
                <View style={{ marginVertical: 5 }}>
                    <FlatList
                        data={cardData}
                        keyExtractor={(item) => item.id.toString()}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => (
                            <VideoCard
                                item={item}
                                index={index}
                                toggleDropdown={toggleDropdown}
                                selectedItem={selectedItem}
                                MenuOnPress={() => setIsModalVisible(true)}
                            />
                        )}
                    />
                </View>
            </KeyboardAwareScrollView>

        </>
    )
}

export default SearchScreen;