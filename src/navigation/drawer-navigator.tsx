import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerStackParams } from '../types/navigation-types.types';
import { theme } from '../theme';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Explore, Profile, Settings } from '../screens';
import BottomTabs from './BottomTabNavigator';
import { Text } from 'react-native-gesture-handler';
import { fontStyles } from '../constants/fonts';
import ExploreHeader from '../components/explore/header';
const DrawerNavigator = () => {
  const Drawer = createDrawerNavigator<DrawerStackParams>();
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerStyle: styles.drawer,
        drawerActiveTintColor: theme.primary,
        drawerInactiveTintColor: theme.text,
        headerStyle: styles.header,
        headerTintColor: theme.text,
        headerRight: () => (
          <View style={styles.headerRight}>
            <Icon name="bell" size={20} color={theme.text} />
          </View>
        ),
      }}
    >
      <Drawer.Screen
        name="DrawerTabs"
        component={BottomTabs}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
          drawerLabel: () => <Text style={styles.drawerLabel}>Home</Text>,
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={Profile}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="user" size={size} color={color} />
          ),
          drawerLabel: () => <Text style={styles.drawerLabel}>Profile</Text>,
          header(props) {
            return (
              <ExploreHeader
                onMenuPress={props.navigation.toggleDrawer}
                routeName="Profile"
              />
            );
          },
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={Settings}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="cog" size={size} color={color} />
          ),
          drawerLabel: () => <Text style={styles.drawerLabel}>Settings</Text>,
          header(props) {
            return (
              <ExploreHeader
                onMenuPress={props.navigation.toggleDrawer}
                routeName="Settings"
              />
            );
          },
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({
  drawer: {
    backgroundColor: theme.background,
  },
  header: {
    backgroundColor: theme.background,
    elevation: 0,
  },
  headerRight: {
    marginRight: 16,
  },
  drawerLabel: {
    fontSize: 16,
    ...fontStyles.medium,
    color: theme.text,
  },
});
