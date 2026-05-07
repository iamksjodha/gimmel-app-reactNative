import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const CategorySkelton = ({ style, card }) => {
    const cardRef = useRef();
    const lineRef = useRef();
    const shimmerColors = ['#104E5B10', '#104E5B33', '#104E5B10'];

    return (
        <View style={[style, { marginBottom: "10%", marginTop: 20 }]}>
            <View
                style={{
                    width: '40%',
                    height: 10,
                    marginRight: 15,

                }}>
                <ShimmerPlaceholder
                    ref={cardRef}
                    shimmerColors={shimmerColors}
                    shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                />
            </View>
            <View style={{ flexDirection: 'row', width: '100%', height: "100%" }}>
                {/* Half-width Line Shimmer */}
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
                    <View
                        style={{
                            width: '35%',
                            height: '100%',
                            marginTop: 10,
                            marginRight: 10,
                            flexDirection: 'row'
                        }}>
                        <ShimmerPlaceholder
                            ref={lineRef}
                            shimmerColors={shimmerColors}
                            shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                        />
                    </View>
                ))}

            </View>
        </View>
    );
}

