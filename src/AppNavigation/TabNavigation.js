import React, { useContext, useEffect, useRef, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../UseCases/Home';
import colors from '../CommonStyleSheet/Color';
import HomeActive from '../Assets/Images/Active-Book-Icon.svg';
import SearchIcon from '../Assets/Images/Active-Search-Icon.svg';
import UnActiveLibrerysIcon from '../Assets/Images/DeActive-Librery-Icon.svg';
import MyLibrary from '../UseCases/MyLibrary';
import Profile from '../UseCases/Profile';
import SearchHistory from '../UseCases/SearchHistory';
import SearchIconActive from "../Assets/Images/SearchIconActive.svg"
import ActiveMenu from "../Assets/Images/activeMenu.svg"
import InActiveMenu from "../Assets/Images/inActiveMenu.svg"
import HomeIcon from "../Assets/Images/HomeIcon.svg"
import LibraryActive from "../Assets/Images/LibraryActiveIcon.svg"
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar, BackHandler, Animated, Platform } from 'react-native';
import Request from '../UseCases/Request';
import RequestLight from "../Assets/Images/RequestLight.svg"
import RequestIcon from "../Assets/Images/Request.svg"
import Categories from '../UseCases/Categories';
import { Text, View } from 'native-base';
import FastImage from 'react-native-fast-image';
import { ProfileInfoContext } from '../Context/ProfileContext';
import LoaderHelper from '../CustomComponent/Loader/LoaderHelper';
import AuthService from '../services/AuthService';
import { AlertHelper } from '../utils/AlertHelper';
import Search from '../UseCases/Search';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { useTabBarVisibility } from '../Context/TabbarVisiblityContext';
import { BottomTabBar } from '@react-navigation/bottom-tabs';
import useHideOnScroll from '../hooks/useHideOnScroll';
import { SearchListContext } from '../Context/SearchListContext';
import { trackEvent } from '../utils/mixpanelHelper';


const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function AnimatedTabBar(props) {
  const { tabBarAnim, style, ...rest } = props;
  return (
    <Animated.View style={[
      style,
      { transform: [{ translateY: tabBarAnim ? tabBarAnim : new Animated.Value(0) }] }
    ]}>
      <BottomTabBar {...rest} />
    </Animated.View>
  );
}

const CandidateViewStack = ({ route }) => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      console.log("🏠 Home Tab is now focused");
    }, [])
  );

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        gestureEnabled: false,
        gestureDirection: 'horizontal',
        gestureResponseDistance: 50,
        gestureVelocityImpact: 0.3,
      }}
      screenListeners={{
        state: (e) => {
          console.log("🏠 Home Stack State:", e.data.state);
        }
      }}
    >
      <Stack.Screen
        name="Home"
        children={props => (
          <Home {...props} />
        )}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="Categories"
        component={Categories}
        options={{
          headerTitle: '',
          headerBackVisible: false,
          headerShown: false,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

const SearchStack = ({ route }) => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      console.log("🔍 Search Tab is now focused");
    }, [])
  );

  return (
    <Stack.Navigator
      initialRouteName="Search"
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        gestureResponseDistance: 50,
        gestureVelocityImpact: 0.3,
      }}
      screenListeners={{
        state: (e) => {
          console.log("🔍 Search Stack State:", e.data.state);
        }
      }}
    >
      <Stack.Screen
        name="Search"
        children={props => (
          <SearchHistory {...props} />
        )}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SearchResult"
        component={Search}
        options={{
          gestureEnabled: true,
        }}
      />
    </Stack.Navigator>
  );
};

