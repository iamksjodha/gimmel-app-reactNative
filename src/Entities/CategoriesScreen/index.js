import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { ScrollView } from 'native-base';

import styles from './style';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import FastImage from 'react-native-fast-image';
import colors from '../../CommonStyleSheet/Color';
import CategoriesThumbnail from '../../CustomComponent/CategoryThumbnail';


const CategoriesScreen = ({ loading, handleNavigateBack, handleGetCategories, categoryVideo, handleNavigateWatchScreen }) => {
    console.log(categoryVideo)
    const years13 = (categoryVideo || []).find(item => item.category === "13+ years")?.posts || [];
    const alcoholIssue = (categoryVideo || []).find(item => item.category === "Alcohol issues")?.posts || [];
    const Durg = (categoryVideo || []).find(item => item.category === "Drug prevention")?.posts || [];
    const MentalHealth = (categoryVideo || []).find(item => item.category === "Mental health")?.posts || [];
    const years15 = (categoryVideo || []).find(item => item.category === "15+ years")?.posts || [];
    const years18 = (categoryVideo || []).find(item => item.category === "18+ years")?.posts || [];
    const eCigarettes = (categoryVideo || []).find(item => item.category === "E-cigarettes")?.posts || [];

    return (
        <View style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleNavigateBack}>
                        <BackIcon style={styles.arrowIcon} />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.headerText}>Categories</Text>
                    </View>
                </View>
                <View style={styles.line} />

                {!loading && (
                    categoryVideo ? (
                        // Check if all post arrays are empty
                        (years13.length === 0 &&
                            alcoholIssue.length === 0 &&
                            Durg.length === 0 &&
                            MentalHealth.length === 0 &&
                            years15.length === 0 &&
                            years18.length === 0) ? (
                            <View style={{ height: "100%", justifyContent: "center", alignItems: "center", }}>
                                <Text style={{ fontSize: 16, color: colors.Primary, fontFamily: "Manrope-Bold", textAlign: "center" }}>
                                    Hmm, we couldn’t {"\n"}find anything that matches your search. {"\n"}Want to try something else?
                                    {/* Stay tuned! {"\n"}We are working on finding you {"\n"}the best fitting materials. */}
                                </Text>
                            </View>
                        ) : (
                            <ScrollView style={styles.ScrollCon} contentContainerStyle={{ paddingBottom: 130 }}>
                                {years13.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>13+ Years</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>

                                            {/* <TouchableOpacity style={styles.mainimg} >

                                                <Categories13 />
                                            </TouchableOpacity> */}
                                            {years13.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"13+ years"} imageUrl={years13.length >= 6
                                                    ? years13[5]
                                                    : years13[
                                                    years13.length - 1
                                                    ]} onPress={() => handleGetCategories("13+ years")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}

                                {alcoholIssue.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>Alcohol Issues</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>


                                            {alcoholIssue.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"Alcohol issues"} imageUrl={alcoholIssue.length >= 6
                                                    ? alcoholIssue[5]
                                                    : alcoholIssue[
                                                    alcoholIssue.length - 1
                                                    ]} onPress={() => handleGetCategories("Alcohol issues")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}

                                {Durg.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>Drug Prevention</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>


                                            {Durg.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"Drug prevention"} imageUrl={Durg.length >= 6
                                                    ? Durg[5]
                                                    : Durg[
                                                    Durg.length - 1
                                                    ]} onPress={() => handleGetCategories("Drug prevention")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}

                                {MentalHealth.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>Mental Health</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>



                                            {MentalHealth.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"Mental health"} imageUrl={MentalHealth.length >= 6
                                                    ? MentalHealth[5]
                                                    : MentalHealth[
                                                    MentalHealth.length - 1
                                                    ]} onPress={() => handleGetCategories("Mental health")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}

                                {years15.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>15+ Years</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>




                                            {years15.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"15+ years"} imageUrl={years15.length >= 6
                                                    ? years15[5]
                                                    : years15[
                                                    years15.length - 1
                                                    ]} onPress={() => handleGetCategories("15+ years")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}

                                {years18.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>18+ Years</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>


                                            {years18.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"18+ years"} imageUrl={years18.length >= 6
                                                    ? years18[5]
                                                    : years18[
                                                    years18.length - 1
                                                    ]} onPress={() => handleGetCategories("18+ years")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}
                                {eCigarettes.length > 0 && (
                                    <View style={styles.sliderCon}>
                                        <View style={styles.cateCon}>
                                            <Text style={styles.categoriesText}>E-cigarettes</Text>
                                        </View>
                                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
                                            {eCigarettes.map((item, index) => (
                                                <View key={index}>
                                                    <View style={styles.cardMainCon}>
                                                        <TouchableOpacity style={styles.imageCon} onPress={() => handleNavigateWatchScreen(item)}>
                                                            <FastImage source={{ uri: item.thumbnail }} style={styles.image} resizeMode={FastImage.resizeMode.stretch} />
                                                        </TouchableOpacity>
                                                    </View>
                                                    <View style={styles.videoText}>
                                                        <Text style={styles.choicesText} numberOfLines={2}>{item?.title}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                            <View style={{ width: 150, marginHorizontal: 10 }}>
                                                <CategoriesThumbnail title={"E-cigarettes"} imageUrl={eCigarettes.length >= 6
                                                    ? eCigarettes[5]
                                                    : eCigarettes[
                                                    eCigarettes.length - 1
                                                    ]} onPress={() => handleGetCategories("E-cigarettes")} />
                                            </View>
                                        </ScrollView>
                                    </View>
                                )}
                            </ScrollView>
                        )
                    ) : (
                        <View>
                            <Text style={{ fontSize: 16, color: colors.Primary, marginTop: "70%", textAlign: "center", fontWeight: "bold" }}>
                                Stay tuned! {"\n"}We are working on finding you {"\n"}the best fitting materials.
                            </Text>
                        </View>
                    )
                )}

            </View>
        </View>
    )
}

export default CategoriesScreen