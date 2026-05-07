import { useRef, useState, useEffect, useCallback } from 'react';
import { Animated } from 'react-native';

export default function useHideOnScroll({ headerHeight = 50, threshold = 3 } = {}) {
    const scrollRef = useRef(null);
    const scrollY = useRef(new Animated.Value(0)).current;
    const headerAnim = useRef(new Animated.Value(0)).current;
    const lastScrollY = useRef(0);
    const lastDirection = useRef(null);
    const headerAnimValueRef = useRef(0);

    const [visible, setVisible] = useState(true);
    const [isScrollingUp, setIsScrollingUp] = useState(true);
    const [hasFocused, setHasFocused] = useState(false);

    // NEW: override for always showing header

    // Track headerAnim value for debug prints
    useEffect(() => {
        const id = headerAnim.addListener(({ value }) => {
            headerAnimValueRef.current = value;
        });
        return () => headerAnim.removeListener(id);
    }, [headerAnim]);

    useEffect(() => {
        Animated.timing(headerAnim, {
            toValue: (visible) ? 0 : -headerHeight,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            console.log('headerAnim on visible change ->', headerAnimValueRef.current, 'visible:', visible);
        });
    }, [visible, headerHeight, headerAnim]);

    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        {
            useNativeDriver: true,
            listener: (event) => {
                const currentY = event.nativeEvent.contentOffset.y;
                console.log('handleScroll', {
                    currentY,
                    lastScrollY: lastScrollY.current,
                    visible,
                    headerAnim: headerAnimValueRef.current,
                });
                let direction = null;

                if (currentY > lastScrollY.current + threshold) {
                    direction = 'down';
                } else if (currentY < lastScrollY.current - threshold) {
                    direction = 'up';
                }

                if (direction && direction !== lastDirection.current) {
                    setIsScrollingUp(direction === 'up');
                    setHasFocused(direction === 'up');
                    lastDirection.current = direction;
                }

                if (currentY <= 0) {
                    setVisible(true);
                } else if (currentY - lastScrollY.current > threshold && visible) {
                    setVisible(false);
                } else if (lastScrollY.current - currentY > threshold && !visible) {
                    setVisible(true);
                }

                lastScrollY.current = currentY;
            }
        }
    );

    const scrollToTop = useCallback(() => {
        // forceVisibleRef.current = true;
        setVisible(true);

        headerAnim.stopAnimation();
        headerAnim.setValue(0);
        Animated.timing(headerAnim, {
            toValue: 0, // show header
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            console.log('scrollToTop headerAnim ->', headerAnimValueRef.current);
        });

        if (scrollRef.current) {
            if (scrollRef.current.scrollToOffset) {
                scrollRef.current.scrollToOffset({ offset: 0, animated: true });
            } else if (scrollRef.current.scrollTo) {
                scrollRef.current.scrollTo({ y: 0, animated: true });
            }
        }


    }, []);

    // Reset header height (show), internal scroll trackers, and scroll list to top in one call
    const resetHeaderAndScrollToTop = useCallback(() => {
        // Make header visible
        setVisible(true);
        // Reset internal trackers so next scroll is treated as top
        lastScrollY.current = 0;
        scrollY.setValue(0);
        console.log("resetting header and scroll to top", {
            lastScrollY: lastScrollY.current,
            scrollY: 0,
            beforeHeaderAnim: headerAnimValueRef.current,
            visible: visible,
        })
        headerAnim.stopAnimation();
        headerAnim.setValue(0);
        Animated.timing(headerAnim, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            console.log('reset complete headerAnim ->', headerAnimValueRef.current, 'visible:', visible);
        });

        if (scrollRef.current) {
            if (scrollRef.current.scrollToOffset) {
                scrollRef.current.scrollToOffset({ offset: 0, animated: true });
            } else if (scrollRef.current.scrollTo) {
                scrollRef.current.scrollTo({ y: 0, animated: true });
            }
        }
    }, [headerAnim, scrollY]);

    return {
        scrollRef,
        scrollY,
        headerAnim,
        handleScroll,
        visible: visible, // Always show if forced
        isScrollingUp,
        hasFocused,
        scrollToTop,
        resetHeaderAndScrollToTop,

        setVisible
    };
}
