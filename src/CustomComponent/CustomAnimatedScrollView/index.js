import React, { useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  View,
  StyleSheet,
  ImageBackground,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

type Props = {
  headerHeight: number;
  headerImage?: any;
  HeaderComponent?: React.ReactNode;
  StickyTabComponent?: React.ReactNode;
  children: React.ReactNode;
};

export const AnimatedStickyScrollView = ({
  headerHeight,
  headerImage,
  HeaderComponent,
  StickyTabComponent,
  children,
}: Props) => {
  const scrollY = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();
  const [showStickyTab, setShowStickyTab] = useState(false);

  const headerFadeOut = scrollY.interpolate({
    inputRange: [0, headerHeight ],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const tabOpacity = scrollY.interpolate({
    inputRange: [headerHeight - 50, headerHeight],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: true,
      listener: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const y = event.nativeEvent.contentOffset.y;
        setShowStickyTab(y >= headerHeight-60);
      },
    }
  );

  return (
    <>
      <Animated.ScrollView scrollEventThrottle={16} onScroll={handleScroll}>
        {/* Header with optional image */}
        <Animated.View
          style={[
            styles.header,
            { height: headerHeight,  },
          ]}
        >
          {headerImage ? (
            <ImageBackground
              source={headerImage}
              style={{ flex: 1, width }}
              resizeMode="cover"
            >
              {HeaderComponent}
            </ImageBackground>
          ) : (
            HeaderComponent
          )}
        </Animated.View>

        {/* Spacing placeholder for sticky tab */}
        {/* <View style={{ height: 20 }} /> */}

        {children}
      </Animated.ScrollView>

      {/* Sticky Tab only rendered after header disappears */}
      {showStickyTab && (
        <Animated.View style={[styles.stickyTab, ]}>
          {StickyTabComponent}
        </Animated.View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    width: '100%',
    overflow: 'hidden',
  },
  stickyTab: {
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 10,
    backgroundColor: '#fff',
    // paddingBottom: 10,
  },
});