import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const SinglelineSkelton = ({ style, card }) => {

    const lineRef = useRef();
    const shimmerColors = ['#104E5B10', '#104E5B33', '#104E5B10'];
    return (
        <View style={[style, { marginLeft: 10 }]}>
            <View
                style={{
                    width: '40%',
                    height: 10,
                    marginRight: 15,

                }}>
                <ShimmerPlaceholder
                    ref={lineRef}
                    shimmerColors={shimmerColors}
                    shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
                />
            </View>

        </View>
    );
}

