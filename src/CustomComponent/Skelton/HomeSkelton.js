import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const HomeSkelton = ({ style, card }) => {
    const cardRef = useRef();
    const lineRef = useRef();
    const fullLineRef = useRef();

    // useEffect(() => {
    //     const shimmerAnimation = Animated.stagger(400, [
    //         cardRef.current.getAnimated(),
    //         Animated.parallel([
    //             lineRef.current.getAnimated(),
    //             fullLineRef.current.getAnimated(),
    //         ]),
    //     ]);
    //     Animated.loop(shimmerAnimation).start();
    // }, []);
    const shimmerColors = ['#104E5B10', '#104E5B33', '#104E5B10'];


    return (
        <View style={[style, { marginBottom: "25%" }]}>
            <View
                style={{
                    width: '97%',
                    height: '100%',
                    marginRight: 15,

                }}>
                <ShimmerPlaceholder
                    ref={cardRef}
                    shimmerColors={shimmerColors}
                    shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                />
            </View>
            <View>
                {/* Half-width Line Shimmer */}
                <View
                    style={{
                        width: '97%',
                        height: 90,
                        marginVertical: 2,
                    }}>
                    <ShimmerPlaceholder
                        ref={lineRef}
                        shimmerColors={shimmerColors}
                        shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                    />
                </View>

                {/* Full-width Line Shimmer */}
                {/* <View
                    style={{
                        width: '80%',
                        height: 10, // Adjust the height of the line as needed
                        marginVertical: 5,
                    }}>
                    <ShimmerPlaceholder
                        ref={fullLineRef}
                        shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                    />
                </View> */}
                {/* <View
                    style={{
                        width: '50%',
                        height: 10,
                        marginVertical: 5,
                    }}>
                    <ShimmerPlaceholder
                        ref={fullLineRef}
                        shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                    />
                </View> */}
                {/* <View
                    style={{
                        width: '90%',
                        height: 10,
                        marginVertical: 5,
                    }}>
                    <ShimmerPlaceholder
                        ref={fullLineRef}
                        shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                    />
                </View> */}
            </View>
        </View>
    );
}

