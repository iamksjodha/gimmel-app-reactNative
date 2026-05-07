import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const HistorySkelton = ({ style, card }) => {
    const cardRef = useRef();

    useEffect(() => {
        const shimmerAnimation = Animated.stagger(400, [
            cardRef.current.getAnimated(),

        ]);
        Animated.loop(shimmerAnimation).start();
    }, []);

    const shimmerColors = ['#104E5B10', '#104E5B33', '#104E5B10'];
    return (
        <View style={[style,]}>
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

        </View>
    );
}

