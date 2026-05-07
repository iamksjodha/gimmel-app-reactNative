import React, { useCallback, useRef, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Input, Text, View, VStack } from 'native-base';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg'
import RemoveIcon from '../../Assets/Images/Input-Remove.svg'

const CustomHeader = ({
    Icon,
    inputFocus,
    GimmelIcon,
    SideLogo,
    ShareIcon,
    Title,
    showSearch,
    placeholderText,
    handleModal,
    ref,
    autoFocus,
    setModalVisible,
    paddingVertical = 10,
    setHeaderSearch,
    handleSearchCont,
    headerSearch,
    handleNavigateSearch,
    handleClearSearch,
    clearSearchList,
    setShowHistory,
    showHistory,
    handleHistoryList,
    selectSearchList,
    setSelectSearchList,
    setNoData,
    flg, isOn,
    sliderValue,
    selectedValue,
    chips,
    engagementRate,
    datePublished,
    primaryAudience,
    selectedAgeRequirement
}) => {
    const navigation = useNavigation();
    const [hasFocused, setHasFocused] = useState(true);

    const handleNavigateGoBack = () => {
        // if (clearSearchList) {
        //     clearSearchList();
        //     setHeaderSearch("")
        // }
        clearSearchList();
        navigation.goBack();
    };

    // Focus input only on first load
    useFocusEffect(
        useCallback(() => {
            if (!hasFocused && ref && showSearch) {
                const timeout = setTimeout(() => {
                    ref.current?.focus();
                    setHasFocused(true);
                }, 100);
                return () => clearTimeout(timeout);
            }
        }, [ref, showSearch, hasFocused])
    );

    return (
        <>
            <View style={[styles.headerContent, { paddingBottom: 10 }]}>
                <View style={styles.flex}>
                    {Icon && (
                        <TouchableOpacity onPress={handleNavigateGoBack} accessibilityLabel="Go back" style={styles.iconHead}>
                            <BackIcon style={[styles.gap]} />
                        </TouchableOpacity>
                    )}
                    {GimmelIcon && <GimmelIcon style={[styles.gap]} />}
                    {Title && <Text style={[styles.title, { marginTop: 5 }]}>{Title}</Text>}
                    {showSearch && (
                        <VStack
                            w={'85%'}
                            maxW="100%"
                            // mx="auto"
                            style={{ paddingHorizontal: 0, marginTop: 3, }}
                        >
                            <Input
                                autoFocus={autoFocus}
                                placeholder={placeholderText}
                                borderRadius={8}
                                borderColor={colors.DarkBlack}
                                style={styles.input}
                                _focus={{
                                    backgroundColor: colors.White,
                                    borderColor: colors.Primary,

                                }}
                                InputRightElement={
                                    headerSearch ? (
                                        <TouchableOpacity onPress={handleClearSearch}>
                                            <RemoveIcon style={styles.removeIcon} />
                                        </TouchableOpacity>
                                    ) : null
                                }
                                placeholderTextColor={colors.DarkGray}

                                value={headerSearch || selectSearchList}
                                onChangeText={(value) => {
                                    if (!value) {
                                        handleHistoryList("");
                                    }
                                    setHeaderSearch(value);
                                    setSelectSearchList("");
                                }}
                                returnKeyType="search"
                                onFocus={() => {
                                    if (flg !== "category") {
                                        if (inputFocus) {
                                            handleHistoryList(headerSearch);
                                            setNoData(false);
                                        }
                                    }
                                }}
                                onSubmitEditing={() => {
                                    headerSearch && handleSearchCont(headerSearch,
                                        isOn,
                                        sliderValue,
                                        selectedValue,
                                        chips,
                                        engagementRate,
                                        datePublished,
                                        primaryAudience,
                                        selectedAgeRequirement)
                                }}
                            />
                        </VStack>
                    )}
                </View>
                <View style={styles.flex}>
                    {ShareIcon && <TouchableOpacity onPress={handleModal} style={styles.iconHead}>
                        <ShareIcon />
                    </TouchableOpacity>}
                    {SideLogo && <TouchableOpacity onPress={handleNavigateSearch}>
                        <SideLogo />
                    </TouchableOpacity>}
                </View>
            </View>
            <View style={styles.line} />
        </>
    );
};

export default CustomHeader;
