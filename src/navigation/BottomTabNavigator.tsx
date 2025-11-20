import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  HomeScreenProps,
  RootBottomTabParams,
} from '../types/navigation-types.types';
import { theme } from '../theme';
import { Account, Explore, Favorites, Profile } from '../screens';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import ExploreHeader from '../components/explore/header';
const BottomTabs: React.FunctionComponent<HomeScreenProps> = ({
  navigation,
}) => {
  const Tab = createBottomTabNavigator<RootBottomTabParams>();
  const onMenuPress = () => {
    navigation.openDrawer();
  };
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textLight,
        // headerShown: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tab.Screen
        name="Explore"
        component={Explore}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="compass" size={size} color={color} />
          ),
          header: props => <ExploreHeader onMenuPress={onMenuPress} />,
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={Favorites}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="heart" size={size} color={color} />
          ),
          header: props => (
            <ExploreHeader onMenuPress={onMenuPress} routeName="My Favorites" />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={Account}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
          header: props => (
            <ExploreHeader onMenuPress={onMenuPress} routeName="My Account" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: theme.background,
    borderTopWidth: 0,
    elevation: 5,
  },
});
