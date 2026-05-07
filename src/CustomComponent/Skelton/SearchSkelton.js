import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const SearchSkelton = ({ style, card }) => {
  const cardRef = useRef();
  const lineRef = useRef();
  const fullLineRef = useRef();

  useEffect(() => {
    const shimmerAnimation = Animated.stagger(400, [
      // cardRef.current.getAnimated(),
      Animated.parallel([
        lineRef.current.getAnimated(),
        fullLineRef.current.getAnimated(),
      ]),
    ]);
    Animated.loop(shimmerAnimation).start();
  }, []);

  const shimmerColors = ['#104E5B10', '#104E5B33', '#104E5B10'];
  return (
    <View style={[style, { marginBottom: "25%" }]}>
      {/* <View
        style={{
          width: '5%',
          height: '100%',
          marginRight: 15,
          flexDirection:"row"

        }}>
        <ShimmerPlaceholder
          ref={cardRef}
          shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
        />
      </View> */}
      <View style={{ flexDirection: "row" }}>
        {/* Half-width Line Shimmer */}
        <View
          style={{
            width: '12%',
            height: 40,
            marginVertical: 5,
          }}>
          <ShimmerPlaceholder
            ref={lineRef}
            shimmerColors={shimmerColors}
            shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
          />
        </View>

        {/* Full-width Line Shimmer */}
        <View
          style={{
            width: '65%',
            height: 20, // Adjust the height of the line as needed
            marginVertical: 15,
            marginHorizontal: 10
          }}>
          <ShimmerPlaceholder
            ref={fullLineRef}
            shimmerColors={shimmerColors}
            shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
          />
        </View>
        <View
          style={{
            width: '12%',
            height: 40,
            marginVertical: 5,
          }}>
          <ShimmerPlaceholder
            ref={fullLineRef}
            shimmerColors={shimmerColors}
            shimmerStyle={{ borderRadius: 5, width: '100%', height: '100%' }}
          />
        </View>
        {/* <View
          style={{
            width: '10%',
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
  )
}