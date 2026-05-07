import React from "react";
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from "react-native";

const CARD_RADIUS = 12;

const CategoriesThumbnail = ({ imageUrl, title, onPress, baseColor = "#000000" }) => {
    const hexToRGBA = (hex, alpha) => {
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <View style={styles.wrapper}>

                {/* Top image layer (rightmost/top, zIndex: 3) */}
                <ImageBackground
                    source={{ uri: imageUrl.thumbnail }}
                    style={[styles.layer, styles.shadowLayer, { zIndex: 3, }]}
                    imageStyle={{ borderRadius: CARD_RADIUS }}
                >
                    {/* Overlay text */}
                    <View style={styles.overlay}>
                        <Text style={styles.subtitle}>more</Text>
                        <Text style={styles.title}>{title}</Text>
                    </View>
                </ImageBackground>

                {/* Middle layer (center, zIndex: 2) */}
                <ImageBackground
                    source={{ uri: imageUrl.thumbnail }}
                    style={[styles.layer, { top: 3, left: 2, zIndex: 2 }]}
                    imageStyle={{ borderRadius: CARD_RADIUS }}
                >
                    {/* Color overlay for middle layer */}
                    <View style={[styles.colorOverlay, { backgroundColor: hexToRGBA(baseColor, 0.5) }]} />
                </ImageBackground>

                {/* Bottom-most layer (leftmost/bottom, zIndex: 1) */}
                <ImageBackground
                    source={{ uri: imageUrl.thumbnail }}
                    style={[styles.layer, { top: 0, left: -2, zIndex: 1 }]}
                    imageStyle={{ borderRadius: CARD_RADIUS }}
                >
                    {/* Color overlay for bottom layer */}
                    <View style={[styles.colorOverlay, { backgroundColor: hexToRGBA(baseColor, 0.3) }]} />
                </ImageBackground>

            </View>
        </TouchableOpacity>
    );
};

export default CategoriesThumbnail;

const styles = StyleSheet.create({
    container: {
        width: 150,
        height: 130,
        marginBottom: 24,
        borderRadius: CARD_RADIUS,
    },
    wrapper: {
        flex: 1,
        position: "relative",
    },
    layer: {
        position: "absolute",
        width: "100%",
        height: "100%",
        borderRadius: CARD_RADIUS,
        overflow: "hidden",
        top: 8,
        left: 8,
    },
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(12, 21, 25, 0.3)",
        borderRadius: CARD_RADIUS,
    },
    subtitle: {
        color: "#fff",
        fontSize: 14,
        marginBottom: 4,
    },
    title: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "800",
    },
    shadowLayer: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 3,
    },
    colorOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: CARD_RADIUS,
    },
});