const MyLibraryStack = ({ route }) => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      console.log("📚 My Library Tab is now focused");
    }, [])
  );

  return (
    <Stack.Navigator
      initialRouteName="MyLibrary"
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        gestureResponseDistance: 50,
        gestureVelocityImpact: 0.3,
      }}
      screenListeners={{
        state: (e) => {
          console.log("📚 My Library Stack State:", e.data.state);
        }
      }}
    >
      <Stack.Screen
        name="MyLibrary"
        component={MyLibrary}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const RequestStack = ({ route }) => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      console.log("📝 Request Tab is now focused");
    }, [])
  );

  return (
    <Stack.Navigator
      initialRouteName="Request"
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        gestureResponseDistance: 50,
        gestureVelocityImpact: 0.3,
      }}
      screenListeners={{
        state: (e) => {
          console.log("📝 Request Stack State:", e.data.state);
        }
      }}
    >
      <Stack.Screen
        name="Request"
        component={Request}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const ProfileStack = ({ route }) => {
  const navigation = useNavigation();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      console.log("👤 Profile Tab is now focused");
    }, [])
  );

  return (
    <Stack.Navigator
      initialRouteName="Profile"
      screenOptions={{
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        gestureResponseDistance: 50,
        gestureVelocityImpact: 0.3,
      }}
      screenListeners={{
        state: (e) => {
          console.log("👤 Profile Stack State:", e.data.state);
        }
      }}
    >
      <Stack.Screen
        name="Profile"
        component={Profile}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const TabNavigation = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [ProfileInfoState, updateProfileInfoState] = useContext(ProfileInfoContext);
  const insets = useSafeAreaInsets();
  const { isVisible } = useTabBarVisibility();
  useEffect(() => {
    handleUserInfo()
  }, []);
  const { scrollToTop, setVisible, resetHeaderAndScrollToTop } = useHideOnScroll({ headerHeight: 50 })

  const [searchListState, updateSearchListState] = useContext(SearchListContext)
  const handleUserInfo = async () => {
    LoaderHelper.loaderStatus(true);
    try {
      const result = await AuthService.userInfo();
      if (result?.success) {
        updateProfileInfoState([result?.data]);
        LoaderHelper.loaderStatus(false);
      } else {
        LoaderHelper.loaderStatus(false);
        AlertHelper.show('danger', 'Gimmel', result?.message);
      }
    } catch (error) {
      LoaderHelper.loaderStatus(false);
      console.log('Error occurred:', 'Gimmel', error);
    }
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.White }} >
        <Tab.Navigator
          backBehavior='history'
          tabBar={props => <AnimatedTabBar {...props} />}
          screenOptions={{
            tabBarActiveTintColor: colors.Orange,
            tabBarInactiveTintColor: 'black',
            unmountOnBlur: false,
            tabBarActiveBackgroundColor: "#F18D5126",
            tabBarStyle: [
              {
                position: 'absolute',
                backgroundColor: colors.White,
                borderTopWidth: 0,
                elevation: 5,
                zIndex: 1000,
                height: Platform.OS === 'android' ? 80 : 65, // 🔽 Reduce height (try 50–60)
                paddingBottom: 5, // optional, for inner icon padding
                paddingTop: 5
              },
              {
                transform: [
                  {
                    translateY: new Animated.Value(0),
                  },
                ],
              }
            ],
            tabBarItemStyle: {

              width: 50,
              height: 60,
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
              marginHorizontal: 4,
              paddingVertical: 8,
              marginTop: 10,
            }
          }}
        >
          <Tab.Screen
            name="Home"
            children={props => (
              <CandidateViewStack {...props} />
            )}
            options={{
              tabBarIcon: ({ focused }) => (
                <View >
                  {focused ? <HomeActive /> : <HomeIcon />}
                </View>
              ),
              tabBarLabel: ({ focused }) => (
                <Text style={{
                  fontSize: 12,
                  fontWeight: 'semibold',
                  fontFamily: 'Manrope-Semibold',
                  color: focused ? colors.Orange : colors.DarkBlue
                }}>
                  Home
                </Text>
              ),
              headerShown: false
            }}
          />
          <Tab.Screen
            name="Search"
            children={props => (
              <SearchStack {...props} />
            )}
            options={{
              tabBarIcon: ({ focused }) => (
                <View >
                  {focused ? <SearchIconActive /> : <SearchIcon />}
                </View>
              ),
              tabBarLabel: ({ focused }) => (
                <Text style={{
                  fontSize: 12,
                  fontWeight: 'semibold',
                  fontFamily: 'Manrope-Semibold',
                  color: focused ? colors.Orange : colors.DarkBlue
                }}>
                  Search
                </Text>
              ),
              headerShown: false,
              unmountOnBlur: false,
            }}
            listeners={({ navigation, route }) => ({
              tabPress: e => {
                try { trackEvent('Tab_Switch', { screen_name: 'Tabs', tab_name: 'Search' }); } catch { }
                const state = navigation.getState();
                const isFocused =
                  state.routes[state.index].name === 'Search';
                resetHeaderAndScrollToTop()
                navigation.navigate('Search', {
                  screen: 'Search',
                  params: { value: '' },
                });
              }
            })}
          />
          <Tab.Screen
            name="My Library"
            component={MyLibraryStack}
            options={{
              tabBarIcon: ({ focused }) => (
                <View >
                  {focused ? <LibraryActive /> : <UnActiveLibrerysIcon />}
                </View>
              ),
              tabBarLabel: ({ focused }) => (
                <Text style={{
                  // opacity: focused ? 1 : 0.3,
                  fontSize: 12, // Adjust font size if needed
                  fontWeight: 'semibold',
                  fontFamily: 'Manrope-Semibold',
                  color: focused ? colors.Orange : colors.DarkBlue  // Active and inactive color
                }}>
                  Library
                </Text>
              ),
              headerShown: false
            }}
          />
          <Tab.Screen
            name="Request"
            component={RequestStack}
            options={{
              tabBarIcon: ({ focused }) => (
                <View >
                  {focused ? <RequestIcon /> : <RequestLight />}
                </View>
              ),
              tabBarLabel: ({ focused }) => {
                return (
                  <Text
                    style={{
                      // opacity: focused ? 1 : 0.3,
                      fontSize: 12,
                      fontWeight: 'semibold',
                      fontFamily: 'Manrope-Semibold',
                      color: focused ? colors.Orange : colors.DarkBlue,
                    }}
                  >
                    Request
                  </Text>
                );
              },
              headerShown: false
            }}
          />
          <Tab.Screen
            name="You"
            component={ProfileStack}
            options={{
              tabBarIcon: ({ focused }) => (
                <View >
                  {focused ? <ActiveMenu /> : <InActiveMenu />}
                </View>
              ),

              tabBarLabel: ({ focused }) => (
                <Text style={{
                  // opacity: focused ? 1 : 0.3,
                  fontSize: 12, // Adjust font size if needed
                  fontWeight: 'semibold',
                  fontFamily: 'Manrope-Semibold',
                  color: focused ? colors.Orange : colors.DarkBlue // Active and inactive color
                }}>
                  Menu
                </Text>
              ),

              headerShown: false
            }}
            listeners={{
              tabPress: () => {
                try { trackEvent('Tab_Switch', { screen_name: 'Tabs', tab_name: 'You' }); } catch { }
                console.log('Tab pressed — profile image:', ProfileInfoState[0]?.image);
              },
            }}
          />
        </Tab.Navigator>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default TabNavigation;
