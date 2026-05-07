import {useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';

const useScrollToTopOnTabPress = flatListRef => {
  const navigation = useNavigation();

  useEffect(() => {
    // Listen for tab press event
    const unsubscribe = navigation.addListener('tabPress', () => {
      // Scroll to top when the tab is pressed again
      if (flatListRef.current) {
        flatListRef.current.scrollToOffset({offset: 0, animated: true});
      }
    });

    return unsubscribe;
  }, [navigation, flatListRef]);
};

export default useScrollToTopOnTabPress;
